import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCollectionIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    declaredMaterialCode: {
      displayName: 'DeclaredMaterialCode';
      multiplicity: false;
      nullable: false;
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    offeredDescriptionCode: {
      displayName: 'OfferedDescriptionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceCategory: {
      displayName: 'SourceCategory';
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
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Record an offered consignment and its receipt evidence. Declared quantity and unit describe the offer, not accepted material.
   */
  export interface Params {
    readonly declaredMaterialCode: ActionParam.PrimitiveType<'string'>;

    readonly declaredQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly declaredUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly offeredDescriptionCode: ActionParam.PrimitiveType<'string'>;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceCategory: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an offered consignment and its receipt evidence. Declared quantity and unit describe the offer, not accepted material.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCollectionIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCollectionIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an offered consignment and its receipt evidence. Declared quantity and unit describe the offer, not accepted material.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} declaredMaterialCode
 * @param {ActionParam.PrimitiveType<"double">} [declaredQuantity]
 * @param {ActionParam.PrimitiveType<"string">} [declaredUnit]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"string">} offeredDescriptionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceCategory
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface recordCollectionIntake extends ActionDefinition<recordCollectionIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCollectionIntake';
    description: 'Record an offered consignment and its receipt evidence. Declared quantity and unit describe the offer, not accepted material.';
    displayName: 'Record Collection Intake';
    modifiedEntities: {
      CollectionIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCollectionIntake.ParamsDefinition;
    rid: 'ri.action.record-collection-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-collection-intake';

    signatures: recordCollectionIntake.Signatures;
  };
  apiName: 'recordCollectionIntake';
  type: 'action';
  unsanitizedApiName: 'record-collection-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCollectionIntake: recordCollectionIntake = {
  apiName: 'recordCollectionIntake',
  type: 'action',
  unsanitizedApiName: 'record-collection-intake',
  osdkMetadata: $osdkMetadata,
};
