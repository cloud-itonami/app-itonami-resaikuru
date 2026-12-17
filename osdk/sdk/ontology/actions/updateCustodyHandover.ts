import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { CustodyHandover } from '../objects/CustodyHandover.js';

export namespace updateCustodyHandover {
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
      nullable: true;
      type: 'string';
    };
    handedOverAt: {
      displayName: 'HandedOverAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<CustodyHandover>;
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Mark an operational handover record disputed, cancelled, or superseded with a new evidence reference.
   */
  export interface Params {
    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly fromPartyRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly handedOverAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<CustodyHandover>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly toPartyRef?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an operational handover record disputed, cancelled, or superseded with a new evidence reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCustodyHandover.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCustodyHandover.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an operational handover record disputed, cancelled, or superseded with a new evidence reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} [fromPartyRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} [handedOverAt]
 * @param {ActionParam.PrimitiveType<"string">} [lotId]
 * @param {ActionParam.ObjectType<CustodyHandover>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} [toPartyRef]
 */
export interface updateCustodyHandover extends ActionDefinition<updateCustodyHandover.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCustodyHandover';
    description: 'Mark an operational handover record disputed, cancelled, or superseded with a new evidence reference.';
    displayName: 'Update Custody Handover';
    modifiedEntities: {
      CustodyHandover: {
        created: false;
        modified: true;
      };
    };
    parameters: updateCustodyHandover.ParamsDefinition;
    rid: 'ri.action.update-custody-handover';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-custody-handover';

    signatures: updateCustodyHandover.Signatures;
  };
  apiName: 'updateCustodyHandover';
  type: 'action';
  unsanitizedApiName: 'update-custody-handover';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCustodyHandover: updateCustodyHandover = {
  apiName: 'updateCustodyHandover',
  type: 'action',
  unsanitizedApiName: 'update-custody-handover',
  osdkMetadata: $osdkMetadata,
};
