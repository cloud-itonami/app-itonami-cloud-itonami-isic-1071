export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1071" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bakeryproductscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1071" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bakery Products Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Distributed actor ontology for autonomous, compliant coordination of bakery-products manufacturing plant operations across batch formulation, baking, inspection, allergen labeling, and finished-produc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bakery-products-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "FormulationRecipe": "recipeId",
  "InspectionRecord": "inspectionId",
  "MaintenanceSchedule": "scheduleId",
  "LogisticsShipment": "shipmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-food-safety-hold": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "dispatch-shipment": {
    "objectType": "LogisticsShipment",
    "primaryKey": "shipmentId"
  },
  "approve-human-in-the-loop": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
