import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagFoodSafetyHold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualQuantityKg: {
      displayName: 'ActualQuantityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formulationRecipeId: {
      displayName: 'FormulationRecipeId';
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
    plannedQuantityKg: {
      displayName: 'PlannedQuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Place a food safety hold on a production batch, preventing shipment until inspection and compliance are verified.
   */
  export interface Params {
    readonly actualQuantityKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formulationRecipeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedQuantityKg: ActionParam.PrimitiveType<'double'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly shipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Place a food safety hold on a production batch, preventing shipment until inspection and compliance are verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFoodSafetyHold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFoodSafetyHold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Place a food safety hold on a production batch, preventing shipment until inspection and compliance are verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualQuantityKg]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formulationRecipeId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} plannedQuantityKg
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"string">} [shipmentId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagFoodSafetyHold extends ActionDefinition<flagFoodSafetyHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFoodSafetyHold';
    description: 'Place a food safety hold on a production batch, preventing shipment until inspection and compliance are verified.';
    displayName: 'Flag Food Safety Hold';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: flagFoodSafetyHold.ParamsDefinition;
    rid: 'ri.action.flag-food-safety-hold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-food-safety-hold';

    signatures: flagFoodSafetyHold.Signatures;
  };
  apiName: 'flagFoodSafetyHold';
  type: 'action';
  unsanitizedApiName: 'flag-food-safety-hold';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFoodSafetyHold: flagFoodSafetyHold = {
  apiName: 'flagFoodSafetyHold',
  type: 'action',
  unsanitizedApiName: 'flag-food-safety-hold',
  osdkMetadata: $osdkMetadata,
};
