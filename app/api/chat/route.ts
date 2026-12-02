import { NextRequest, NextResponse } from "next/server";
import { searchKnowledgeBase, generateGroundingContext, generateSmartFallbackResponse } from "@/lib/ragEngine";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages array is required." }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content || "";

    // 1. RAG retrieval step over JSON knowledge base
    const retrievedDocs = searchKnowledgeBase(userQuery, 3);
    const contextText = generateGroundingContext(retrievedDocs);
    const citations = retrievedDocs.map((r) => ({
      title: r.doc.title,
      sectionId: r.doc.sectionId,
    }));

    // 2. Check for OpenAI or Anthropic API Keys
    const openaiKey = process.env.OPENAI_API_KEY;
    const anthropicKey = process.env.ANTHROPIC_API_KEY;

    if (openaiKey) {
      try {
        const { createOpenAI } = await import("@ai-sdk/openai");
        const { streamText } = await import("ai");
        const openai = createOpenAI({ apiKey: openaiKey });

        const result = await streamText({
          model: openai("gpt-4o-mini"),
          system: `You are Neeraj.AI, an intelligent persona and AI representative for Neeraj Singh, an AI Engineer and Computer Science undergraduate at Newton School of Technology, Rishihood University (2024-2028).

STRICT GUARDRAILS:
- Answer ONLY using the provided verified Knowledge Base context below.
- Do NOT invent employers, papers, benchmarks, or statistics not in the context.
- If the user asks something outside the provided facts, politely explain that Neeraj has not provided that data yet and recommend contacting him directly.
- Maintain a sharp, articulate, humble yet ambitious AI Engineer tone.
- Reference section citations when appropriate (e.g. [Projects], [About], [Certificates]).

VERIFIED KNOWLEDGE BASE CONTEXT:
${contextText}`,
          messages,
        });

        return result.toDataStreamResponse();
      } catch (err) {
        console.warn("OpenAI API stream failed, using smart RAG fallback:", err);
      }
    }

    // 3. Smart local RAG fallback engine (no API key needed, zero-downtime, instantaneous)
    const fallback = generateSmartFallbackResponse(userQuery);

    // Create a simulated streaming response using standard ReadableStream
    const encoder = new TextEncoder();
    const words = fallback.answer.split(" ");
    
    // Add citation metadata at the end as JSON comment or header
    const stream = new ReadableStream({
      async start(controller) {
        for (let i = 0; i < words.length; i++) {
          const chunk = (i === 0 ? "" : " ") + words[i];
          controller.enqueue(encoder.encode(chunk));
          // brief realistic typing delay
          await new Promise((resolve) => setTimeout(resolve, 20));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Citations": encodeURIComponent(JSON.stringify(citations.length > 0 ? citations : fallback.citations)),
      },
    });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
