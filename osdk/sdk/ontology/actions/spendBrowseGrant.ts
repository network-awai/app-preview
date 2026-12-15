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
    appliedRotation: {
      displayName: 'AppliedRotation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    computedSize: {
      displayName: 'ComputedSize';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    grantSpentTimestamp: {
      displayName: 'GrantSpentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    hasPlacedMarks: {
      displayName: 'HasPlacedMarks';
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
    pageValueId: {
      displayName: 'PageValueId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePageIndex: {
      displayName: 'SourcePageIndex';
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
   * Records that the host has spent the fs/browse grant to produce a rendered page value for a given page index.
   */
  export interface Params {
    readonly appliedRotation: ActionParam.PrimitiveType<'integer'>;

    readonly computedSize: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantSpentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly hasPlacedMarks?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pageValueId: ActionParam.PrimitiveType<'string'>;

    readonly sourcePageIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that the host has spent the fs/browse grant to produce a rendered page value for a given page index.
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
 * Records that the host has spent the fs/browse grant to produce a rendered page value for a given page index.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} appliedRotation
 * @param {ActionParam.PrimitiveType<"double">} computedSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantSpentTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [hasPlacedMarks]
 * @param {ActionParam.PrimitiveType<"string">} [pageId]
 * @param {ActionParam.PrimitiveType<"string">} pageValueId
 * @param {ActionParam.PrimitiveType<"integer">} sourcePageIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface spendBrowseGrant extends ActionDefinition<spendBrowseGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'spendBrowseGrant';
    description: 'Records that the host has spent the fs/browse grant to produce a rendered page value for a given page index.';
    displayName: 'Spend Browse Grant';
    modifiedEntities: {
      RenderedPageValue: {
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
