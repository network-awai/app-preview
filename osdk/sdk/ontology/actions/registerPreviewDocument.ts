import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPreviewDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryDate: {
      displayName: 'CatalogEntryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    hasFrontMatter: {
      displayName: 'HasFrontMatter';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalPageCount: {
      displayName: 'TotalPageCount';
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
   * Registers a new document in the mokuroku catalog with ISIC classification and page count metadata.
   */
  export interface Params {
    readonly catalogEntryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasFrontMatter?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly totalPageCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new document in the mokuroku catalog with ISIC classification and page count metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPreviewDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPreviewDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new document in the mokuroku catalog with ISIC classification and page count metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogEntryDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasFrontMatter]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"integer">} totalPageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPreviewDocument extends ActionDefinition<registerPreviewDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPreviewDocument';
    description: 'Registers a new document in the mokuroku catalog with ISIC classification and page count metadata.';
    displayName: 'Register Preview Document';
    modifiedEntities: {
      PreviewDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPreviewDocument.ParamsDefinition;
    rid: 'ri.action.register-preview-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-preview-document';

    signatures: registerPreviewDocument.Signatures;
  };
  apiName: 'registerPreviewDocument';
  type: 'action';
  unsanitizedApiName: 'register-preview-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPreviewDocument: registerPreviewDocument = {
  apiName: 'registerPreviewDocument',
  type: 'action',
  unsanitizedApiName: 'register-preview-document',
  osdkMetadata: $osdkMetadata,
};
