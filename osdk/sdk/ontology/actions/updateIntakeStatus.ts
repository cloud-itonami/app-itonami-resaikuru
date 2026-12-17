import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { CollectionIntake } from '../objects/CollectionIntake.js';

export namespace updateIntakeStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    declaredMaterialCode: {
      displayName: 'DeclaredMaterialCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    declaredQuantity: {
      displayName: 'DeclaredQuantity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    declaredUnit: {
      displayName: 'DeclaredUnit';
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<CollectionIntake>;
    };
    offeredDescriptionCode: {
      displayName: 'OfferedDescriptionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceCategory: {
      displayName: 'SourceCategory';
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
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Advance or close an intake lifecycle using a constrained status value.
   */
  export interface Params {
    readonly declaredMaterialCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly declaredQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly declaredUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<CollectionIntake>;

    readonly offeredDescriptionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance or close an intake lifecycle using a constrained status value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateIntakeStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateIntakeStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance or close an intake lifecycle using a constrained status value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [declaredMaterialCode]
 * @param {ActionParam.PrimitiveType<"double">} [declaredQuantity]
 * @param {ActionParam.PrimitiveType<"string">} [declaredUnit]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.ObjectType<CollectionIntake>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [offeredDescriptionCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceCategory]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateIntakeStatus extends ActionDefinition<updateIntakeStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateIntakeStatus';
    description: 'Advance or close an intake lifecycle using a constrained status value.';
    displayName: 'Update Intake Status';
    modifiedEntities: {
      CollectionIntake: {
        created: false;
        modified: true;
      };
    };
    parameters: updateIntakeStatus.ParamsDefinition;
    rid: 'ri.action.update-intake-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-intake-status';

    signatures: updateIntakeStatus.Signatures;
  };
  apiName: 'updateIntakeStatus';
  type: 'action';
  unsanitizedApiName: 'update-intake-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateIntakeStatus: updateIntakeStatus = {
  apiName: 'updateIntakeStatus',
  type: 'action',
  unsanitizedApiName: 'update-intake-status',
  osdkMetadata: $osdkMetadata,
};
