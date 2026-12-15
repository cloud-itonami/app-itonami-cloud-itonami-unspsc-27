import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaintenanceRecord } from './MaintenanceRecord.js';
import type { RentalAgreement } from './RentalAgreement.js';
import type { DiagnosticRobot } from './DiagnosticRobot.js';
import type { FleetOperator } from './FleetOperator.js';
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

export namespace ToolAsset {
  export type PropertyKeys =
    | 'conditionScore'
    | 'createdAt'
    | 'designation'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRentalEligible'
    | 'lastInspectionAt'
    | 'unspscCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly diagnosticRobot: $SingleLinkAccessor<DiagnosticRobot>;
    readonly fleetOperator: $SingleLinkAccessor<FleetOperator>;
    readonly maintenanceRecords: MaintenanceRecord.ObjectSet;
    readonly rentalAgreements: RentalAgreement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConditionScore'
     */
    readonly conditionScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Designation'
     */
    readonly designation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsRentalEligible'
     */
    readonly isRentalEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionAt'
     */
    readonly lastInspectionAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnspscCode'
     */
    readonly unspscCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ToolAsset, ToolAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ToolAsset.Props = keyof ToolAsset.Props,
  > = $Osdk.Instance<ToolAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ToolAsset.Props = keyof ToolAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ToolAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ToolAsset';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ToolAsset.ObjectSet;
    props: ToolAsset.Props;
    linksType: ToolAsset.Links;
    strictProps: ToolAsset.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ToolAsset';
    description: 'A physical tool or piece of machinery within the fleet that can be rented or maintained.';
    displayName: 'Tool Asset';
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
      diagnosticRobot: $ObjectMetadata.Link<DiagnosticRobot, false>;
      fleetOperator: $ObjectMetadata.Link<FleetOperator, false>;
      maintenanceRecords: $ObjectMetadata.Link<MaintenanceRecord, true>;
      rentalAgreements: $ObjectMetadata.Link<RentalAgreement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConditionScore'
       */
      conditionScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Designation'
       */
      designation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsRentalEligible'
       */
      isRentalEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionAt'
       */
      lastInspectionAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnspscCode'
       */
      unspscCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ToolAsset';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ToolAsset = {
  type: 'object',
  apiName: 'ToolAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ToolAsset',
  },
} satisfies ToolAsset & { internalDoNotUseMetadata: { rid: string } } as ToolAsset;
