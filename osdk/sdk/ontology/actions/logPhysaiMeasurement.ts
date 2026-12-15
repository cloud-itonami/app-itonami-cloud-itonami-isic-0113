import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPhysaiMeasurement {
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementCode: {
      displayName: 'MeasurementCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    necessityImpactScore: {
      displayName: 'NecessityImpactScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sensorType: {
      displayName: 'SensorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Record a physical-AI sensor measurement including necessity-impact scoring for a field plot.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementCode: ActionParam.PrimitiveType<'string'>;

    readonly necessityImpactScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sensorType: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a physical-AI sensor measurement including necessity-impact scoring for a field plot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPhysaiMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPhysaiMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a physical-AI sensor measurement including necessity-impact scoring for a field plot.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} measurementCode
 * @param {ActionParam.PrimitiveType<"double">} [necessityImpactScore]
 * @param {ActionParam.PrimitiveType<"string">} sensorType
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPhysaiMeasurement extends ActionDefinition<logPhysaiMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPhysaiMeasurement';
    description: 'Record a physical-AI sensor measurement including necessity-impact scoring for a field plot.';
    displayName: 'Log Physai Measurement';
    modifiedEntities: {
      PhysaiMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: logPhysaiMeasurement.ParamsDefinition;
    rid: 'ri.action.log-physai-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-physai-measurement';

    signatures: logPhysaiMeasurement.Signatures;
  };
  apiName: 'logPhysaiMeasurement';
  type: 'action';
  unsanitizedApiName: 'log-physai-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPhysaiMeasurement: logPhysaiMeasurement = {
  apiName: 'logPhysaiMeasurement',
  type: 'action',
  unsanitizedApiName: 'log-physai-measurement',
  osdkMetadata: $osdkMetadata,
};
