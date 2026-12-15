import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PreviewPage } from './PreviewPage.js';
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

export namespace RenderedPageValue {
  export type PropertyKeys =
    | 'appliedRotation'
    | 'computedSize'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantSpentTimestamp'
    | 'hasPlacedMarks'
    | 'pageId'
    | 'pageValueId'
    | 'sourcePageIndex'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourcePage: $SingleLinkAccessor<PreviewPage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppliedRotation'
     */
    readonly appliedRotation: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedSize'
     */
    readonly computedSize: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantSpentTimestamp'
     */
    readonly grantSpentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasPlacedMarks'
     */
    readonly hasPlacedMarks: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageValueId'
     */
    readonly pageValueId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourcePageIndex'
     */
    readonly sourcePageIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RenderedPageValue, RenderedPageValue.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderedPageValue.Props = keyof RenderedPageValue.Props,
  > = $Osdk.Instance<RenderedPageValue, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RenderedPageValue.Props = keyof RenderedPageValue.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RenderedPageValue extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RenderedPageValue';
  primaryKeyApiName: 'pageValueId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RenderedPageValue.ObjectSet;
    props: RenderedPageValue.Props;
    linksType: RenderedPageValue.Links;
    strictProps: RenderedPageValue.StrictProps;
    requiredProps: 'pageValueId';
    apiName: 'RenderedPageValue';
    description: 'A page value handed over by the host after spending the fs/browse grant, containing size, rotation, and placed marks for rendering.';
    displayName: 'Rendered Page Value';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourcePage: $ObjectMetadata.Link<PreviewPage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pageValueId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppliedRotation'
       */
      appliedRotation: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedSize'
       */
      computedSize: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantSpentTimestamp'
       */
      grantSpentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasPlacedMarks'
       */
      hasPlacedMarks: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageValueId'
       */
      pageValueId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePageIndex'
       */
      sourcePageIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RenderedPageValue';
    status: 'ACTIVE';
    titleProperty: 'pageValueId';
    type: 'object';
    visibility: undefined;
  };
}

export const RenderedPageValue = {
  type: 'object',
  apiName: 'RenderedPageValue',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pageValueId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RenderedPageValue',
  },
} satisfies RenderedPageValue & { internalDoNotUseMetadata: { rid: string } } as RenderedPageValue;
