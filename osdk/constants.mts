export const REPO_FULL_NAME = "network-awai/app-preview" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-preview-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.apppreview" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPreview" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Preview Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the mokuroku-based document preview system that renders selected pages from PDF documents with rotation-aware sizing, identity-by-index semantics, and WASM-compiled size computation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-preview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PreviewDocument": "documentId",
  "PreviewPage": "pageId",
  "SizeComputationArtifact": "artifactId",
  "RenderedPageValue": "pageValueId",
  "CatalogListing": "listingId"
} as const;
export const ACTION_BINDINGS = {
  "register-preview-document": {
    "objectType": "PreviewDocument",
    "primaryKey": "documentId"
  },
  "select-page-for-rendering": {
    "objectType": "CatalogListing",
    "primaryKey": "listingId"
  },
  "publish-size-artifact": {
    "objectType": "SizeComputationArtifact",
    "primaryKey": "artifactId"
  },
  "spend-browse-grant": {
    "objectType": "RenderedPageValue",
    "primaryKey": "pageValueId"
  },
  "recompute-page-size": {
    "objectType": "PreviewPage",
    "primaryKey": "pageId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
