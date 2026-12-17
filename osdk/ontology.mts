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

export const objFieldPlot = defineObject({
  apiName: "FieldPlot",
  displayName: "Field Plot",
  pluralDisplayName: "Field Plots",
  description: "A registered parcel of farmland used for growing vegetables, melons, roots, or tubers under ISIC 0113.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plotCode: str(),
    areaHectares: dbl(),
    soilType: str(),
    irrigationAvailable: bool(),
    lastSurveyedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropCycle = defineObject({
  apiName: "CropCycle",
  displayName: "Crop Cycle",
  pluralDisplayName: "Crop Cycles",
  description: "A single growing cycle for a vegetable or root crop on a field plot, from planting through harvest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleCode: str(),
    cropVariety: str(),
    plantingDate: ts(),
    expectedHarvestDate: ts(),
    actualHarvestDate: ts(),
    yieldKilograms: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or completed field operation (tilling, weeding, harvesting, etc.) governed by the Field Operations Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    operationType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    costEstimateYen: dbl(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for seeds, fertilizer, tools, or other inputs needed for crop cycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procurementCode: str(),
    itemDescription: str(),
    quantity: int(),
    unitCostYen: dbl(),
    supplierName: str(),
    orderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a governed decision or action, backed by the vegops.store ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    actionType: str(),
    actorIdentity: str(),
    decisionRationale: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysaiMeasurement = defineObject({
  apiName: "PhysaiMeasurement",
  displayName: "Physai Measurement",
  pluralDisplayName: "Physai Measurements",
  description: "A physical-AI measurement record from the necessity-impact or evidence pipeline for crop health and soil conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementCode: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    necessityImpactScore: dbl(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlotHasCropCycles = defineLink({
  apiName: "plotHasCropCycles",
  one: {
    object: objFieldPlot,
    metadata: {
      apiName: "cropCycles",
      displayName: "cropCycles",
      pluralDisplayName: "cropCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropCycle,
    metadata: {
      apiName: "fieldPlot",
      displayName: "fieldPlot",
      pluralDisplayName: "fieldPlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropCycleHasOperations = defineLink({
  apiName: "cropCycleHasOperations",
  one: {
    object: objCropCycle,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "cropCycle",
      displayName: "cropCycle",
      pluralDisplayName: "cropCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationRequiresProcurement = defineLink({
  apiName: "fieldOperationRequiresProcurement",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "requiredProcurements",
      displayName: "requiredProcurements",
      pluralDisplayName: "requiredProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "supportingOperation",
      displayName: "supportingOperation",
      pluralDisplayName: "supportingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationRecordedInLedger = defineLink({
  apiName: "fieldOperationRecordedInLedger",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldPlotMonitoredByPhysai = defineLink({
  apiName: "fieldPlotMonitoredByPhysai",
  one: {
    object: objFieldPlot,
    metadata: {
      apiName: "physaiMeasurements",
      displayName: "physaiMeasurements",
      pluralDisplayName: "physaiMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysaiMeasurement,
    metadata: {
      apiName: "monitoredPlot",
      displayName: "monitoredPlot",
      pluralDisplayName: "monitoredPlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFieldPlot = defineCreateObjectAction({
  objectType: objFieldPlot,
  apiName: "register-field-plot",
  displayName: "Register Field Plot",
  description: "Register a new field plot with area, soil type, and irrigation status for vegetable/root-crop cultivation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plotCode: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCropCycle = defineCreateObjectAction({
  objectType: objCropCycle,
  apiName: "initiate-crop-cycle",
  displayName: "Initiate Crop Cycle",
  description: "Start a new crop cycle on a field plot, specifying crop variety and planting date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleCode: reqStr(),
    cropVariety: reqStr(),
    plantingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Schedule a field operation (tilling, weeding, harvesting) and submit it to the Field Operations Governor for approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEscalatedOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "approve-escalated-operation",
  displayName: "Approve Escalated Operation",
  description: "Human operator approves a field operation that was escalated by the governor during the request-approval phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "record-supply-procurement",
  displayName: "Record Supply Procurement",
  description: "Log a procurement order for seeds, fertilizer, or tools needed for an upcoming crop cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procurementCode: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPhysaiMeasurement = defineCreateObjectAction({
  objectType: objPhysaiMeasurement,
  apiName: "log-physai-measurement",
  displayName: "Log Physai Measurement",
  description: "Record a physical-AI sensor measurement including necessity-impact scoring for a field plot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementCode: reqStr(),
    sensorType: reqStr(),
    measuredValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
