import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionIntake } from './CollectionIntake.js';
import type { ProcessingRun } from './ProcessingRun.js';
import type { CustodyHandover } from './CustodyHandover.js';
import type { RecoveredResource } from './RecoveredResource.js';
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

export namespace MaterialLot {
  export type PropertyKeys =
    | 'contaminationCode'
    | 'contaminationEvidenceRef'
    | 'contaminationStatus'
    | 'evidenceKind'
    | 'evidenceRef'
    | 'inputRunId'
    | 'lotId'
    | 'materialCode'
    | 'observedAt'
    | 'observedQuantity'
    | 'observedUnit'
    | 'outputRunId'
    | 'parentIntakeId'
    | 'parentLotIds'
    | 'qualityEvidenceRef'
    | 'qualityGrade'
    | 'qualityStatus'
    | 'quantityObservation'
    | 'status';

  export interface Links {
    readonly inputLots: $SingleLinkAccessor<ProcessingRun>;
    readonly materialLot: CustodyHandover.ObjectSet;
    readonly materialLots: $SingleLinkAccessor<CollectionIntake>;
    readonly outputLot: RecoveredResource.ObjectSet;
    readonly outputLots: $SingleLinkAccessor<ProcessingRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContaminationCode'
     */
    readonly contaminationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContaminationEvidenceRef'
     */
    readonly contaminationEvidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContaminationStatus'
     */
    readonly contaminationStatus: $PropType['string'] | undefined;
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
     *   display name: 'InputRunId'
     */
    readonly inputRunId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaterialCode'
     */
    readonly materialCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedQuantity'
     */
    readonly observedQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedUnit'
     */
    readonly observedUnit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputRunId'
     */
    readonly outputRunId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentIntakeId'
     */
    readonly parentIntakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentLotIds'
     */
    readonly parentLotIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityEvidenceRef'
     */
    readonly qualityEvidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityGrade'
     */
    readonly qualityGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityStatus'
     */
    readonly qualityStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityObservation'
     */
    readonly quantityObservation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaterialLot, MaterialLot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialLot.Props = keyof MaterialLot.Props,
  > = $Osdk.Instance<MaterialLot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialLot.Props = keyof MaterialLot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialLot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialLot';
  primaryKeyApiName: 'lotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialLot.ObjectSet;
    props: MaterialLot.Props;
    linksType: MaterialLot.Links;
    strictProps: MaterialLot.StrictProps;
    requiredProps: 'lotId';
    apiName: 'MaterialLot';
    description: 'A traceable material lot with an evidenced observed quantity and unit, material code, optional evidenced quality or contamination, parent intake and optional parent-lot lineage. Missing observations remain explicit UNKNOWN and must not be replaced with zero.';
    displayName: 'Material Lot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      inputLots: $ObjectMetadata.Link<ProcessingRun, false>;
      materialLot: $ObjectMetadata.Link<CustodyHandover, true>;
      materialLots: $ObjectMetadata.Link<CollectionIntake, false>;
      outputLot: $ObjectMetadata.Link<RecoveredResource, true>;
      outputLots: $ObjectMetadata.Link<ProcessingRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContaminationCode'
       */
      contaminationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContaminationEvidenceRef'
       */
      contaminationEvidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContaminationStatus'
       */
      contaminationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InputRunId'
       */
      inputRunId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialCode'
       */
      materialCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedQuantity'
       */
      observedQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedUnit'
       */
      observedUnit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputRunId'
       */
      outputRunId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentIntakeId'
       */
      parentIntakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentLotIds'
       */
      parentLotIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityEvidenceRef'
       */
      qualityEvidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityGrade'
       */
      qualityGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityStatus'
       */
      qualityStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityObservation'
       */
      quantityObservation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaterialLot';
    status: 'ACTIVE';
    titleProperty: 'lotId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialLot = {
  type: 'object',
  apiName: 'MaterialLot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialLot',
  },
} satisfies MaterialLot & { internalDoNotUseMetadata: { rid: string } } as MaterialLot;
