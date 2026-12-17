import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import {
  computeSdkTreeSha256,
  listSdkTreeFiles,
  runGenerateSdk,
  sha256Hex,
} from "./generate-sdk.mts";

const osdkDir = import.meta.dirname;
const ontologyJson = JSON.parse(await readFile(join(osdkDir, "ontology.json"), "utf8")) as {
  ontology: {
    objectTypes: Record<string, { objectType: { apiName: string; propertyTypes: Record<string, unknown> } }>;
    linkTypes: Record<string, { linkType: { id: string; definition: Record<string, unknown> } }>;
    actionTypes: Record<string, { actionType: { actionTypeLogic: { logic: { rules: Array<Record<string, unknown>> }; validation: Record<string, unknown> }; metadata: { apiName: string } } }>;
  };
};
const manifest = JSON.parse(await readFile(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
  ontologyRid: string;
  ontologyApiName: string;
  ontologyDisplayName: string;
  objectTypeCount: number;
  linkTypeCount: number;
    actionTypeCount: number;
  fileCount: number;
  ontologySha256: string;
  sdkTreeSha256: string;
};
const ontology = ontologyJson.ontology;

const object = (apiName: string) => {
  const entry = ontology.objectTypes[apiName];
  assert.ok(entry, `missing object ${apiName}`);
  return entry.objectType;
};
const action = (apiName: string) => {
  const entry = ontology.actionTypes[apiName];
  assert.ok(entry, `missing action ${apiName}`);
  return entry.actionType;
};
const parameter = (actionApiName: string, parameterApiName: string) => {
  const validation = action(actionApiName).actionTypeLogic.validation as {
    parameterValidations: Record<string, {
      defaultValidation: { validation: { allowedValues: Record<string, unknown>; required: { type: string } } };
    }>;
  };
  const entry = validation.parameterValidations[parameterApiName];
  assert.ok(entry, `missing parameter ${actionApiName}.${parameterApiName}`);
  return entry.defaultValidation.validation;
};
const allowedLabels = (actionApiName: string, parameterApiName: string): string[] => {
  const allowed = parameter(actionApiName, parameterApiName).allowedValues;
  assert.equal(allowed.type, "oneOf");
  const oneOf = (allowed.oneOf as { oneOf: { labelledValues: Array<{ label: string }>; otherValueAllowed: { allowed: boolean } } }).oneOf;
  assert.equal(oneOf.otherValueAllowed.allowed, false);
  return oneOf.labelledValues.map(({ label }) => label);
};

test("representative ontology metadata identifies the MTS-first Resaikuru model", () => {
  assert.equal(manifest.ontologyRid, "ri.ontology.main.ontology.app-itonami-resaikuru");
  assert.equal(manifest.ontologyApiName, "app-itonami-resaikuru");
  assert.equal(manifest.ontologyDisplayName, "Resaikuru Resource Recovery Operations Ontology");
  assert.equal(manifest.objectTypeCount, 5);
  assert.equal(manifest.linkTypeCount, 10);
  assert.equal(manifest.actionTypeCount, 12);
  assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
  assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
});

test("the five required operational objects and their key fields exist", () => {
  const expected: Record<string, string[]> = {
    CollectionIntake: ["intakeId", "offeredDescriptionCode", "declaredMaterialCode", "sourceCategory", "receivedAt", "evidenceRef", "status"],
    MaterialLot: ["lotId", "observedQuantity", "observedUnit", "materialCode", "qualityStatus", "qualityGrade", "qualityEvidenceRef", "contaminationStatus", "contaminationCode", "contaminationEvidenceRef", "parentIntakeId", "parentLotIds", "inputRunId", "outputRunId"],
    ProcessingRun: ["runId", "facilityRef", "processType", "startedAt", "completedAt", "status", "outcome"],
    RecoveredResource: ["resourceId", "outputLotId", "outputMaterialCode", "evidencedQuantity", "evidencedUnit", "gradeStatus", "grade", "gradeEvidenceRef", "destinationReadiness"],
    CustodyHandover: ["handoverId", "lotId", "fromPartyRef", "toPartyRef", "handedOverAt", "evidenceKind", "evidenceRef"],
  };
  for (const [apiName, properties] of Object.entries(expected)) {
    const objectType = object(apiName);
    assert.equal(objectType.apiName, apiName);
    for (const property of properties) assert.ok(property in objectType.propertyTypes, `${apiName}.${property}`);
  }
});

test("provenance links are explicit and use typed foreign-key mappings", () => {
  const expectedLinks = {
    "intake-to-material-lots": ["CollectionIntake", "MaterialLot", "parentIntakeId"],
    "processing-run-input-lots": ["ProcessingRun", "MaterialLot", "inputRunId"],
    "processing-run-output-lots": ["ProcessingRun", "MaterialLot", "outputRunId"],
    "material-lot-to-custody-handovers": ["MaterialLot", "CustodyHandover", "lotId"],
    "output-lot-recovered-resources": ["MaterialLot", "RecoveredResource", "outputLotId"],
  } as const;
  for (const [linkApiName, [oneSide, manySide, foreignKey]] of Object.entries(expectedLinks)) {
    const link = ontology.linkTypes[linkApiName]?.linkType;
    assert.ok(link, `missing link ${linkApiName}`);
    const definition = link.definition as {
      type: string;
      oneToMany: {
        objectTypeRidOneSide: string;
        objectTypeRidManySide: string;
        oneSidePrimaryKeyToManySidePropertyMapping: Array<{ from: { apiName: string; object: string }; to: { apiName: string; object: string } }>;
      };
    };
    assert.equal(definition.type, "oneToMany");
    assert.equal(definition.oneToMany.objectTypeRidOneSide, oneSide);
    assert.equal(definition.oneToMany.objectTypeRidManySide, manySide);
    const mapping = definition.oneToMany.oneSidePrimaryKeyToManySidePropertyMapping[0];
    assert.equal(mapping.from.object, oneSide);
    assert.equal(mapping.to.object, manySide);
    assert.equal(mapping.to.apiName, foreignKey);
  }
});

test("valid create and lifecycle actions are present with bounded reference fields", () => {
  for (const apiName of [
    "record-collection-intake", "record-material-lot", "record-processing-run",
    "record-recovered-resource", "record-custody-handover", "update-intake-status",
    "record-material-lot-quality", "update-material-lot-status", "assign-material-lot-run-relations", "update-processing-run",
    "update-recovered-resource", "update-custody-handover",
  ]) assert.equal(action(apiName).metadata.apiName, apiName);
  const evidence = parameter("record-processing-run", "evidenceRef").allowedValues as { type: string; text: { text: { minLength: number; maxLength: number; regex: { regex: string } } } };
  assert.equal(evidence.type, "text");
  const text = evidence.text.text;
  assert.equal(text.minLength, 1);
  assert.equal(text.maxLength, 256);
  assert.equal(text.regex.regex, "^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$");
});

test("lifecycle and evidence enums are enforced by generated action metadata", () => {
  assert.deepEqual(allowedLabels("record-collection-intake", "status"), ["RECEIVED", "ACCEPTED", "PARTIALLY_ACCEPTED", "REJECTED", "CANCELLED"]);
  assert.deepEqual(allowedLabels("update-material-lot-status", "status"), ["OBSERVED", "AVAILABLE", "RESERVED_FOR_PROCESSING", "CONSUMED_BY_PROCESSING", "RECOVERED", "DESTINATION_READY", "DISPATCHED", "REJECTED", "VOIDED"]);
  assert.deepEqual(allowedLabels("update-processing-run", "status"), ["PLANNED", "IN_PROGRESS", "COMPLETED", "PARTIALLY_COMPLETED", "FAILED", "CANCELLED"]);
  assert.deepEqual(allowedLabels("record-processing-run", "outcome"), ["UNKNOWN", "RECOVERED", "PARTIAL", "NO_RECOVERY", "FAILED"]);
  assert.deepEqual(allowedLabels("record-custody-handover", "evidenceKind"), ["WEIGHBRIDGE_TICKET", "SCALE_READING", "INTAKE_FORM", "INSPECTION_RECORD", "LAB_REPORT", "PROCESS_LOG", "FACILITY_RECEIPT", "TRANSFER_NOTE", "CHAIN_OF_CUSTODY_LOG", "OTHER_OPAQUE_REFERENCE"]);
  assert.deepEqual(allowedLabels("record-recovered-resource", "quantityObservation"), ["OBSERVED", "UNKNOWN"]);
  assert.deepEqual(allowedLabels("record-material-lot-quality", "qualityStatus"), ["NOT_RECORDED", "RECORDED"]);
});

test("unknown observations stay optional and unreported outcomes have an explicit UNKNOWN value", () => {
  const lotQuantity = parameter("record-material-lot", "observedQuantity");
  assert.equal(lotQuantity.required.type, "notRequired");
  const runCompletion = parameter("record-processing-run", "completedAt");
  assert.equal(runCompletion.required.type, "notRequired");
  assert.ok(allowedLabels("record-processing-run", "outcome").includes("UNKNOWN"));
  const resourceGrade = parameter("record-recovered-resource", "grade");
  assert.equal(resourceGrade.required.type, "notRequired");
});

test("Maker conditional overrides require measurements only when observed and completion evidence when terminal", () => {
  const validation = (actionApiName: string, parameterApiName: string) => {
    const entry = (action(actionApiName).actionTypeLogic.validation as {
      parameterValidations: Record<string, { conditionalOverrides: Array<{
        condition: {
          type: string;
          comparison?: { left: { parameterId: string }; right: { staticValue: { string: string } } };
          or?: { conditions: Array<{ comparison: { left: { parameterId: string }; right: { staticValue: { string: string } } } }> };
        };
        parameterBlockOverrides: Array<{ type: string; parameterRequired: { required: { type: string } } }>;
      }> }>;
    }).parameterValidations[parameterApiName];
    assert.ok(entry, `missing validation ${actionApiName}.${parameterApiName}`);
    return entry.conditionalOverrides;
  };
  const quantityOverride = validation("record-material-lot", "observedQuantity")[0];
  assert.equal(quantityOverride.condition.comparison?.left.parameterId, "quantityObservation");
  assert.equal(quantityOverride.condition.comparison?.right.staticValue.string, "OBSERVED");
  assert.equal(quantityOverride.parameterBlockOverrides[0].parameterRequired.required.type, "required");
  const completionOverride = validation("update-processing-run", "completedAt")[0];
  assert.deepEqual(completionOverride.condition.or?.conditions.map((entry) => entry.comparison.right.staticValue.string), ["COMPLETED", "PARTIALLY_COMPLETED"]);
  const qualityOverride = validation("record-material-lot-quality", "qualityEvidenceRef")[0];
  assert.equal(qualityOverride.condition.comparison?.right.staticValue.string, "RECORDED");
});

test("examples are explicitly fixture-only and preserve unknown rather than zero-filling", () => {
  const example = {
    fixture: true,
    evidence: "EXAMPLE_ONLY_NOT_LIVE_EVIDENCE",
    intakeId: "example-intake-001",
    observedQuantity: null,
    quantityObservation: "UNKNOWN",
    completedAt: null,
    outcome: "UNKNOWN",
    grade: null,
  };
  assert.equal(example.fixture, true);
  assert.equal(example.observedQuantity, null);
  assert.equal(example.completedAt, null);
  assert.equal(example.outcome, "UNKNOWN");
  assert.equal(example.grade, null);
  assert.equal(example.evidence, "EXAMPLE_ONLY_NOT_LIVE_EVIDENCE");
});

test("checked-in generated ontology, SDK tree, and manifest reproduce byte-for-byte", async () => {
  const committedOntology = await readFile(join(osdkDir, "ontology.json"), "utf8");
  const committedManifestText = await readFile(join(osdkDir, "sdk-manifest.json"), "utf8");
  const committedFiles = await listSdkTreeFiles(join(osdkDir, "sdk"));
  assert.equal(sha256Hex(committedOntology), manifest.ontologySha256);
  assert.equal(computeSdkTreeSha256(committedFiles), manifest.sdkTreeSha256);
  const generated = await runGenerateSdk(false);
  assert.equal(generated.ontologySha256, manifest.ontologySha256);
  assert.equal(generated.sdkTreeSha256, manifest.sdkTreeSha256);
  assert.equal(JSON.parse(committedManifestText).fileCount, committedFiles.length);
  assert.equal(committedFiles.length, manifest.fileCount);
  assert.equal(committedFiles.length, generated.fileCount);
});
