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
    fromPartyRef: {
      displayName: 'FromPartyRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handedOverAt: {
      displayName: 'HandedOverAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    handoverId: {
      displayName: 'HandoverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotId: {
      displayName: 'LotId';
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
    toPartyRef: {
      displayName: 'ToPartyRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an evidence-linked operational handover between organization references for one or more lots. This action does not assert legal title transfer or regulatory compliance.
   */
  export interface Params {
    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly fromPartyRef: ActionParam.PrimitiveType<'string'>;

    readonly handedOverAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly handoverId: ActionParam.PrimitiveType<'string'>;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly toPartyRef: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an evidence-linked operational handover between organization references for one or more lots. This action does not assert legal title transfer or regulatory compliance.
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
 * Record an evidence-linked operational handover between organization references for one or more lots. This action does not assert legal title transfer or regulatory compliance.
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} fromPartyRef
 * @param {ActionParam.PrimitiveType<"timestamp">} handedOverAt
 * @param {ActionParam.PrimitiveType<"string">} handoverId
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} toPartyRef
 */
export interface recordCustodyHandover extends ActionDefinition<recordCustodyHandover.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCustodyHandover';
    description: 'Record an evidence-linked operational handover between organization references for one or more lots. This action does not assert legal title transfer or regulatory compliance.';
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
