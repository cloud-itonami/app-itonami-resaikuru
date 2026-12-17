import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { RecoveredResource } from '../objects/RecoveredResource.js';

export namespace updateRecoveredResource {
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<RecoveredResource>;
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
      nullable: true;
      type: 'string';
    };
    outputMaterialCode: {
      displayName: 'OutputMaterialCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityObservation: {
      displayName: 'QuantityObservation';
      multiplicity: false;
      nullable: true;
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
   * Record evidenced grade or destination readiness changes for a recovered resource.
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

    readonly objectToModifyParameter: ActionParam.ObjectType<RecoveredResource>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly outputLotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputMaterialCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityObservation?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record evidenced grade or destination readiness changes for a recovered resource.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRecoveredResource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRecoveredResource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record evidenced grade or destination readiness changes for a recovered resource.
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
 * @param {ActionParam.ObjectType<RecoveredResource>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"string">} [outputLotId]
 * @param {ActionParam.PrimitiveType<"string">} [outputMaterialCode]
 * @param {ActionParam.PrimitiveType<"string">} [quantityObservation]
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface updateRecoveredResource extends ActionDefinition<updateRecoveredResource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRecoveredResource';
    description: 'Record evidenced grade or destination readiness changes for a recovered resource.';
    displayName: 'Update Recovered Resource';
    modifiedEntities: {
      RecoveredResource: {
        created: false;
        modified: true;
      };
    };
    parameters: updateRecoveredResource.ParamsDefinition;
    rid: 'ri.action.update-recovered-resource';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-recovered-resource';

    signatures: updateRecoveredResource.Signatures;
  };
  apiName: 'updateRecoveredResource';
  type: 'action';
  unsanitizedApiName: 'update-recovered-resource';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRecoveredResource: updateRecoveredResource = {
  apiName: 'updateRecoveredResource',
  type: 'action',
  unsanitizedApiName: 'update-recovered-resource',
  osdkMetadata: $osdkMetadata,
};
