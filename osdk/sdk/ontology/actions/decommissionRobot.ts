import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decommissionRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    inspectionCapacity: {
      displayName: 'InspectionCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotModel: {
      displayName: 'RobotModel';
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
   * Marks a diagnostic robot as non-operational and removes it from active inspection duty.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCalibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a diagnostic robot as non-operational and removes it from active inspection duty.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decommissionRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decommissionRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a diagnostic robot as non-operational and removes it from active inspection duty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} inspectionCapacity
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionRobot extends ActionDefinition<decommissionRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionRobot';
    description: 'Marks a diagnostic robot as non-operational and removes it from active inspection duty.';
    displayName: 'Decommission Robot';
    modifiedEntities: {
      DiagnosticRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: decommissionRobot.ParamsDefinition;
    rid: 'ri.action.decommission-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decommission-robot';

    signatures: decommissionRobot.Signatures;
  };
  apiName: 'decommissionRobot';
  type: 'action';
  unsanitizedApiName: 'decommission-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const decommissionRobot: decommissionRobot = {
  apiName: 'decommissionRobot',
  type: 'action',
  unsanitizedApiName: 'decommission-robot',
  osdkMetadata: $osdkMetadata,
};
