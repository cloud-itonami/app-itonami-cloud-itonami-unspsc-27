export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-unspsc-27" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-unspsc-2-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toolfleetrentalmaintenance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiUnspsc27" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tool Fleet Rental & Maintenance Robotics" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent tool-fleet rental and maintenance operator where a diagnostic robot performs condition inspection under a governor-gated actor, maintaining auditable safety and rental reco" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tool-fleet-rental-maintenance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ToolAsset": "entityId",
  "RentalAgreement": "entityId",
  "MaintenanceRecord": "entityId",
  "SafetyGovernor": "entityId",
  "DiagnosticRobot": "entityId",
  "FleetOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-rental-agreement": {
    "objectType": "RentalAgreement",
    "primaryKey": "entityId"
  },
  "log-robot-inspection": {
    "objectType": "MaintenanceRecord",
    "primaryKey": "entityId"
  },
  "flag-asset-unsafe": {
    "objectType": "ToolAsset",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "SafetyGovernor",
    "primaryKey": "entityId"
  },
  "decommission-robot": {
    "objectType": "DiagnosticRobot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
