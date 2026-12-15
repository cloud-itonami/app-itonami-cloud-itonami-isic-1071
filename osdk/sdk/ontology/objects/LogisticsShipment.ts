import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LogisticsShipment {
  export type PropertyKeys =
    | 'carrierId'
    | 'createdAt'
    | 'deliveredAt'
    | 'destinationFacility'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'shipmentId'
    | 'shippedAt'
    | 'temperatureControlled'
    | 'totalWeightKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shipments: ProductionBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarrierId'
     */
    readonly carrierId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationFacility'
     */
    readonly destinationFacility: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentId'
     */
    readonly shipmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShippedAt'
     */
    readonly shippedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureControlled'
     */
    readonly temperatureControlled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightKg'
     */
    readonly totalWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LogisticsShipment, LogisticsShipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsShipment.Props = keyof LogisticsShipment.Props,
  > = $Osdk.Instance<LogisticsShipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsShipment.Props = keyof LogisticsShipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LogisticsShipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LogisticsShipment';
  primaryKeyApiName: 'shipmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LogisticsShipment.ObjectSet;
    props: LogisticsShipment.Props;
    linksType: LogisticsShipment.Links;
    strictProps: LogisticsShipment.StrictProps;
    requiredProps: 'shipmentId';
    apiName: 'LogisticsShipment';
    description: 'A finished-product logistics shipment containing one or more production batches ready for distribution.';
    displayName: 'Logistics Shipment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      shipments: $ObjectMetadata.Link<ProductionBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shipmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarrierId'
       */
      carrierId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationFacility'
       */
      destinationFacility: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentId'
       */
      shipmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShippedAt'
       */
      shippedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureControlled'
       */
      temperatureControlled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightKg'
       */
      totalWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LogisticsShipment';
    status: 'ACTIVE';
    titleProperty: 'shipmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const LogisticsShipment = {
  type: 'object',
  apiName: 'LogisticsShipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shipmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LogisticsShipment',
  },
} satisfies LogisticsShipment & { internalDoNotUseMetadata: { rid: string } } as LogisticsShipment;
