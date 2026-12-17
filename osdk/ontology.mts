import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const dbl = () => ({ type: "double" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const required = (customParameterType: "string" | "double" | "timestamp") => ({
  customParameterType,
  required: true,
});
const optional = (customParameterType: "string" | "double" | "timestamp") => ({
  customParameterType,
  required: false,
});
const choice = (values: readonly string[], isRequired = true) => ({
  customParameterType: "string" as const,
  required: isRequired,
  allowedValues: oneOf(values),
});
const evidenceReference = () => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: { type: "text" as const, minLength: 1, maxLength: 256, regex: "^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$" },
});
const opaqueReference = (isRequired = true) => ({
  customParameterType: "string" as const,
  required: isRequired,
  allowedValues: { type: "text" as const, minLength: 1, maxLength: 256, regex: "^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$" },
});
const equalCondition = (parameterId: string, value: string) => ({
  type: "parameter" as const,
  parameterId,
  matches: { type: "staticValue" as const, staticValue: { type: "string" as const, string: value } },
});
const anyEqualCondition = (parameterId: string, values: readonly string[]) => ({
  type: "or" as const,
  conditions: values.map((value) => equalCondition(parameterId, value)),
});
const requiredWhenEqual = (parameterId: string, value: string) => [{ type: "required" as const, condition: equalCondition(parameterId, value) }];
const requiredForAny = (parameterId: string, values: readonly string[]) => [{ type: "required" as const, condition: anyEqualCondition(parameterId, values) }];

export const INTAKE_STATUSES = [
  "RECEIVED", "ACCEPTED", "PARTIALLY_ACCEPTED", "REJECTED", "CANCELLED",
] as const;
export const LOT_STATUSES = [
  "OBSERVED", "AVAILABLE", "RESERVED_FOR_PROCESSING", "CONSUMED_BY_PROCESSING",
  "RECOVERED", "DESTINATION_READY", "DISPATCHED", "REJECTED", "VOIDED",
] as const;
export const RUN_STATUSES = [
  "PLANNED", "IN_PROGRESS", "COMPLETED", "PARTIALLY_COMPLETED", "FAILED", "CANCELLED",
] as const;
export const RUN_OUTCOMES = ["UNKNOWN", "RECOVERED", "PARTIAL", "NO_RECOVERY", "FAILED"] as const;
export const PROCESS_TYPES = [
  "MANUAL_SORTING", "MECHANICAL_SORTING", "CLEANING", "DISMANTLING", "SHREDDING",
  "BALING", "COMPACTION", "SMELTING", "REFINING", "REMANUFACTURING", "COMPOSTING",
  "OTHER_DECLARED_PROCESS",
] as const;
export const SOURCE_CATEGORIES = [
  "HOUSEHOLD_DROP_OFF", "BUSINESS_DROP_OFF", "COLLECTION_ROUTE", "TRANSFER_STATION",
  "REPAIR_OR_REUSE_CHANNEL", "INDUSTRIAL_SCRAP", "OTHER_DECLARED_SOURCE",
] as const;
export const UNITS = ["kg", "g", "tonne", "item", "litre", "cubic_metre"] as const;
export const OBSERVATION_STATES = ["NOT_RECORDED", "RECORDED"] as const;
export const QUANTITY_OBSERVATIONS = ["OBSERVED", "UNKNOWN"] as const;
export const DESTINATION_READINESS = ["UNKNOWN", "NOT_READY", "READY_FOR_TRANSFER", "DISPATCHED"] as const;
export const HANDOVER_STATUSES = ["RECORDED", "DISPUTED", "CANCELLED", "SUPERSEDED"] as const;
export const EVIDENCE_KINDS = [
  "WEIGHBRIDGE_TICKET", "SCALE_READING", "INTAKE_FORM", "INSPECTION_RECORD", "LAB_REPORT",
  "PROCESS_LOG", "FACILITY_RECEIPT", "TRANSFER_NOTE", "CHAIN_OF_CUSTODY_LOG",
  "OTHER_OPAQUE_REFERENCE",
] as const;

const evidenceKind = (requiredField = true) => ({
  customParameterType: "string" as const,
  required: requiredField,
  allowedValues: oneOf(EVIDENCE_KINDS),
});

export const collectionIntake = defineObject({
  apiName: "CollectionIntake",
  displayName: "Collection Intake",
  pluralDisplayName: "Collection Intakes",
  description: "An offered recycling consignment. Declared material and quantity describe the offer; received evidence and lifecycle status are recorded separately. An intake may yield no accepted lots.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  properties: {
    intakeId: str(), offeredDescriptionCode: str(), declaredMaterialCode: str(),
    declaredQuantity: dbl(), declaredUnit: str(), sourceCategory: str(),
    receivedAt: ts(), evidenceKind: str(), evidenceRef: str(), status: str(), updatedAt: ts(),
  },
});

export const materialLot = defineObject({
  apiName: "MaterialLot",
  displayName: "Material Lot",
  pluralDisplayName: "Material Lots",
  description: "A traceable material lot with an evidenced observed quantity and unit, material code, optional evidenced quality or contamination, parent intake and optional parent-lot lineage. Missing observations remain explicit UNKNOWN and must not be replaced with zero.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  properties: {
    lotId: str(), parentIntakeId: str(), parentLotIds: str(), materialCode: str(),
    inputRunId: str(), outputRunId: str(),
    observedQuantity: dbl(), observedUnit: str(), quantityObservation: str(),
    qualityStatus: str(), qualityGrade: str(), qualityEvidenceRef: str(),
    contaminationStatus: str(), contaminationCode: str(), contaminationEvidenceRef: str(),
    status: str(), observedAt: ts(),
    evidenceKind: str(), evidenceRef: str(),
  },
});

export const processingRun = defineObject({
  apiName: "ProcessingRun",
  displayName: "Processing Run",
  pluralDisplayName: "Processing Runs",
  description: "A facility operation over one or more material lots. Inputs and outputs are explicit links. Start/completion timestamps and outcome remain unknown until recorded and are never defaulted.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  properties: {
    runId: str(), facilityRef: str(), processType: str(), processNoteCode: str(),
    startedAt: ts(), completedAt: ts(), status: str(), outcome: str(),
    evidenceKind: str(), evidenceRef: str(), updatedAt: ts(),
  },
});

export const recoveredResource = defineObject({
  apiName: "RecoveredResource",
  displayName: "Recovered Resource",
  pluralDisplayName: "Recovered Resources",
  description: "A recovered material output from a processing run. Quantity, grade and destination readiness are recorded only when evidenced. Grade is an attribute of a recovered resource and never an inferred quality claim.",
  primaryKeyPropertyApiName: "resourceId",
  titlePropertyApiName: "resourceId",
  properties: {
    resourceId: str(), outputLotId: str(), outputMaterialCode: str(),
    evidencedQuantity: dbl(), evidencedUnit: str(), quantityObservation: str(),
    gradeStatus: str(), grade: str(), gradeEvidenceRef: str(), destinationReadiness: str(),
    destinationReadinessEvidenceRef: str(), status: str(), observedAt: ts(),
    evidenceKind: str(), evidenceRef: str(),
  },
});

export const custodyHandover = defineObject({
  apiName: "CustodyHandover",
  displayName: "Custody Handover",
  pluralDisplayName: "Custody Handovers",
  description: "An evidence-linked operational custody handover from one organization reference to another for one or more lots. It records a handover event and does not decide legal title, ownership, permits, compliance, payment or physical safety.",
  primaryKeyPropertyApiName: "handoverId",
  titlePropertyApiName: "handoverId",
  properties: {
    handoverId: str(), lotId: str(), fromPartyRef: str(), toPartyRef: str(), handedOverAt: ts(),
    evidenceKind: str(), evidenceRef: str(), status: str(),
  },
});

const linkMeta = (apiName: string, displayName: string, pluralDisplayName: string) => ({
  apiName, displayName, pluralDisplayName, visibility: "NORMAL" as const,
});

export const intakeToLots = defineLink({
  apiName: "intake-to-material-lots",
  one: { object: collectionIntake, metadata: linkMeta("collectionIntake", "Collection Intake", "Collection Intakes") },
  toMany: { object: materialLot, metadata: linkMeta("materialLots", "Material Lot", "Material Lots") },
  manyForeignKeyProperty: "parentIntakeId",
});
export const runInputLots = defineLink({
  apiName: "processing-run-input-lots",
  one: { object: processingRun, metadata: linkMeta("processingRun", "Processing Run", "Processing Runs") },
  toMany: { object: materialLot, metadata: linkMeta("inputLots", "Input Lot", "Input Lots") },
  manyForeignKeyProperty: "inputRunId",
});
export const runOutputLots = defineLink({
  apiName: "processing-run-output-lots",
  one: { object: processingRun, metadata: linkMeta("processingRun", "Processing Run", "Processing Runs") },
  toMany: { object: materialLot, metadata: linkMeta("outputLots", "Output Lot", "Output Lots") },
  manyForeignKeyProperty: "outputRunId",
});
export const lotToHandover = defineLink({
  apiName: "material-lot-to-custody-handovers",
  one: { object: materialLot, metadata: linkMeta("materialLot", "Material Lot", "Material Lots") },
  toMany: { object: custodyHandover, metadata: linkMeta("handovers", "Custody Handover", "Custody Handovers") },
  manyForeignKeyProperty: "lotId",
});
export const outputLotRecoveredResources = defineLink({
  apiName: "output-lot-recovered-resources",
  one: { object: materialLot, metadata: linkMeta("outputLot", "Output Lot", "Output Lots") },
  toMany: { object: recoveredResource, metadata: linkMeta("recoveredResources", "Recovered Resource", "Recovered Resources") },
  manyForeignKeyProperty: "outputLotId",
});

export const recordIntake = defineCreateObjectAction({
  objectType: collectionIntake,
  apiName: "record-collection-intake",
  displayName: "Record Collection Intake",
  description: "Record an offered consignment and its receipt evidence. Declared quantity and unit describe the offer, not accepted material.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    intakeId: opaqueReference(), offeredDescriptionCode: opaqueReference(), declaredMaterialCode: opaqueReference(),
    declaredQuantity: optional("double"), declaredUnit: choice(UNITS, false), sourceCategory: choice(SOURCE_CATEGORIES),
    receivedAt: required("timestamp"), evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
    status: choice(INTAKE_STATUSES), updatedAt: required("timestamp"),
  },
});

export const recordMaterialLot = defineCreateObjectAction({
  objectType: materialLot,
  apiName: "record-material-lot",
  displayName: "Record Material Lot",
  description: "Record an evidenced lot observation, including its parent intake and optional parent-lot lineage. Unknown quantities remain explicit UNKNOWN, never zero.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    lotId: opaqueReference(), parentIntakeId: opaqueReference(), parentLotIds: opaqueReference(false),
    materialCode: opaqueReference(), inputRunId: opaqueReference(false), outputRunId: opaqueReference(false),
    observedQuantity: { ...optional("double"), conditionalOverrides: requiredWhenEqual("quantityObservation", "OBSERVED") },
    observedUnit: { ...choice(UNITS, false), conditionalOverrides: requiredWhenEqual("quantityObservation", "OBSERVED") },
    quantityObservation: choice(QUANTITY_OBSERVATIONS), status: choice(LOT_STATUSES),
    observedAt: required("timestamp"), evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
  parameterOrdering: ["lotId", "parentIntakeId", "parentLotIds", "materialCode", "inputRunId", "outputRunId", "quantityObservation", "observedQuantity", "observedUnit", "qualityStatus", "qualityGrade", "qualityEvidenceRef", "contaminationStatus", "contaminationCode", "contaminationEvidenceRef", "status", "observedAt", "evidenceKind", "evidenceRef"],
});

export const recordProcessingRun = defineCreateObjectAction({
  objectType: processingRun,
  apiName: "record-processing-run",
  displayName: "Record Processing Run",
  description: "Record a processing run with facility reference, declared process type, lifecycle status, and optional timestamps. Missing completion remains unknown.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    runId: opaqueReference(), facilityRef: opaqueReference(), processType: choice(PROCESS_TYPES),
    processNoteCode: opaqueReference(false), startedAt: optional("timestamp"),
    completedAt: { ...optional("timestamp"), conditionalOverrides: requiredForAny("status", ["COMPLETED", "PARTIALLY_COMPLETED"]) },
    status: choice(RUN_STATUSES), outcome: choice(RUN_OUTCOMES), evidenceKind: evidenceKind(),
    evidenceRef: evidenceReference(), updatedAt: required("timestamp"),
  },
  parameterOrdering: ["runId", "facilityRef", "processType", "processNoteCode", "status", "startedAt", "completedAt", "outcome", "evidenceKind", "evidenceRef", "updatedAt"],
});

export const recordRecoveredResource = defineCreateObjectAction({
  objectType: recoveredResource,
  apiName: "record-recovered-resource",
  displayName: "Record Recovered Resource",
  description: "Record an evidenced recovered resource and destination readiness from a processing output lot. Grade is recorded only with an evidence basis.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    resourceId: opaqueReference(), outputLotId: opaqueReference(), outputMaterialCode: opaqueReference(),
    evidencedQuantity: { ...optional("double"), conditionalOverrides: requiredWhenEqual("quantityObservation", "OBSERVED") },
    evidencedUnit: { ...choice(UNITS, false), conditionalOverrides: requiredWhenEqual("quantityObservation", "OBSERVED") },
    quantityObservation: choice(QUANTITY_OBSERVATIONS), gradeStatus: choice(OBSERVATION_STATES),
    destinationReadiness: choice(DESTINATION_READINESS),
    destinationReadinessEvidenceRef: {
      ...opaqueReference(false),
      conditionalOverrides: requiredForAny("destinationReadiness", ["READY_FOR_TRANSFER", "DISPATCHED"]),
    },
    status: choice(LOT_STATUSES),
    observedAt: required("timestamp"), evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
  parameterOrdering: ["resourceId", "outputLotId", "outputMaterialCode", "quantityObservation", "evidencedQuantity", "evidencedUnit", "gradeStatus", "grade", "gradeEvidenceRef", "destinationReadiness", "destinationReadinessEvidenceRef", "status", "observedAt", "evidenceKind", "evidenceRef"],
});

export const recordCustodyHandover = defineCreateObjectAction({
  objectType: custodyHandover,
  apiName: "record-custody-handover",
  displayName: "Record Custody Handover",
  description: "Record an evidence-linked operational handover between organization references for one or more lots. This action does not assert legal title transfer or regulatory compliance.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    handoverId: opaqueReference(), fromPartyRef: opaqueReference(), toPartyRef: opaqueReference(),
    lotId: opaqueReference(), handedOverAt: required("timestamp"), evidenceKind: evidenceKind(),
    evidenceRef: evidenceReference(), status: choice(HANDOVER_STATUSES),
  },
});

export const updateIntakeStatus = defineModifyObjectAction({
  objectType: collectionIntake,
  apiName: "update-intake-status",
  displayName: "Update Intake Status",
  description: "Advance or close an intake lifecycle using a constrained status value.",
  excludedProperties: ["status", "updatedAt", "evidenceKind", "evidenceRef"],
  parameterConfiguration: {
    status: choice(INTAKE_STATUSES), updatedAt: required("timestamp"),
    evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
});

export const recordLotQuality = defineModifyObjectAction({
  objectType: materialLot,
  apiName: "record-material-lot-quality",
  displayName: "Record Material Lot Quality",
  description: "Attach an evidenced quality grade or contamination observation to a lot. The evidence reference is required for the corresponding value.",
  excludedProperties: ["qualityStatus", "qualityGrade", "qualityEvidenceRef", "contaminationStatus", "contaminationCode", "contaminationEvidenceRef"],
  parameterConfiguration: {
    qualityStatus: choice(OBSERVATION_STATES),
    qualityGrade: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("qualityStatus", "RECORDED") },
    qualityEvidenceRef: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("qualityStatus", "RECORDED") },
    contaminationStatus: choice(OBSERVATION_STATES),
    contaminationCode: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("contaminationStatus", "RECORDED") },
    contaminationEvidenceRef: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("contaminationStatus", "RECORDED") },
  },
  parameterOrdering: ["parentIntakeId", "parentLotIds", "materialCode", "inputRunId", "outputRunId", "observedQuantity", "observedUnit", "quantityObservation", "qualityStatus", "qualityGrade", "qualityEvidenceRef", "contaminationStatus", "contaminationCode", "contaminationEvidenceRef", "status", "observedAt", "evidenceKind", "evidenceRef"],
});

export const updateLotStatus = defineModifyObjectAction({
  objectType: materialLot,
  apiName: "update-material-lot-status",
  displayName: "Update Material Lot Status",
  description: "Advance or close a lot lifecycle using a constrained status value.",
  excludedProperties: ["status", "observedAt", "evidenceKind", "evidenceRef"],
  parameterConfiguration: {
    status: choice(LOT_STATUSES), observedAt: required("timestamp"),
    evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
});

export const assignLotRunRelations = defineModifyObjectAction({
  objectType: materialLot,
  apiName: "assign-material-lot-run-relations",
  displayName: "Assign Material Lot Run Relations",
  description: "Attach a lot as the input and/or output of processing runs using explicit run references. Either reference may be supplied independently.",
  excludedProperties: ["inputRunId", "outputRunId", "evidenceKind", "evidenceRef"],
  parameterConfiguration: {
    inputRunId: opaqueReference(false), outputRunId: opaqueReference(false),
    evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
});

export const updateProcessingRun = defineModifyObjectAction({
  objectType: processingRun,
  apiName: "update-processing-run",
  displayName: "Update Processing Run",
  description: "Record lifecycle progress, completion evidence, and outcome for a processing run.",
  excludedProperties: ["status", "outcome", "startedAt", "completedAt", "evidenceKind", "evidenceRef", "updatedAt"],
  parameterConfiguration: {
    status: choice(RUN_STATUSES), outcome: choice(RUN_OUTCOMES),
    startedAt: optional("timestamp"),
    completedAt: { ...optional("timestamp"), conditionalOverrides: requiredForAny("status", ["COMPLETED", "PARTIALLY_COMPLETED"]) },
    evidenceKind: evidenceKind(), evidenceRef: evidenceReference(), updatedAt: required("timestamp"),
  },
  parameterOrdering: ["facilityRef", "processType", "processNoteCode", "status", "startedAt", "completedAt", "outcome", "evidenceKind", "evidenceRef", "updatedAt"],
});

export const updateRecoveredResource = defineModifyObjectAction({
  objectType: recoveredResource,
  apiName: "update-recovered-resource",
  displayName: "Update Recovered Resource",
  description: "Record evidenced grade or destination readiness changes for a recovered resource.",
  excludedProperties: ["gradeStatus", "grade", "gradeEvidenceRef", "destinationReadiness", "destinationReadinessEvidenceRef", "status", "observedAt", "evidenceKind", "evidenceRef"],
  parameterConfiguration: {
    gradeStatus: choice(OBSERVATION_STATES),
    grade: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("gradeStatus", "RECORDED") },
    gradeEvidenceRef: { ...opaqueReference(false), conditionalOverrides: requiredWhenEqual("gradeStatus", "RECORDED") },
    destinationReadiness: choice(DESTINATION_READINESS),
    destinationReadinessEvidenceRef: {
      ...opaqueReference(false),
      conditionalOverrides: requiredForAny("destinationReadiness", ["READY_FOR_TRANSFER", "DISPATCHED"]),
    },
    status: choice(LOT_STATUSES), observedAt: required("timestamp"), evidenceKind: evidenceKind(), evidenceRef: evidenceReference(),
  },
  parameterOrdering: ["outputLotId", "outputMaterialCode", "evidencedQuantity", "evidencedUnit", "quantityObservation", "gradeStatus", "grade", "gradeEvidenceRef", "destinationReadiness", "destinationReadinessEvidenceRef", "status", "observedAt", "evidenceKind", "evidenceRef"],
});

export const updateCustodyHandover = defineModifyObjectAction({
  objectType: custodyHandover,
  apiName: "update-custody-handover",
  displayName: "Update Custody Handover",
  description: "Mark an operational handover record disputed, cancelled, or superseded with a new evidence reference.",
  excludedProperties: ["status", "evidenceKind", "evidenceRef"],
  parameterConfiguration: { status: choice(HANDOVER_STATUSES), evidenceKind: evidenceKind(), evidenceRef: evidenceReference() },
});
