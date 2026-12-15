export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-moz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mozmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Moz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mozambique Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for UFSA-governed public-procurement compliance and market-entry registration in Mozambique, covering contractor registry, procurement phases, statute citations, and audit-ledger operations u" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/moz-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmpreiteiroRegistro": "entityId",
  "FaseContratacao": "entityId",
  "DecretoNormativo": "entityId",
  "RegistroAuditoria": "entityId",
  "FatoEstatuto": "entityId",
  "OperacaoGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "registrar-cadastro-unico": {
    "objectType": "EmpreiteiroRegistro",
    "primaryKey": "entityId"
  },
  "executar-verificacao-governor": {
    "objectType": "OperacaoGovernor",
    "primaryKey": "entityId"
  },
  "transicionar-fase-contratacao": {
    "objectType": "FaseContratacao",
    "primaryKey": "entityId"
  },
  "citar-fato-estatuto": {
    "objectType": "FatoEstatuto",
    "primaryKey": "entityId"
  },
  "revogar-registro-empreiteiro": {
    "objectType": "EmpreiteiroRegistro",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
