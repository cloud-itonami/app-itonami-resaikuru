export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resaikuru" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resaikuru-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiresaikuru" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResaikuru" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Resaikuru Trace Ontology" as const;
export const ONTOLOGY_SUMMARY = "MTS-first operational trace ontology for recycling and resource recovery, modelling collection intakes, traceable material lots, processing runs, recovered resources, and evidence-linked custody hando" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiResaikuruToRepositoryAnchor",
    "fromObject": "CollectionIntake",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiResaikuruToCanonicalParent",
    "fromObject": "CollectionIntake",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-resaikuru-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionIntake": "entityId",
  "MaterialLot": "entityId",
  "ProcessingRun": "entityId",
  "RecoveredResource": "entityId",
  "CustodyHandover": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-collection-intake": {
    "objectType": "CollectionIntake",
    "primaryKey": "entityId"
  },
  "record-material-lot": {
    "objectType": "MaterialLot",
    "primaryKey": "entityId"
  },
  "record-processing-run": {
    "objectType": "ProcessingRun",
    "primaryKey": "entityId"
  },
  "record-recovered-resource": {
    "objectType": "RecoveredResource",
    "primaryKey": "entityId"
  },
  "record-custody-handover": {
    "objectType": "CustodyHandover",
    "primaryKey": "entityId"
  },
  "update-material-lot-status": {
    "objectType": "MaterialLot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
