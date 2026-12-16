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
    artifactDigest: {
      displayName: 'ArtifactDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computationMode: {
      displayName: 'ComputationMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedSizeBytes: {
      displayName: 'ComputedSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Publishes a computed size artifact, binding its validation digest to VALIDATE_AND_EXECUTE mode.
   */
  export interface Params {
    readonly artifactDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computationMode: ActionParam.PrimitiveType<'string'>;

    readonly computedSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a computed size artifact, binding its validation digest to VALIDATE_AND_EXECUTE mode.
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
 * Publishes a computed size artifact, binding its validation digest to VALIDATE_AND_EXECUTE mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} computationMode
 * @param {ActionParam.PrimitiveType<"integer">} computedSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSizeArtifact extends ActionDefinition<publishSizeArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSizeArtifact';
    description: 'Publishes a computed size artifact, binding its validation digest to VALIDATE_AND_EXECUTE mode.';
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
