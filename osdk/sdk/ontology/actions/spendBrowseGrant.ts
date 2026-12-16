import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace spendBrowseGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    grantScope: {
      displayName: 'GrantScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSpent: {
      displayName: 'IsSpent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    remainingQuota: {
      displayName: 'RemainingQuota';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Spends a browse grant against the fs/browse capability, enabling the host to hand over page values.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantScope: ActionParam.PrimitiveType<'string'>;

    readonly isSpent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly remainingQuota: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Spends a browse grant against the fs/browse capability, enabling the host to hand over page values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: spendBrowseGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<spendBrowseGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Spends a browse grant against the fs/browse capability, enabling the host to hand over page values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grantScope
 * @param {ActionParam.PrimitiveType<"boolean">} [isSpent]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} remainingQuota
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface spendBrowseGrant extends ActionDefinition<spendBrowseGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'spendBrowseGrant';
    description: 'Spends a browse grant against the fs/browse capability, enabling the host to hand over page values.';
    displayName: 'Spend Browse Grant';
    modifiedEntities: {
      BrowseGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: spendBrowseGrant.ParamsDefinition;
    rid: 'ri.action.spend-browse-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'spend-browse-grant';

    signatures: spendBrowseGrant.Signatures;
  };
  apiName: 'spendBrowseGrant';
  type: 'action';
  unsanitizedApiName: 'spend-browse-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const spendBrowseGrant: spendBrowseGrant = {
  apiName: 'spendBrowseGrant',
  type: 'action',
  unsanitizedApiName: 'spend-browse-grant',
  osdkMetadata: $osdkMetadata,
};
