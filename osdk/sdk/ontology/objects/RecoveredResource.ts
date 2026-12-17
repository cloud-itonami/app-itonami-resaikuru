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

export namespace RecoveredResource {
  export type PropertyKeys =
    | 'destinationReadiness'
    | 'destinationReadinessEvidenceRef'
    | 'evidencedQuantity'
    | 'evidencedUnit'
    | 'evidenceKind'
    | 'evidenceRef'
    | 'grade'
    | 'gradeEvidenceRef'
    | 'gradeStatus'
    | 'observedAt'
    | 'outputLotId'
    | 'outputMaterialCode'
    | 'quantityObservation'
    | 'resourceId'
    | 'status';

  export interface Links {
    readonly recoveredResources: $SingleLinkAccessor<MaterialLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'DestinationReadiness'
     */
    readonly destinationReadiness: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationReadinessEvidenceRef'
     */
    readonly destinationReadinessEvidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidencedQuantity'
     */
    readonly evidencedQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidencedUnit'
     */
    readonly evidencedUnit: $PropType['string'] | undefined;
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
     *   display name: 'Grade'
     */
    readonly grade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradeEvidenceRef'
     */
    readonly gradeEvidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradeStatus'
     */
    readonly gradeStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputLotId'
     */
    readonly outputLotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputMaterialCode'
     */
    readonly outputMaterialCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityObservation'
     */
    readonly quantityObservation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceId'
     */
    readonly resourceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecoveredResource, RecoveredResource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveredResource.Props = keyof RecoveredResource.Props,
  > = $Osdk.Instance<RecoveredResource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveredResource.Props = keyof RecoveredResource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecoveredResource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecoveredResource';
  primaryKeyApiName: 'resourceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecoveredResource.ObjectSet;
    props: RecoveredResource.Props;
    linksType: RecoveredResource.Links;
    strictProps: RecoveredResource.StrictProps;
    requiredProps: 'resourceId';
    apiName: 'RecoveredResource';
    description: 'A recovered material output from a processing run. Quantity, grade and destination readiness are recorded only when evidenced. Grade is an attribute of a recovered resource and never an inferred quality claim.';
    displayName: 'Recovered Resource';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      recoveredResources: $ObjectMetadata.Link<MaterialLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'resourceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'DestinationReadiness'
       */
      destinationReadiness: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationReadinessEvidenceRef'
       */
      destinationReadinessEvidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidencedQuantity'
       */
      evidencedQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidencedUnit'
       */
      evidencedUnit: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Grade'
       */
      grade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradeEvidenceRef'
       */
      gradeEvidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradeStatus'
       */
      gradeStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputLotId'
       */
      outputLotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputMaterialCode'
       */
      outputMaterialCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityObservation'
       */
      quantityObservation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceId'
       */
      resourceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecoveredResource';
    status: 'ACTIVE';
    titleProperty: 'resourceId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecoveredResource = {
  type: 'object',
  apiName: 'RecoveredResource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'resourceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecoveredResource',
  },
} satisfies RecoveredResource & { internalDoNotUseMetadata: { rid: string } } as RecoveredResource;
