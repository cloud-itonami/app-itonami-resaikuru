import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMaterialLotStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotStatus: {
      displayName: 'LotStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    netWeightKg: {
      displayName: 'NetWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the lifecycle status of an existing material lot and optionally attaches quality or grade evidence references.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly lotStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly netWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityEvidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lifecycle status of an existing material lot and optionally attaches quality or grade evidence references.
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
 * Updates the lifecycle status of an existing material lot and optionally attaches quality or grade evidence references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"string">} lotStatus
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"double">} [netWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [qualityEvidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMaterialLotStatus extends ActionDefinition<updateMaterialLotStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMaterialLotStatus';
    description: 'Updates the lifecycle status of an existing material lot and optionally attaches quality or grade evidence references.';
    displayName: 'Update Material Lot Status';
    modifiedEntities: {
      MaterialLot: {
        created: true;
        modified: false;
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
