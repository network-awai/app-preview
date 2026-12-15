import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PreviewDocument } from './PreviewDocument.js';
import type { SizeComputationArtifact } from './SizeComputationArtifact.js';
import type { RenderedPageValue } from './RenderedPageValue.js';
import type { CatalogListing } from './CatalogListing.js';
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

export namespace PreviewPage {
  export type PropertyKeys =
    | 'createdAt'
    | 'documentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'listingId'
    | 'mediaHeightPoints'
    | 'mediaWidthPoints'
    | 'pageId'
    | 'pageIndex'
    | 'printedLabel'
    | 'renderedWidthPixels'
    | 'rotationDegrees'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentDocument: $SingleLinkAccessor<PreviewDocument>;
    readonly referencingListing: $SingleLinkAccessor<CatalogListing>;
    readonly renderedValues: RenderedPageValue.ObjectSet;
    readonly sizeArtifacts: SizeComputationArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'] | undefined;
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
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MediaHeightPoints'
     */
    readonly mediaHeightPoints: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MediaWidthPoints'
     */
    readonly mediaWidthPoints: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageIndex'
     */
    readonly pageIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrintedLabel'
     */
    readonly printedLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenderedWidthPixels'
     */
    readonly renderedWidthPixels: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RotationDegrees'
     */
    readonly rotationDegrees: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PreviewPage, PreviewPage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PreviewPage.Props = keyof PreviewPage.Props,
  > = $Osdk.Instance<PreviewPage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PreviewPage.Props = keyof PreviewPage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PreviewPage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PreviewPage';
  primaryKeyApiName: 'pageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PreviewPage.ObjectSet;
    props: PreviewPage.Props;
    linksType: PreviewPage.Links;
    strictProps: PreviewPage.StrictProps;
    requiredProps: 'pageId';
    apiName: 'PreviewPage';
    description: 'A single page within a preview document, identified by zero-based index rather than printed label, carrying rotation and media size metadata.';
    displayName: 'Preview Page';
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
      parentDocument: $ObjectMetadata.Link<PreviewDocument, false>;
      referencingListing: $ObjectMetadata.Link<CatalogListing, false>;
      renderedValues: $ObjectMetadata.Link<RenderedPageValue, true>;
      sizeArtifacts: $ObjectMetadata.Link<SizeComputationArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MediaHeightPoints'
       */
      mediaHeightPoints: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MediaWidthPoints'
       */
      mediaWidthPoints: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageIndex'
       */
      pageIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrintedLabel'
       */
      printedLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenderedWidthPixels'
       */
      renderedWidthPixels: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RotationDegrees'
       */
      rotationDegrees: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PreviewPage';
    status: 'ACTIVE';
    titleProperty: 'pageId';
    type: 'object';
    visibility: undefined;
  };
}

export const PreviewPage = {
  type: 'object',
  apiName: 'PreviewPage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PreviewPage',
  },
} satisfies PreviewPage & { internalDoNotUseMetadata: { rid: string } } as PreviewPage;
