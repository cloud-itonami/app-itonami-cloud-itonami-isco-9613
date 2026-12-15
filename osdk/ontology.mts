import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9613 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSweepingRoute = defineObject({
  apiName: "SweepingRoute",
  displayName: "Sweeping Route",
  pluralDisplayName: "Sweeping Routes",
  description: "A scheduled street or site cleaning route managed by the scheduling actor.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    coverageArea: str(),
    estimatedDurationMinutes: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    decisionId: str(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual sweeper or related labourer assigned to cleaning routes.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    isAvailable: bool(),
    joinedAt: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningEquipment = defineObject({
  apiName: "CleaningEquipment",
  displayName: "Cleaning Equipment",
  pluralDisplayName: "Cleaning Equipments",
  description: "Sweeping or site-cleaning equipment tracked for logistics coordination.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    operationalStatus: str(),
    maintenanceDueAt: ts(),
    fuelLevelPercent: dbl(),
    isDeployed: bool(),
    routeId: str(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governor-gated decision record produced by the StreetCleaningGovernor actor.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    requiresApproval: bool(),
    decidedAt: ts(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics coordination record for consumables and materials needed by cleaning routes.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    isFulfilled: bool(),
    orderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteAssignedToCrew = defineLink({
  apiName: "routeAssignedToCrew",
  one: {
    object: objSweepingRoute,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRouteUsesEquipment = defineLink({
  apiName: "routeUsesEquipment",
  one: {
    object: objSweepingRoute,
    metadata: {
      apiName: "equipment",
      displayName: "equipment",
      pluralDisplayName: "equipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningEquipment,
    metadata: {
      apiName: "usedByRoutes",
      displayName: "usedByRoutes",
      pluralDisplayName: "usedByRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkGovernanceDecisionForRoute = defineLink({
  apiName: "governanceDecisionForRoute",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedRoutes",
      displayName: "governedRoutes",
      pluralDisplayName: "governedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSweepingRoute,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkSupplyOrderForRoute = defineLink({
  apiName: "supplyOrderForRoute",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "suppliedRoutes",
      displayName: "suppliedRoutes",
      pluralDisplayName: "suppliedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSweepingRoute,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkCrewMemberUsesEquipment = defineLink({
  apiName: "crewMemberUsesEquipment",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "equipment",
      displayName: "equipment",
      pluralDisplayName: "equipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningEquipment,
    metadata: {
      apiName: "usedByCrewMembers",
      displayName: "usedByCrewMembers",
      pluralDisplayName: "usedByCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const actionAssignCrewToRoute = defineCreateObjectAction({
  objectType: objSweepingRoute,
  apiName: "assign-crew-to-route",
  displayName: "Assign Crew to Route",
  description: "Assigns a crew member to a sweeping route after governor approval.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    coverageArea: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Human-in-the-loop approval of a pending governance decision.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployCleaningEquipment = defineCreateObjectAction({
  objectType: objCleaningEquipment,
  apiName: "deploy-cleaning-equipment",
  displayName: "Deploy Cleaning Equipment",
  description: "Marks equipment as deployed for an active route.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    operationalStatus: reqStr(),
    maintenanceDueAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Marks a supply order as fulfilled and updates logistics records.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "escalate-governance-decision",
  displayName: "Escalate Governance Decision",
  description: "Escalates a governance decision to human review when hard constraints are violated.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
