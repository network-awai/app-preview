import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-preview under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPreviewDocument = defineObject({
  apiName: "PreviewDocument",
  displayName: "Preview Document",
  pluralDisplayName: "Preview Documents",
  description: "A source document (e.g., PDF) that is cataloged in mokuroku and available for page-level preview rendering.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    title: str(),
    isicCode: str(),
    totalPageCount: int(),
    catalogEntryDate: ts(),
    hasFrontMatter: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreviewPage = defineObject({
  apiName: "PreviewPage",
  displayName: "Preview Page",
  pluralDisplayName: "Preview Pages",
  description: "A single page within a preview document, identified by zero-based index rather than printed label, carrying rotation and media size metadata.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    pageIndex: int(),
    printedLabel: str(),
    rotationDegrees: int(),
    mediaWidthPoints: dbl(),
    mediaHeightPoints: dbl(),
    renderedWidthPixels: dbl(),
    documentId: str(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSizeComputationArtifact = defineObject({
  apiName: "SizeComputationArtifact",
  displayName: "Size Computation Artifact",
  pluralDisplayName: "Size Computation Artifacts",
  description: "A WASM-compiled artifact produced by aiueos/preview_size that computes page dimensions, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    wasmPath: str(),
    sourceEdnPath: str(),
    provenanceEdnPath: str(),
    publicationEdnPath: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedPageValue = defineObject({
  apiName: "RenderedPageValue",
  displayName: "Rendered Page Value",
  pluralDisplayName: "Rendered Page Values",
  description: "A page value handed over by the host after spending the fs/browse grant, containing size, rotation, and placed marks for rendering.",
  primaryKeyPropertyApiName: "pageValueId",
  titlePropertyApiName: "pageValueId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageValueId: str(),
    sourcePageIndex: int(),
    computedSize: dbl(),
    appliedRotation: int(),
    hasPlacedMarks: bool(),
    grantSpentTimestamp: ts(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogListing = defineObject({
  apiName: "CatalogListing",
  displayName: "Catalog Listing",
  pluralDisplayName: "Catalog Listings",
  description: "The listing view of a document's pages when no page has been selected for rendering, or the listing with a selected page drawn above it.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    documentId: str(),
    selectedPageIndex: int(),
    hasImageHref: bool(),
    listingRenderTimestamp: ts(),
    isVisible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentContainsPage = defineLink({
  apiName: "documentContainsPage",
  one: {
    object: objPreviewDocument,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreviewPage,
    metadata: {
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkPageHasComputedSize = defineLink({
  apiName: "pageHasComputedSize",
  one: {
    object: objPreviewPage,
    metadata: {
      apiName: "sizeArtifacts",
      displayName: "sizeArtifacts",
      pluralDisplayName: "sizeArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSizeComputationArtifact,
    metadata: {
      apiName: "sourcePage",
      displayName: "sourcePage",
      pluralDisplayName: "sourcePage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkPageHasRenderedValue = defineLink({
  apiName: "pageHasRenderedValue",
  one: {
    object: objPreviewPage,
    metadata: {
      apiName: "renderedValues",
      displayName: "renderedValues",
      pluralDisplayName: "renderedValues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedPageValue,
    metadata: {
      apiName: "sourcePage",
      displayName: "sourcePage",
      pluralDisplayName: "sourcePage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkDocumentHasListing = defineLink({
  apiName: "documentHasListing",
  one: {
    object: objPreviewDocument,
    metadata: {
      apiName: "listings",
      displayName: "listings",
      pluralDisplayName: "listings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogListing,
    metadata: {
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkListingReferencesPage = defineLink({
  apiName: "listingReferencesPage",
  one: {
    object: objCatalogListing,
    metadata: {
      apiName: "referencedPages",
      displayName: "referencedPages",
      pluralDisplayName: "referencedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreviewPage,
    metadata: {
      apiName: "referencingListing",
      displayName: "referencingListing",
      pluralDisplayName: "referencingListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const actionRegisterPreviewDocument = defineCreateObjectAction({
  objectType: objPreviewDocument,
  apiName: "register-preview-document",
  displayName: "Register Preview Document",
  description: "Registers a new document in the mokuroku catalog with ISIC classification and page count metadata.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    title: reqStr(),
    isicCode: reqStr(),
    totalPageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSelectPageForRendering = defineCreateObjectAction({
  objectType: objCatalogListing,
  apiName: "select-page-for-rendering",
  displayName: "Select Page for Rendering",
  description: "Sets the selected page index on a catalog listing, triggering page/render to draw the selected page above the listing.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    documentId: reqStr(),
    selectedPageIndex: reqInt(),
    hasImageHref: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSizeArtifact = defineCreateObjectAction({
  objectType: objSizeComputationArtifact,
  apiName: "publish-size-artifact",
  displayName: "Publish Size Artifact",
  description: "Marks a WASM size computation artifact as published, recording its provenance and publication EDN paths.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    wasmPath: reqStr(),
    sourceEdnPath: reqStr(),
    provenanceEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSpendBrowseGrant = defineCreateObjectAction({
  objectType: objRenderedPageValue,
  apiName: "spend-browse-grant",
  displayName: "Spend Browse Grant",
  description: "Records that the host has spent the fs/browse grant to produce a rendered page value for a given page index.",
  status: "active",
  parameterConfiguration: {
    pageValueId: reqStr(),
    sourcePageIndex: reqInt(),
    computedSize: reqDbl(),
    appliedRotation: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputePageSize = defineCreateObjectAction({
  objectType: objPreviewPage,
  apiName: "recompute-page-size",
  displayName: "Recompute Page Size",
  description: "Triggers recomputation of rendered dimensions for a page using the associated size computation artifact, applying rotation before size.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    pageIndex: reqInt(),
    printedLabel: reqStr(),
    rotationDegrees: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
