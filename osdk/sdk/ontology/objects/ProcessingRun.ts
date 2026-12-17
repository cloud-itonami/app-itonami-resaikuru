import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialLot } from './MaterialLot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcessingRun {
  export type PropertyKeys =
    | 'completedAt'
    | 'evidenceKind'
    | 'evidenceRef'
    | 'facilityRef'
    | 'outcome'
    | 'processNoteCode'
    | 'processType'
    | 'runId'
    | 'startedAt'
    | 'status'
    | 'updatedAt';

  export interface Links {
    readonly processingRun: MaterialLot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceKind'
     */
    readonly evidenceKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceRef'
     */
    readonly evidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityRef'
     */
    readonly facilityRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessNoteCode'
     */
    readonly processNoteCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessType'
     */
    readonly processType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcessingRun, ProcessingRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessingRun.Props = keyof ProcessingRun.Props,
  > = $Osdk.Instance<ProcessingRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessingRun.Props = keyof ProcessingRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcessingRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcessingRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcessingRun.ObjectSet;
    props: ProcessingRun.Props;
    linksType: ProcessingRun.Links;
    strictProps: ProcessingRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'ProcessingRun';
    description: 'A facility operation over one or more material lots. Inputs and outputs are explicit links. Start/completion timestamps and outcome remain unknown until recorded and are never defaulted.';
    displayName: 'Processing Run';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      processingRun: $ObjectMetadata.Link<MaterialLot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceKind'
       */
      evidenceKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceRef'
       */
      evidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityRef'
       */
      facilityRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessNoteCode'
       */
      processNoteCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessType'
       */
      processType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.ProcessingRun';
    status: 'ACTIVE';
    titleProperty: 'runId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcessingRun = {
  type: 'object',
  apiName: 'ProcessingRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcessingRun',
  },
} satisfies ProcessingRun & { internalDoNotUseMetadata: { rid: string } } as ProcessingRun;
