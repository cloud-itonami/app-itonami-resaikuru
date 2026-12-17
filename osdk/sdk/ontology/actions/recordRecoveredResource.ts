import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRecoveredResource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    destinationReadiness: {
      displayName: 'DestinationReadiness';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    destinationReadinessEvidenceRef: {
      displayName: 'DestinationReadinessEvidenceRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    evidencedQuantity: {
      displayName: 'EvidencedQuantity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    evidencedUnit: {
      displayName: 'EvidencedUnit';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    evidenceKind: {
      displayName: 'EvidenceKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceRef: {
      displayName: 'EvidenceRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grade: {
      displayName: 'Grade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gradeEvidenceRef: {
      displayName: 'GradeEvidenceRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gradeStatus: {
      displayName: 'GradeStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    outputLotId: {
      displayName: 'OutputLotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputMaterialCode: {
      displayName: 'OutputMaterialCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityObservation: {
      displayName: 'QuantityObservation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resourceId: {
      displayName: 'ResourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an evidenced recovered resource and destination readiness from a processing output lot. Grade is recorded only with an evidence basis.
   */
  export interface Params {
    readonly destinationReadiness: ActionParam.PrimitiveType<'string'>;

    readonly destinationReadinessEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidencedQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly evidencedUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly grade?: ActionParam.PrimitiveType<'string'> | null;

    readonly gradeEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly gradeStatus: ActionParam.PrimitiveType<'string'>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly outputLotId: ActionParam.PrimitiveType<'string'>;

    readonly outputMaterialCode: ActionParam.PrimitiveType<'string'>;

    readonly quantityObservation: ActionParam.PrimitiveType<'string'>;

    readonly resourceId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an evidenced recovered resource and destination readiness from a processing output lot. Grade is recorded only with an evidence basis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRecoveredResource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRecoveredResource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an evidenced recovered resource and destination readiness from a processing output lot. Grade is recorded only with an evidence basis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} destinationReadiness
 * @param {ActionParam.PrimitiveType<"string">} [destinationReadinessEvidenceRef]
 * @param {ActionParam.PrimitiveType<"double">} [evidencedQuantity]
 * @param {ActionParam.PrimitiveType<"string">} [evidencedUnit]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} [grade]
 * @param {ActionParam.PrimitiveType<"string">} [gradeEvidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} gradeStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"string">} outputLotId
 * @param {ActionParam.PrimitiveType<"string">} outputMaterialCode
 * @param {ActionParam.PrimitiveType<"string">} quantityObservation
 * @param {ActionParam.PrimitiveType<"string">} resourceId
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface recordRecoveredResource extends ActionDefinition<recordRecoveredResource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRecoveredResource';
    description: 'Record an evidenced recovered resource and destination readiness from a processing output lot. Grade is recorded only with an evidence basis.';
    displayName: 'Record Recovered Resource';
    modifiedEntities: {
      RecoveredResource: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRecoveredResource.ParamsDefinition;
    rid: 'ri.action.record-recovered-resource';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-recovered-resource';

    signatures: recordRecoveredResource.Signatures;
  };
  apiName: 'recordRecoveredResource';
  type: 'action';
  unsanitizedApiName: 'record-recovered-resource';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRecoveredResource: recordRecoveredResource = {
  apiName: 'recordRecoveredResource',
  type: 'action',
  unsanitizedApiName: 'record-recovered-resource',
  osdkMetadata: $osdkMetadata,
};
