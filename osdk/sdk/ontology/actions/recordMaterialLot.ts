import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMaterialLot {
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
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialCode: {
      displayName: 'MaterialCode';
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
      nullable: false;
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
   * Record an evidenced lot observation, including its parent intake and optional parent-lot lineage. Unknown quantities remain explicit UNKNOWN, never zero.
   */
  export interface Params {
    readonly contaminationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly contaminationEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly contaminationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly inputRunId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly materialCode: ActionParam.PrimitiveType<'string'>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly observedQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly observedUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputRunId?: ActionParam.PrimitiveType<'string'> | null;

    readonly parentIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly parentLotIds?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityObservation: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an evidenced lot observation, including its parent intake and optional parent-lot lineage. Unknown quantities remain explicit UNKNOWN, never zero.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMaterialLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMaterialLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an evidenced lot observation, including its parent intake and optional parent-lot lineage. Unknown quantities remain explicit UNKNOWN, never zero.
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
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"string">} materialCode
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"double">} [observedQuantity]
 * @param {ActionParam.PrimitiveType<"string">} [observedUnit]
 * @param {ActionParam.PrimitiveType<"string">} [outputRunId]
 * @param {ActionParam.PrimitiveType<"string">} parentIntakeId
 * @param {ActionParam.PrimitiveType<"string">} [parentLotIds]
 * @param {ActionParam.PrimitiveType<"string">} [qualityEvidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"string">} [qualityStatus]
 * @param {ActionParam.PrimitiveType<"string">} quantityObservation
 * @param {ActionParam.PrimitiveType<"string">} status
 */
export interface recordMaterialLot extends ActionDefinition<recordMaterialLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMaterialLot';
    description: 'Record an evidenced lot observation, including its parent intake and optional parent-lot lineage. Unknown quantities remain explicit UNKNOWN, never zero.';
    displayName: 'Record Material Lot';
    modifiedEntities: {
      MaterialLot: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMaterialLot.ParamsDefinition;
    rid: 'ri.action.record-material-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-material-lot';

    signatures: recordMaterialLot.Signatures;
  };
  apiName: 'recordMaterialLot';
  type: 'action';
  unsanitizedApiName: 'record-material-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMaterialLot: recordMaterialLot = {
  apiName: 'recordMaterialLot',
  type: 'action',
  unsanitizedApiName: 'record-material-lot',
  osdkMetadata: $osdkMetadata,
};
