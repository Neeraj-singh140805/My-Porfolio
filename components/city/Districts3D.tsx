"use client";

import React from "react";
import { ProjectDistrict3D } from "./ProjectDistrict3D";
import { AIResearchCenter3D } from "./AIResearchCenter3D";
import { EngineeringWorkshop3D } from "./EngineeringWorkshop3D";
import { OriginTower3D } from "./OriginTower3D";
import { ConnectionHub3D } from "./ConnectionHub3D";
import { Project } from "@/data/portfolioData";

interface Districts3DProps {
  onSelectProject?: (project: Project) => void;
  onOpenResearchWorkspace?: (workspaceId?: string) => void;
  onOpenWorkshop?: (workstationId?: string) => void;
  onOpenOriginTower?: () => void;
  onOpenConnectionHub?: () => void;
}

export function Districts3D({
  onSelectProject,
  onOpenResearchWorkspace,
  onOpenWorkshop,
  onOpenOriginTower,
  onOpenConnectionHub,
}: Districts3DProps) {
  return (
    <group>
      {/* ======================================================== */}
      {/* DISTRICT 01: PROJECT DISTRICT (INDIVIDUAL LANDMARKS)     */}
      {/* ======================================================== */}
      <ProjectDistrict3D onSelectProject={onSelectProject || (() => {})} />

      {/* ======================================================== */}
      {/* DISTRICT 02: AI RESEARCH CENTER (RAG, DL, TOKENIZER)    */}
      {/* ======================================================== */}
      <AIResearchCenter3D
        onOpenResearchWorkspace={onOpenResearchWorkspace || (() => {})}
      />

      {/* ======================================================== */}
      {/* DISTRICT 03: ENGINEERING WORKSHOP (WORKSTATIONS)        */}
      {/* ======================================================== */}
      <EngineeringWorkshop3D
        onOpenWorkshop={onOpenWorkshop || (() => {})}
      />

      {/* ======================================================== */}
      {/* DISTRICT 04: ORIGIN TOWER ([-11, 0, 13])                */}
      {/* ======================================================== */}
      <OriginTower3D
        onOpenOriginTower={onOpenOriginTower || (() => {})}
      />

      {/* ======================================================== */}
      {/* DISTRICT 05: CONNECTION HUB ([11, 0, 13])               */}
      {/* ======================================================== */}
      <ConnectionHub3D
        onOpenConnectionHub={onOpenConnectionHub || (() => {})}
      />
    </group>
  );
}
