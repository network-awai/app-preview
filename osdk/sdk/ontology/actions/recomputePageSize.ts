import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputePageSize {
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
      nullable: true;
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
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mediaHeightPoints: {
      displayName: 'MediaHeightPoints';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    mediaWidthPoints: {
      displayName: 'MediaWidthPoints';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageIndex: {
      displayName: 'PageIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    printedLabel: {
      displayName: 'PrintedLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderedWidthPixels: {
      displayName: 'RenderedWidthPixels';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rotationDegrees: {
      displayName: 'RotationDegrees';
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
   * Triggers recomputation of rendered dimensions for a page using the associated size computation artifact, applying rotation before size.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly mediaHeightPoints?: ActionParam.PrimitiveType<'double'> | null;

    readonly mediaWidthPoints?: ActionParam.PrimitiveType<'double'> | null;

    readonly pageId: ActionParam.PrimitiveType<'string'>;

    readonly pageIndex: ActionParam.PrimitiveType<'integer'>;

    readonly printedLabel: ActionParam.PrimitiveType<'string'>;

    readonly renderedWidthPixels?: ActionParam.PrimitiveType<'double'> | null;

    readonly rotationDegrees: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers recomputation of rendered dimensions for a page using the associated size computation artifact, applying rotation before size.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputePageSize.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputePageSize.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers recomputation of rendered dimensions for a page using the associated size computation artifact, applying rotation before size.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"double">} [mediaHeightPoints]
 * @param {ActionParam.PrimitiveType<"double">} [mediaWidthPoints]
 * @param {ActionParam.PrimitiveType<"string">} pageId
 * @param {ActionParam.PrimitiveType<"integer">} pageIndex
 * @param {ActionParam.PrimitiveType<"string">} printedLabel
 * @param {ActionParam.PrimitiveType<"double">} [renderedWidthPixels]
 * @param {ActionParam.PrimitiveType<"integer">} rotationDegrees
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputePageSize extends ActionDefinition<recomputePageSize.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputePageSize';
    description: 'Triggers recomputation of rendered dimensions for a page using the associated size computation artifact, applying rotation before size.';
    displayName: 'Recompute Page Size';
    modifiedEntities: {
      PreviewPage: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputePageSize.ParamsDefinition;
    rid: 'ri.action.recompute-page-size';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-page-size';

    signatures: recomputePageSize.Signatures;
  };
  apiName: 'recomputePageSize';
  type: 'action';
  unsanitizedApiName: 'recompute-page-size';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputePageSize: recomputePageSize = {
  apiName: 'recomputePageSize',
  type: 'action',
  unsanitizedApiName: 'recompute-page-size',
  osdkMetadata: $osdkMetadata,
};
