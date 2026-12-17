<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-9613 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-961-v1`
- **Display Name**: ISCO-9613 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isco9613ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco9613ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isco9613SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-9613).
- `Isco9613ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.
- `Isco9613CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISCO-9613 concepts to external registries.
- `Isco9613Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISCO-9613.
