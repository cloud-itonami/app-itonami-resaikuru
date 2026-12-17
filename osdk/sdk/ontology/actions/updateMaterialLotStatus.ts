import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { MaterialLot } from '../objects/MaterialLot.js';

export namespace updateMaterialLotStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contaminationCode: {
      displayName: 'ContaminationCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contaminationEvidenceRef: {
      displayName: 'ContaminationEvidenceRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contaminationStatus: {
      displayName: 'ContaminationStatus';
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
    inputRunId: {
      displayName: 'InputRunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    materialCode: {
      displayName: 'MaterialCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<MaterialLot>;
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    observedQuantity: {
      displayName: 'ObservedQuantity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    observedUnit: {
      displayName: 'ObservedUnit';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputRunId: {
      displayName: 'OutputRunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parentIntakeId: {
      displayName: 'ParentIntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parentLotIds: {
      displayName: 'ParentLotIds';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityEvidenceRef: {
      displayName: 'QualityEvidenceRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityStatus: {
      displayName: 'QualityStatus';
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
   * Advance or close a lot lifecycle using a constrained status value.
   */
  export interface Params {
    readonly contaminationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly contaminationEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly contaminationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly inputRunId?: ActionParam.PrimitiveType<'string'> | null;

    readonly materialCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<MaterialLot>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly observedQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly observedUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputRunId?: ActionParam.PrimitiveType<'string'> | null;

    readonly parentIntakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly parentLotIds?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityObservation?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance or close a lot lifecycle using a constrained status value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMaterialLotStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMaterialLotStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance or close a lot lifecycle using a constrained status value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contaminationCode]
 * @param {ActionParam.PrimitiveType<"string">} [contaminationEvidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} [contaminationStatus]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} [inputRunId]
 * @param {ActionParam.PrimitiveType<"string">} [materialCode]
 * @param {ActionParam.ObjectType<MaterialLot>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"double">} [observedQuantity]
 * @param {ActionParam.PrimitiveType<"string">} [observedUnit]
 * @param {ActionParam.PrimitiveType<"string">} [outputRunId]
 * @param {ActionParam.PrimitiveType<"string">} [parentIntakeId]
 * @param {ActionParam.PrimitiveType<"string">} [parentLotIds]
 * @param {ActionParam.PrimitiveType<"string">} [qualityEvidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"string">} [qualityStatus]
 * @param {ActionParam.PrimitiveType<"string">} [quantityObservation]
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface updateMaterialLotStatus extends ActionDefinition<updateMaterialLotStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMaterialLotStatus';
    description: 'Advance or close a lot lifecycle using a constrained status value.';
    displayName: 'Update Material Lot Status';
    modifiedEntities: {
      MaterialLot: {
        created: false;
        modified: true;
      };
    };
    parameters: updateMaterialLotStatus.ParamsDefinition;
    rid: 'ri.action.update-material-lot-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-material-lot-status';

    signatures: updateMaterialLotStatus.Signatures;
  };
  apiName: 'updateMaterialLotStatus';
  type: 'action';
  unsanitizedApiName: 'update-material-lot-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMaterialLotStatus: updateMaterialLotStatus = {
  apiName: 'updateMaterialLotStatus',
  type: 'action',
  unsanitizedApiName: 'update-material-lot-status',
  osdkMetadata: $osdkMetadata,
};
