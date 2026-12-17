<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-resaikuru — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-resaikuru-v1`
- **Display Name**: Itonami Resaikuru Trace Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiResaikuruToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiResaikuruToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `CollectionIntake` (PK: `entityId`) — A recorded intake event capturing the receipt of waste or recyclable material at a collection point.
- `MaterialLot` (PK: `entityId`) — A traceable batch of material derived from one or more collection intakes, carrying quality and grade evidence.
- `ProcessingRun` (PK: `entityId`) — An operational run that processes one or more material lots through a recycling or recovery facility.
- `RecoveredResource` (PK: `entityId`) — A recovered material output produced by a processing run, ready for downstream use or sale.
- `CustodyHandover` (PK: `entityId`) — An evidence-linked custody transfer event recording the handover of material or resources between parties.
