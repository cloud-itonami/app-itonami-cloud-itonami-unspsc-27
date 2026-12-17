import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objToolAsset = defineObject({
  apiName: "ToolAsset",
  displayName: "Tool Asset",
  pluralDisplayName: "Tool Assets",
  description: "A physical tool or piece of machinery within the fleet that can be rented or maintained.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unspscCode: str(),
    designation: str(),
    conditionScore: dbl(),
    isRentalEligible: bool(),
    lastInspectionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRentalAgreement = defineObject({
  apiName: "RentalAgreement",
  displayName: "Rental Agreement",
  pluralDisplayName: "Rental Agreements",
  description: "A contractual agreement to rent a tool asset to an operator for a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rentalStart: ts(),
    rentalEnd: ts(),
    dailyRate: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "An auditable record of maintenance work performed on a tool asset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    performedAt: ts(),
    technicianId: str(),
    findingsSummary: str(),
    partsReplaced: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernor = defineObject({
  apiName: "SafetyGovernor",
  displayName: "Safety Governor",
  pluralDisplayName: "Safety Governors",
  description: "The governor actor that gates rental approvals and maintenance authorizations against safety policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyVersion: str(),
    isEnforcing: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticRobot = defineObject({
  apiName: "DiagnosticRobot",
  displayName: "Diagnostic Robot",
  pluralDisplayName: "Diagnostic Robots",
  description: "An autonomous robot that performs condition inspection on tool assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    inspectionCapacity: int(),
    isOperational: bool(),
    lastCalibratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetOperator = defineObject({
  apiName: "FleetOperator",
  displayName: "Fleet Operator",
  pluralDisplayName: "Fleet Operators",
  description: "The contractor-tool-library operator entity that manages the fleet and rental agreements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    totalAssetsManaged: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkToolAssetHasMaintenance = defineLink({
  apiName: "toolAssetHasMaintenance",
  one: {
    object: objToolAsset,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "toolAsset",
      displayName: "toolAsset",
      pluralDisplayName: "toolAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToolAssetRentedUnder = defineLink({
  apiName: "toolAssetRentedUnder",
  one: {
    object: objToolAsset,
    metadata: {
      apiName: "rentalAgreements",
      displayName: "rentalAgreements",
      pluralDisplayName: "rentalAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAgreement,
    metadata: {
      apiName: "toolAsset",
      displayName: "toolAsset",
      pluralDisplayName: "toolAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticRobotInspects = defineLink({
  apiName: "diagnosticRobotInspects",
  one: {
    object: objDiagnosticRobot,
    metadata: {
      apiName: "inspectedAssets",
      displayName: "inspectedAssets",
      pluralDisplayName: "inspectedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objToolAsset,
    metadata: {
      apiName: "diagnosticRobot",
      displayName: "diagnosticRobot",
      pluralDisplayName: "diagnosticRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyGovernorGates = defineLink({
  apiName: "safetyGovernorGates",
  one: {
    object: objSafetyGovernor,
    metadata: {
      apiName: "gatedAgreements",
      displayName: "gatedAgreements",
      pluralDisplayName: "gatedAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAgreement,
    metadata: {
      apiName: "safetyGovernor",
      displayName: "safetyGovernor",
      pluralDisplayName: "safetyGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetOperatorManages = defineLink({
  apiName: "fleetOperatorManages",
  one: {
    object: objFleetOperator,
    metadata: {
      apiName: "managedAssets",
      displayName: "managedAssets",
      pluralDisplayName: "managedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objToolAsset,
    metadata: {
      apiName: "fleetOperator",
      displayName: "fleetOperator",
      pluralDisplayName: "fleetOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveRentalAgreement = defineCreateObjectAction({
  objectType: objRentalAgreement,
  apiName: "approve-rental-agreement",
  displayName: "Approve Rental Agreement",
  description: "Approves a pending rental agreement after safety governor validation passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rentalStart: reqTs(),
    rentalEnd: reqTs(),
    dailyRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRobotInspection = defineCreateObjectAction({
  objectType: objMaintenanceRecord,
  apiName: "log-robot-inspection",
  displayName: "Log Robot Inspection",
  description: "Records a diagnostic robot inspection result against a tool asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    performedAt: reqTs(),
    technicianId: reqStr(),
    findingsSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagAssetUnsafe = defineCreateObjectAction({
  objectType: objToolAsset,
  apiName: "flag-asset-unsafe",
  displayName: "Flag Asset Unsafe",
  description: "Marks a tool asset as not rental-eligible due to safety concerns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unspscCode: reqStr(),
    designation: reqStr(),
    conditionScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objSafetyGovernor,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Advances the safety governor to a new policy version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyVersion: reqStr(),
    isEnforcing: reqBool(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionRobot = defineCreateObjectAction({
  objectType: objDiagnosticRobot,
  apiName: "decommission-robot",
  displayName: "Decommission Robot",
  description: "Marks a diagnostic robot as non-operational and removes it from active inspection duty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    inspectionCapacity: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
