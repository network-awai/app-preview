export const REPO_FULL_NAME = "network-awai/app-preview" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-preview-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.apppreview" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPreview" as const;
export const ONTOLOGY_DISPLAY_NAME = "Preview on Mokuroku" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the app-preview domain: catalog listings, preview documents, pages, size computations, rendered page values, and browse grants governing fs/browse capability." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appPreviewToRepositoryAnchor",
    "fromObject": "CatalogListing",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appPreviewToCanonicalParent",
    "fromObject": "CatalogListing",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-preview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatalogListing": "entityId",
  "PreviewDocument": "entityId",
  "PreviewPage": "entityId",
  "SizeComputationArtifact": "entityId",
  "RenderedPageValue": "entityId",
  "BrowseGrant": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-preview-document": {
    "objectType": "PreviewDocument",
    "primaryKey": "entityId"
  },
  "recompute-page-size": {
    "objectType": "SizeComputationArtifact",
    "primaryKey": "entityId"
  },
  "publish-size-artifact": {
    "objectType": "SizeComputationArtifact",
    "primaryKey": "entityId"
  },
  "select-page-for-rendering": {
    "objectType": "PreviewPage",
    "primaryKey": "entityId"
  },
  "spend-browse-grant": {
    "objectType": "BrowseGrant",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
