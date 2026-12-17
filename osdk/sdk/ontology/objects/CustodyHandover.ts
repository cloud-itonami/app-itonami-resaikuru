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

export namespace CustodyHandover {
  export type PropertyKeys =
    'evidenceKind' | 'evidenceRef' | 'fromPartyRef' | 'handedOverAt' | 'handoverId' | 'lotId' | 'status' | 'toPartyRef';

  export interface Links {
    readonly handovers: $SingleLinkAccessor<MaterialLot>;
  }

  export interface Props {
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
     *   display name: 'FromPartyRef'
     */
    readonly fromPartyRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandedOverAt'
     */
    readonly handedOverAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandoverId'
     */
    readonly handoverId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToPartyRef'
     */
    readonly toPartyRef: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CustodyHandover, CustodyHandover.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyHandover.Props = keyof CustodyHandover.Props,
  > = $Osdk.Instance<CustodyHandover, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustodyHandover.Props = keyof CustodyHandover.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustodyHandover extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustodyHandover';
  primaryKeyApiName: 'handoverId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustodyHandover.ObjectSet;
    props: CustodyHandover.Props;
    linksType: CustodyHandover.Links;
    strictProps: CustodyHandover.StrictProps;
    requiredProps: 'handoverId';
    apiName: 'CustodyHandover';
    description: 'An evidence-linked operational custody handover from one organization reference to another for one or more lots. It records a handover event and does not decide legal title, ownership, permits, compliance, payment or physical safety.';
    displayName: 'Custody Handover';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      handovers: $ObjectMetadata.Link<MaterialLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handoverId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FromPartyRef'
       */
      fromPartyRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandedOverAt'
       */
      handedOverAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoverId'
       */
      handoverId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToPartyRef'
       */
      toPartyRef: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CustodyHandover';
    status: 'ACTIVE';
    titleProperty: 'handoverId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustodyHandover = {
  type: 'object',
  apiName: 'CustodyHandover',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handoverId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustodyHandover',
  },
} satisfies CustodyHandover & { internalDoNotUseMetadata: { rid: string } } as CustodyHandover;
