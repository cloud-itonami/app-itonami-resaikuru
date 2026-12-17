import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProcessingRun {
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
      nullable: false;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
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
   * Record a processing run with facility reference, declared process type, lifecycle status, and optional timestamps. Missing completion remains unknown.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceKind: ActionParam.PrimitiveType<'string'>;

    readonly evidenceRef: ActionParam.PrimitiveType<'string'>;

    readonly facilityRef: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly processNoteCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly processType: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a processing run with facility reference, declared process type, lifecycle status, and optional timestamps. Missing completion remains unknown.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProcessingRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProcessingRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a processing run with facility reference, declared process type, lifecycle status, and optional timestamps. Missing completion remains unknown.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"string">} evidenceKind
 * @param {ActionParam.PrimitiveType<"string">} evidenceRef
 * @param {ActionParam.PrimitiveType<"string">} facilityRef
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} [processNoteCode]
 * @param {ActionParam.PrimitiveType<"string">} processType
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface recordProcessingRun extends ActionDefinition<recordProcessingRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProcessingRun';
    description: 'Record a processing run with facility reference, declared process type, lifecycle status, and optional timestamps. Missing completion remains unknown.';
    displayName: 'Record Processing Run';
    modifiedEntities: {
      ProcessingRun: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProcessingRun.ParamsDefinition;
    rid: 'ri.action.record-processing-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-processing-run';

    signatures: recordProcessingRun.Signatures;
  };
  apiName: 'recordProcessingRun';
  type: 'action';
  unsanitizedApiName: 'record-processing-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProcessingRun: recordProcessingRun = {
  apiName: 'recordProcessingRun',
  type: 'action',
  unsanitizedApiName: 'record-processing-run',
  osdkMetadata: $osdkMetadata,
};
