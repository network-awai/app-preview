import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCatalogListing = defineObject({
  apiName: "CatalogListing",
  displayName: "Catalog Listing",
  pluralDisplayName: "Catalog Listings",
  description: "A top-level catalog entry that aggregates preview documents and their pages for browsing on mokuroku.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogName: str(),
    isicCode: str(),
    domainSlug: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreviewDocument = defineObject({
  apiName: "PreviewDocument",
  displayName: "Preview Document",
  pluralDisplayName: "Preview Documents",
  description: "A registered document within a catalog listing, identified by its document key rather than printed label.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentKey: str(),
    title: str(),
    pageCount: int(),
    registeredAt: ts(),
    hasFrontMatter: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreviewPage = defineObject({
  apiName: "PreviewPage",
  displayName: "Preview Page",
  pluralDisplayName: "Preview Pages",
  description: "A single page within a preview document, identified by page index rather than printed label.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageIndex: int(),
    printedLabel: str(),
    rotationDegrees: int(),
    isSelected: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSizeComputationArtifact = defineObject({
  apiName: "SizeComputationArtifact",
  displayName: "Size Computation Artifact",
  pluralDisplayName: "Size Computation Artifacts",
  description: "An artifact produced by the preview_size computation (WASM or Clojure) representing a computed page size.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    computedSizeBytes: int(),
    computationMode: str(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedPageValue = defineObject({
  apiName: "RenderedPageValue",
  displayName: "Rendered Page Value",
  pluralDisplayName: "Rendered Page Values",
  description: "A page value handed over by a host that has spent a browse grant, containing size, rotation, and placed marks for rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renderedSize: dbl(),
    renderedRotation: int(),
    placedMarks: str(),
    imageHref: str(),
    renderedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowseGrant = defineObject({
  apiName: "BrowseGrant",
  displayName: "Browse Grant",
  pluralDisplayName: "Browse Grants",
  description: "A grant that authorizes spending of the fs/browse capability; the host supplies the provider function and the grant is spent there.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantScope: str(),
    remainingQuota: int(),
    issuedAt: ts(),
    isSpent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsDocument = defineLink({
  apiName: "catalogContainsDocument",
  one: {
    object: objCatalogListing,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreviewDocument,
    metadata: {
      apiName: "catalog",
      displayName: "catalog",
      pluralDisplayName: "catalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "document",
      displayName: "document",
      pluralDisplayName: "document",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageHasSizeArtifact = defineLink({
  apiName: "pageHasSizeArtifact",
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
      apiName: "page",
      displayName: "page",
      pluralDisplayName: "page",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageRendersToValue = defineLink({
  apiName: "pageRendersToValue",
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
      apiName: "page",
      displayName: "page",
      pluralDisplayName: "page",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrantAuthorizesBrowse = defineLink({
  apiName: "grantAuthorizesBrowse",
  one: {
    object: objBrowseGrant,
    metadata: {
      apiName: "authorizedListings",
      displayName: "authorizedListings",
      pluralDisplayName: "authorizedListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogListing,
    metadata: {
      apiName: "grant",
      displayName: "grant",
      pluralDisplayName: "grant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appPreviewToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appPreviewGovernedRecords",
      displayName: "appPreviewGovernedRecords",
      pluralDisplayName: "appPreviewGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appPreviewToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appPreviewDomainItems",
      displayName: "appPreviewDomainItems",
      pluralDisplayName: "appPreviewDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPreviewDocument = defineCreateObjectAction({
  objectType: objPreviewDocument,
  apiName: "register-preview-document",
  displayName: "Register Preview Document",
  description: "Registers a new preview document within a catalog listing, establishing its document key and page count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentKey: reqStr(),
    title: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputePageSize = defineCreateObjectAction({
  objectType: objSizeComputationArtifact,
  apiName: "recompute-page-size",
  displayName: "Recompute Page Size",
  description: "Triggers recomputation of the page size artifact using the preview_size WASM or Clojure computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    computedSizeBytes: reqInt(),
    computationMode: reqStr(),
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
  description: "Publishes a computed size artifact, binding its validation digest to VALIDATE_AND_EXECUTE mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    computedSizeBytes: reqInt(),
    computationMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSelectPageForRendering = defineCreateObjectAction({
  objectType: objPreviewPage,
  apiName: "select-page-for-rendering",
  displayName: "Select Page for Rendering",
  description: "Marks a page as selected for rendering by hanmen, placing it above the listing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionSpendBrowseGrant = defineCreateObjectAction({
  objectType: objBrowseGrant,
  apiName: "spend-browse-grant",
  displayName: "Spend Browse Grant",
  description: "Spends a browse grant against the fs/browse capability, enabling the host to hand over page values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantScope: reqStr(),
    remainingQuota: reqInt(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
