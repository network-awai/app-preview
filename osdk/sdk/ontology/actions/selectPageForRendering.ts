import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace selectPageForRendering {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasImageHref: {
      displayName: 'HasImageHref';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isVisible: {
      displayName: 'IsVisible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    listingRenderTimestamp: {
      displayName: 'ListingRenderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    selectedPageIndex: {
      displayName: 'SelectedPageIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets the selected page index on a catalog listing, triggering page/render to draw the selected page above the listing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasImageHref: ActionParam.PrimitiveType<'boolean'>;

    readonly isVisible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly listingRenderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly selectedPageIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the selected page index on a catalog listing, triggering page/render to draw the selected page above the listing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: selectPageForRendering.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<selectPageForRendering.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the selected page index on a catalog listing, triggering page/render to draw the selected page above the listing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasImageHref
 * @param {ActionParam.PrimitiveType<"boolean">} [isVisible]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [listingRenderTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} selectedPageIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface selectPageForRendering extends ActionDefinition<selectPageForRendering.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'selectPageForRendering';
    description: 'Sets the selected page index on a catalog listing, triggering page/render to draw the selected page above the listing.';
    displayName: 'Select Page for Rendering';
    modifiedEntities: {
      CatalogListing: {
        created: true;
        modified: false;
      };
    };
    parameters: selectPageForRendering.ParamsDefinition;
    rid: 'ri.action.select-page-for-rendering';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'select-page-for-rendering';

    signatures: selectPageForRendering.Signatures;
  };
  apiName: 'selectPageForRendering';
  type: 'action';
  unsanitizedApiName: 'select-page-for-rendering';
  osdkMetadata: typeof $osdkMetadata;
}

export const selectPageForRendering: selectPageForRendering = {
  apiName: 'selectPageForRendering',
  type: 'action',
  unsanitizedApiName: 'select-page-for-rendering',
  osdkMetadata: $osdkMetadata,
};
