import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSizeArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provenanceEdnPath: {
      displayName: 'ProvenanceEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationEdnPath: {
      displayName: 'PublicationEdnPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceEdnPath: {
      displayName: 'SourceEdnPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    wasmPath: {
      displayName: 'WasmPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a WASM size computation artifact as published, recording its provenance and publication EDN paths.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly provenanceEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly publicationEdnPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a WASM size computation artifact as published, recording its provenance and publication EDN paths.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSizeArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSizeArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a WASM size computation artifact as published, recording its provenance and publication EDN paths.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [pageId]
 * @param {ActionParam.PrimitiveType<"string">} provenanceEdnPath
 * @param {ActionParam.PrimitiveType<"string">} [publicationEdnPath]
 * @param {ActionParam.PrimitiveType<"string">} sourceEdnPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmPath
 */
export interface publishSizeArtifact extends ActionDefinition<publishSizeArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSizeArtifact';
    description: 'Marks a WASM size computation artifact as published, recording its provenance and publication EDN paths.';
    displayName: 'Publish Size Artifact';
    modifiedEntities: {
      SizeComputationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSizeArtifact.ParamsDefinition;
    rid: 'ri.action.publish-size-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-size-artifact';

    signatures: publishSizeArtifact.Signatures;
  };
  apiName: 'publishSizeArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-size-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSizeArtifact: publishSizeArtifact = {
  apiName: 'publishSizeArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-size-artifact',
  osdkMetadata: $osdkMetadata,
};
