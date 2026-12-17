import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCustodyHandover {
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
    evidenceRef: {
      displayName: 'EvidenceRef';
      multiplicity: false;
      nullable: true;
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
    handoverCode: {
      displayName: 'HandoverCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoverStatus: {
      displayName: 'HandoverStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    transferTimestamp: {
      displayName: 'TransferTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transferWeightKg: {
      displayName: 'TransferWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Creates a new custody handover event with evidence reference and transfer details.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoverCode: ActionParam.PrimitiveType<'string'>;

    readonly handoverStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly transferWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new custody handover event with evidence reference and transfer details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCustodyHandover.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCustodyHandover.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new custody handover event with evidence reference and transfer details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceRef]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoverCode
 * @param {ActionParam.PrimitiveType<"string">} handoverStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} transferTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [transferWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCustodyHandover extends ActionDefinition<recordCustodyHandover.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCustodyHandover';
    description: 'Creates a new custody handover event with evidence reference and transfer details.';
    displayName: 'Record Custody Handover';
    modifiedEntities: {
      CustodyHandover: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCustodyHandover.ParamsDefinition;
    rid: 'ri.action.record-custody-handover';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-custody-handover';

    signatures: recordCustodyHandover.Signatures;
  };
  apiName: 'recordCustodyHandover';
  type: 'action';
  unsanitizedApiName: 'record-custody-handover';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCustodyHandover: recordCustodyHandover = {
  apiName: 'recordCustodyHandover',
  type: 'action',
  unsanitizedApiName: 'record-custody-handover',
  osdkMetadata: $osdkMetadata,
};
