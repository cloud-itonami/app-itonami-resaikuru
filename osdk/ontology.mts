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

export const objCollectionIntake = defineObject({
  apiName: "CollectionIntake",
  displayName: "Collection Intake",
  pluralDisplayName: "Collection Intakes",
  description: "A recorded intake event capturing the receipt of waste or recyclable material at a collection point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeCode: str(),
    intakeStatus: str(),
    collectionPoint: str(),
    intakeTimestamp: ts(),
    grossWeightKg: dbl(),
    notes: str(),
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

export const objMaterialLot = defineObject({
  apiName: "MaterialLot",
  displayName: "Material Lot",
  pluralDisplayName: "Material Lots",
  description: "A traceable batch of material derived from one or more collection intakes, carrying quality and grade evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    lotStatus: str(),
    materialCategory: str(),
    netWeightKg: dbl(),
    qualityGrade: str(),
    qualityEvidenceRef: str(),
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

export const objProcessingRun = defineObject({
  apiName: "ProcessingRun",
  displayName: "Processing Run",
  pluralDisplayName: "Processing Runs",
  description: "An operational run that processes one or more material lots through a recycling or recovery facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runCode: str(),
    runStatus: str(),
    facilityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    outputWeightKg: dbl(),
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

export const objRecoveredResource = defineObject({
  apiName: "RecoveredResource",
  displayName: "Recovered Resource",
  pluralDisplayName: "Recovered Resources",
  description: "A recovered material output produced by a processing run, ready for downstream use or sale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceCode: str(),
    resourceType: str(),
    weightKg: dbl(),
    recoveryTimestamp: ts(),
    destination: str(),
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

export const objCustodyHandover = defineObject({
  apiName: "CustodyHandover",
  displayName: "Custody Handover",
  pluralDisplayName: "Custody Handovers",
  description: "An evidence-linked custody transfer event recording the handover of material or resources between parties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoverCode: str(),
    handoverStatus: str(),
    transferTimestamp: ts(),
    evidenceRef: str(),
    transferWeightKg: dbl(),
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

export const linkIntakeYieldsLot = defineLink({
  apiName: "intakeYieldsLot",
  one: {
    object: objCollectionIntake,
    metadata: {
      apiName: "sourceIntakes",
      displayName: "sourceIntakes",
      pluralDisplayName: "sourceIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialLot,
    metadata: {
      apiName: "derivedLots",
      displayName: "derivedLots",
      pluralDisplayName: "derivedLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotProcessedByRun = defineLink({
  apiName: "lotProcessedByRun",
  one: {
    object: objMaterialLot,
    metadata: {
      apiName: "processedLots",
      displayName: "processedLots",
      pluralDisplayName: "processedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingRun,
    metadata: {
      apiName: "processingRun",
      displayName: "processingRun",
      pluralDisplayName: "processingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunProducesResource = defineLink({
  apiName: "runProducesResource",
  one: {
    object: objProcessingRun,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveredResource,
    metadata: {
      apiName: "recoveredResources",
      displayName: "recoveredResources",
      pluralDisplayName: "recoveredResources",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResourceTransferredViaHandover = defineLink({
  apiName: "resourceTransferredViaHandover",
  one: {
    object: objRecoveredResource,
    metadata: {
      apiName: "transferredResources",
      displayName: "transferredResources",
      pluralDisplayName: "transferredResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyHandover,
    metadata: {
      apiName: "handoverRecord",
      displayName: "handoverRecord",
      pluralDisplayName: "handoverRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotCustodyLinked = defineLink({
  apiName: "lotCustodyLinked",
  one: {
    object: objMaterialLot,
    metadata: {
      apiName: "custodyLinkedLots",
      displayName: "custodyLinkedLots",
      pluralDisplayName: "custodyLinkedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyHandover,
    metadata: {
      apiName: "handoverRecordRef5",
      displayName: "handoverRecordRef5",
      pluralDisplayName: "handoverRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiResaikuruToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResaikuruGovernedRecords",
      displayName: "itonamiResaikuruGovernedRecords",
      pluralDisplayName: "itonamiResaikuruGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionIntake,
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
  apiName: "itonamiResaikuruToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResaikuruDomainItems",
      displayName: "itonamiResaikuruDomainItems",
      pluralDisplayName: "itonamiResaikuruDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionIntake,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordCollectionIntake = defineCreateObjectAction({
  objectType: objCollectionIntake,
  apiName: "record-collection-intake",
  displayName: "Record Collection Intake",
  description: "Creates a new collection intake record with intake code, collection point, gross weight, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeCode: reqStr(),
    intakeStatus: reqStr(),
    collectionPoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMaterialLot = defineCreateObjectAction({
  objectType: objMaterialLot,
  apiName: "record-material-lot",
  displayName: "Record Material Lot",
  description: "Creates a new traceable material lot linked to source intakes, with material category and net weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    lotStatus: reqStr(),
    materialCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProcessingRun = defineCreateObjectAction({
  objectType: objProcessingRun,
  apiName: "record-processing-run",
  displayName: "Record Processing Run",
  description: "Creates a new processing run at a specified facility, linking to material lots for processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runCode: reqStr(),
    runStatus: reqStr(),
    facilityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRecoveredResource = defineCreateObjectAction({
  objectType: objRecoveredResource,
  apiName: "record-recovered-resource",
  displayName: "Record Recovered Resource",
  description: "Creates a new recovered resource output from a processing run with type, weight, and destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceCode: reqStr(),
    resourceType: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCustodyHandover = defineCreateObjectAction({
  objectType: objCustodyHandover,
  apiName: "record-custody-handover",
  displayName: "Record Custody Handover",
  description: "Creates a new custody handover event with evidence reference and transfer details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoverCode: reqStr(),
    handoverStatus: reqStr(),
    transferTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMaterialLotStatus = defineCreateObjectAction({
  objectType: objMaterialLot,
  apiName: "update-material-lot-status",
  displayName: "Update Material Lot Status",
  description: "Updates the lifecycle status of an existing material lot and optionally attaches quality or grade evidence references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    lotStatus: reqStr(),
    materialCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
