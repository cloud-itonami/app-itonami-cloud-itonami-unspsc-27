import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAssetUnsafe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionScore: {
      displayName: 'ConditionScore';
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
    designation: {
      displayName: 'Designation';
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
    isRentalEligible: {
      displayName: 'IsRentalEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    unspscCode: {
      displayName: 'UnspscCode';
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
  };

  /**
   * Marks a tool asset as not rental-eligible due to safety concerns.
   */
  export interface Params {
    readonly conditionScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRentalEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly unspscCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a tool asset as not rental-eligible due to safety concerns.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAssetUnsafe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAssetUnsafe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a tool asset as not rental-eligible due to safety concerns.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} conditionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} designation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRentalEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"string">} unspscCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAssetUnsafe extends ActionDefinition<flagAssetUnsafe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAssetUnsafe';
    description: 'Marks a tool asset as not rental-eligible due to safety concerns.';
    displayName: 'Flag Asset Unsafe';
    modifiedEntities: {
      ToolAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAssetUnsafe.ParamsDefinition;
    rid: 'ri.action.flag-asset-unsafe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-asset-unsafe';

    signatures: flagAssetUnsafe.Signatures;
  };
  apiName: 'flagAssetUnsafe';
  type: 'action';
  unsanitizedApiName: 'flag-asset-unsafe';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAssetUnsafe: flagAssetUnsafe = {
  apiName: 'flagAssetUnsafe',
  type: 'action',
  unsanitizedApiName: 'flag-asset-unsafe',
  osdkMetadata: $osdkMetadata,
};
