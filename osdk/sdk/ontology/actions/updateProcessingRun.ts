import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ProcessingRun } from '../objects/ProcessingRun.js';

export namespace updateProcessingRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    facilityRef: {
      displayName: 'FacilityRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ProcessingRun>;
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processNoteCode: {
      displayName: 'ProcessNoteCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processType: {
      displayName: 'ProcessType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Record lifecycle progress, completion evidence, and outcome for a processing run.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly facilityRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<ProcessingRun>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly processNoteCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly processType?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record lifecycle progress, completion evidence, and outcome for a processing run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateProcessingRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateProcessingRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record lifecycle progress, completion evidence, and outcome for a processing run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} [facilityRef]
 * @param {ActionParam.ObjectType<ProcessingRun>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} [processNoteCode]
 * @param {ActionParam.PrimitiveType<"string">} [processType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateProcessingRun extends ActionDefinition<updateProcessingRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateProcessingRun';
    description: 'Record lifecycle progress, completion evidence, and outcome for a processing run.';
    displayName: 'Update Processing Run';
    modifiedEntities: {
      ProcessingRun: {
        created: false;
        modified: true;
      };
    };
    parameters: updateProcessingRun.ParamsDefinition;
    rid: 'ri.action.update-processing-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-processing-run';

    signatures: updateProcessingRun.Signatures;
  };
  apiName: 'updateProcessingRun';
  type: 'action';
  unsanitizedApiName: 'update-processing-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateProcessingRun: updateProcessingRun = {
  apiName: 'updateProcessingRun',
  type: 'action',
  unsanitizedApiName: 'update-processing-run',
  osdkMetadata: $osdkMetadata,
};
