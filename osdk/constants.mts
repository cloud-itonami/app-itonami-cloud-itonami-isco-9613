export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9613" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-961-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.streetcleaningroutescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9613" as const;
export const ONTOLOGY_DISPLAY_NAME = "Street Cleaning Route Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9613 sweeping route scheduling, crew coordination, and logistics logistics management under the itonami actor-governor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/street-cleaning-route-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SweepingRoute": "routeId",
  "CrewMember": "crewId",
  "CleaningEquipment": "equipmentId",
  "GovernanceDecision": "decisionId",
  "SupplyOrder": "orderId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-route": {
    "objectType": "SweepingRoute",
    "primaryKey": "routeId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "deploy-cleaning-equipment": {
    "objectType": "CleaningEquipment",
    "primaryKey": "equipmentId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "escalate-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
