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

export namespace CollectionIntake {
  export type PropertyKeys =
    | 'declaredMaterialCode'
    | 'declaredQuantity'
    | 'declaredUnit'
    | 'evidenceKind'
    | 'evidenceRef'
    | 'intakeId'
    | 'offeredDescriptionCode'
    | 'receivedAt'
    | 'sourceCategory'
    | 'status'
    | 'updatedAt';

  export interface Links {
    readonly collectionIntake: MaterialLot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'DeclaredMaterialCode'
     */
    readonly declaredMaterialCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredQuantity'
     */
    readonly declaredQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredUnit'
     */
    readonly declaredUnit: $PropType['string'] | undefined;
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
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OfferedDescriptionCode'
     */
    readonly offeredDescriptionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceivedAt'
     */
    readonly receivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCategory'
     */
    readonly sourceCategory: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CollectionIntake, CollectionIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionIntake.Props = keyof CollectionIntake.Props,
  > = $Osdk.Instance<CollectionIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionIntake.Props = keyof CollectionIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionIntake';
  primaryKeyApiName: 'intakeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionIntake.ObjectSet;
    props: CollectionIntake.Props;
    linksType: CollectionIntake.Links;
    strictProps: CollectionIntake.StrictProps;
    requiredProps: 'intakeId';
    apiName: 'CollectionIntake';
    description: 'An offered recycling consignment. Declared material and quantity describe the offer; received evidence and lifecycle status are recorded separately. An intake may yield no accepted lots.';
    displayName: 'Collection Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      collectionIntake: $ObjectMetadata.Link<MaterialLot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'intakeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'DeclaredMaterialCode'
       */
      declaredMaterialCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredQuantity'
       */
      declaredQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredUnit'
       */
      declaredUnit: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferedDescriptionCode'
       */
      offeredDescriptionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceivedAt'
       */
      receivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCategory'
       */
      sourceCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CollectionIntake';
    status: 'ACTIVE';
    titleProperty: 'intakeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionIntake = {
  type: 'object',
  apiName: 'CollectionIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'intakeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionIntake',
  },
} satisfies CollectionIntake & { internalDoNotUseMetadata: { rid: string } } as CollectionIntake;
