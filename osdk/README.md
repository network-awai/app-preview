<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-preview — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-preview-v1`
- **Display Name**: Preview on Mokuroku
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appPreviewToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appPreviewToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CatalogListing` (PK: `entityId`) — A top-level catalog entry that aggregates preview documents and their pages for browsing on mokuroku.
- `PreviewDocument` (PK: `entityId`) — A registered document within a catalog listing, identified by its document key rather than printed label.
- `PreviewPage` (PK: `entityId`) — A single page within a preview document, identified by page index rather than printed label.
- `SizeComputationArtifact` (PK: `entityId`) — An artifact produced by the preview_size computation (WASM or Clojure) representing a computed page size.
- `RenderedPageValue` (PK: `entityId`) — A page value handed over by a host that has spent a browse grant, containing size, rotation, and placed marks for rendering.
- `BrowseGrant` (PK: `entityId`) — A grant that authorizes spending of the fs/browse capability; the host supplies the provider function and the grant is spent there.
