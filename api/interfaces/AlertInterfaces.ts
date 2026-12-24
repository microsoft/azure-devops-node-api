/*
 * ---------------------------------------------------------
 * Copyright(C) Microsoft Corporation. All rights reserved.
 * ---------------------------------------------------------
 *
 * ---------------------------------------------------------
 * Generated file, DO NOT EDIT
 * ---------------------------------------------------------
 */

"use strict";

import VSSInterfaces = require("../interfaces/common/VSSInterfaces");


export interface Alert {
    /**
     * Additional information message to display for this alert. For ASAN tools, contains crash details formatted in code blocks. For AI code scanning tools, contains markdown content from result.message.markdown.
     */
    additionalInformationMessage?: string;
    /**
     * Additional properties of this alert.
     */
    additionalProperties?: { [key: string] : any; };
    /**
     * Identifier for the alert. It is unique within Azure DevOps organization.
     */
    alertId?: number;
    /**
     * Type of the alert. E.g. secret, code, etc.
     */
    alertType?: AlertType;
    /**
     * Confidence level of the alert.
     */
    confidence?: Confidence;
    /**
     * Contains information for the dismissal of the alert if the alert has been dismissed.
     */
    dismissal?: Dismissal;
    /**
     * Rank (0-1) of EpssScore relative to all scored advisories. Null when no EPSS metadata is available for the advisory.
     */
    epssPercentile?: number;
    /**
     * EPSS probability (0-1) that the advisory behind this dependency alert will be exploited in the next 30 days. Null when no EPSS metadata is available for the advisory.
     */
    epssScore?: number;
    /**
     * This value is computed and returned by the service. This value represents the first time the service has seen this issue reported in an analysis instance.
     */
    firstSeenDate?: Date;
    /**
     * This value is computed and returned by the service. If the issue is fixed, this value represents the time the service has seen this issue fixed in an analysis instance.
     */
    fixedDate?: Date;
    /**
     * Reference to a git object, e.g. branch ref.
     */
    gitRef?: string;
    /**
     * Value indicates whether the alert comes from a SARIF uploaded by a trusted source.
     */
    hasTrustedSourceOrigin?: boolean;
    /**
     * This value is computed and returned by the service. This value represents the first time the vulnerability was introduced.
     */
    introducedDate?: Date;
    /**
     * Value indicates whether Copilot Autofix can currently be run on the alert. True when Copilot Autofix is available for the organization and enabled on the repository, the alert is of an eligible type. Null when the value has not been computed for this code path.
     */
    isAutoFixable?: boolean;
    /**
     * Value indicates whether the alert was generated for a development dependency. True indicates development dependency, false indicates runtime dependency, and null indicates unknown or not applicable.
     */
    isDevDependency?: boolean;
    /**
     * This value is computed and returned by the service. This value represents the last time the service has seen this issue reported in an analysis instance.
     */
    lastSeenDate?: Date;
    /**
     * Logical locations for the alert. This value is computed and returned by the service. It is a value based on the results from all analysis configurations. An example of a logical location is a component.
     */
    logicalLocations?: LogicalLocation[];
    /**
     * This value is computed and returned by the service. It is a value based on the results from all analysis configurations. An example of a physical location is a file location.
     */
    physicalLocations?: PhysicalLocation[];
    /**
     * Identifier of the project where the alert was detected.
     */
    projectId?: string;
    /**
     * Relations between alerts and other artifacts.
     */
    relations?: RelationMetadata[];
    /**
     * Identifier of the repository where the alert was detected.
     */
    repositoryId?: string;
    /**
     * Repository URL where the alert was detected.
     */
    repositoryUrl?: string;
    /**
     * Severity of the alert.
     */
    severity?: Severity;
    /**
     * This value is computed and returned by the service. It is a value based on the results from all analysis configurations.
     */
    state?: State;
    /**
     * Title will only be rendered as text and does not support markdown formatting. There is a maximum character limit of 512.
     */
    title?: string;
    /**
     * Tools that have detected this issue.
     */
    tools?: Tool[];
    /**
     * A truncated/obfuscated version of the secret pertaining to the alert (if applicable).
     */
    truncatedSecret?: string;
    /**
     * ValidationFingerprints for the secret liveness check. Only returned on demand in Get API with Expand parameter set to be ValidationFingerprint (not returned in List API)
     */
    validationFingerprints?: ValidationFingerprint[];
    /**
     * Validity details of an alert. Currently, this is only applicable to secret alerts. In case of secret alerts, the validity status and time is computed by looking at the liveness results for validation fingerprints associated to an alert.
     */
    validityDetails?: AlertValidityInfo;
}

/**
 * Summary of the state of the alert for a given analysis configuration.
 */
export interface AlertAnalysisInstance {
    /**
     * Analysis configuration.
     */
    analysisConfiguration?: AnalysisConfiguration;
    /**
     * Analysis instance where the issue was first detected for a given analysis configuration.
     */
    firstSeen?: AnalysisInstance;
    /**
     * Analysis instance where the issue was fixed for a given analysis configuration.
     */
    fixedIn?: AnalysisInstance;
    /**
     * Analysis instance where the issue was last detected for a given analysis configuration.
     */
    lastSeen?: AnalysisInstance;
    /**
     * The most recent instatnce of the analysis.
     */
    recentAnalysisInstance?: AnalysisInstance;
    /**
     * Result state for a given analysis configuration.
     */
    state?: State;
}

/**
 * Request model for getting alerts by IDs with optional alert type filter.
 */
export interface AlertBatchRequest {
    /**
     * List of alert IDs to retrieve.
     */
    alertIds?: number[];
    /**
     * Alert type of the alert IDs.
     */
    alertType?: AlertType;
}

/**
 * Request model for batch-updating alert states.
 */
export interface AlertBatchStateUpdateRequest {
    /**
     * The list of individual alert state changes to apply. Max 100 items per request.
     */
    alertStateUpdateList?: AlertStateUpdateForAlert[];
    /**
     * The alert type of the alerts being updated. Defaults to AICode if not specified.
     */
    alertType?: AlertType;
}

/**
 * Persisted exploitability assessment for an alert.
 */
export interface AlertExploitability {
    /**
     * Identity that created the assessment.
     */
    createdBy?: string;
    /**
     * Resolved creator identity when available.
     */
    createdByIdentity?: VSSInterfaces.IdentityRef;
    /**
     * Server-controlled UTC creation time.
     */
    createdDate?: Date;
    /**
     * Evidence supporting the assessment.
     */
    evidence?: AlertExploitabilityEvidence[];
    /**
     * Server-generated exploitability assessment identifier.
     */
    exploitabilityId?: number;
    /**
     * Canonical branch ref on which the alert was assessed.
     */
    gitRef?: string;
    /**
     * Assessed exploitability level. Well-known values include <c>unknown</c>, <c>notExploitable</c>, <c>low</c>, <c>medium</c>, and <c>high</c>. Callers must allow unknown values.
     */
    level?: string;
    /**
     * Assessor-owned properties preserved without interpretation.
     */
    properties?: any;
    /**
     * Provider that produced the assessment. Omitted for assessments created without a provider.
     */
    provider?: AlertExploitabilityProvider;
    /**
     * SARIF submission provenance for SARIF-created assessments.
     */
    sarifSubmissionId?: number;
}

/**
 * Request to append an exploitability assessment to an alert.
 */
export interface AlertExploitabilityCreateRequest {
    /**
     * Evidence supporting the assessment.
     */
    evidence?: AlertExploitabilityEvidenceRequest[];
    /**
     * Canonical branch ref on which the alert was assessed.
     */
    gitRef?: string;
    /**
     * Assessed exploitability level.
     */
    level?: AlertExploitabilityLevel;
    /**
     * Assessor-owned properties preserved without interpretation.
     */
    properties?: any;
    /**
     * Provider that produced the assessment. Requests without a provider are accepted as unattributed until provider identity is required.
     */
    provider?: AlertExploitabilityProvider;
}

/**
 * Persisted evidence supporting an exploitability assessment.
 */
export interface AlertExploitabilityEvidence {
    /**
     * Server-generated evidence identifier.
     */
    evidenceId?: number;
    /**
     * Display title for the evidence link.
     */
    title?: string;
    /**
     * Absolute HTTPS evidence URL.
     */
    url?: string;
}

/**
 * Evidence supplied when creating an exploitability assessment.
 */
export interface AlertExploitabilityEvidenceRequest {
    /**
     * Display title for the evidence link.
     */
    title?: string;
    /**
     * Absolute HTTPS evidence URL.
     */
    url?: string;
}

/**
 * Exploitability level assigned to an alert assessment.
 */
export enum AlertExploitabilityLevel {
    Unknown = 0,
    NotExploitable = 1,
    Low = 2,
    Medium = 3,
    High = 4,
}

/**
 * Identifies the provider that produced an exploitability assessment.
 */
export interface AlertExploitabilityProvider {
    /**
     * Stable provider name. Required, 1 to 64 characters, and not whitespace only.
     */
    name?: string;
    /**
     * Optional provider-defined version used to produce the assessment. When specified, 1 to 64 characters and not whitespace only.
     */
    version?: string;
}

/**
 * Describes the last accepted snapshot of an external job.
 */
export interface AlertJob {
    /**
     * Gets or sets the alerts associated with the job.
     */
    alertIds?: number[];
    /**
     * Gets or sets the artifacts produced by the job.
     */
    artifacts?: AlertJobArtifact[];
    /**
     * Gets or sets the requested branch reference.
     */
    branchRef?: string;
    /**
     * Gets or sets the identity that created the job.
     */
    createdBy?: string;
    /**
     * Gets or sets the date the job was created.
     */
    createdDate?: Date;
    /**
     * Gets or sets the provider-assigned job identifier.
     */
    jobId?: string;
    /**
     * Gets or sets the provider-defined job state.
     */
    jobState?: string;
    /**
     * Gets or sets the job type.
     */
    jobType?: AlertJobType;
    /**
     * Gets or sets the identity that last updated the job.
     */
    lastUpdatedBy?: string;
    /**
     * Gets or sets the date the job was last updated.
     */
    lastUpdatedDate?: Date;
    /**
     * Gets or sets provider-specific properties.
     */
    properties?: any;
    /**
     * Gets or sets the external job provider.
     */
    provider?: string;
    /**
     * Gets or sets the storage revision used for optimistic concurrency.
     */
    revision?: number;
}

/**
 * Describes a canonical artifact produced by an external job.
 */
export interface AlertJobArtifact {
    /**
     * Gets or sets the artifact type.
     */
    type?: AlertJobArtifactType;
    /**
     * Gets or sets the externally addressable artifact URL.
     */
    url?: string;
}

/**
 * Identifies the supported artifact types produced by an alert job.
 */
export enum AlertJobArtifactType {
    /**
     * An artifact type not recognized by this client version.
     */
    Unknown = 0,
    /**
     * An Azure Repos pull request.
     */
    PullRequest = 1,
}

/**
 * Identifies the supported alert job workflows.
 */
export enum AlertJobType {
    /**
     * An alert job type not recognized by this client version.
     */
    Unknown = 0,
    /**
     * A WIM workflow that creates a pull request.
     */
    WIMAutoPR = 1,
    /**
     * An AI alert consolidation workflow.
     */
    AIAlertConsolidation = 2,
}

export enum AlertListExpandOption {
    /**
     * No Expands.
     */
    None = 0,
    /**
     * Return a minimal representation of an alert.
     */
    Minimal = 1,
    /**
     * Return only the count of active alerts grouped by alert type.
     */
    Count = 2,
}

/**
 * Alert metadata.
 */
export interface AlertMetadata {
    /**
     * The ID of the alert.
     */
    alertId?: number;
    /**
     * A list of metadata to be associated with the alert.
     */
    metadata?: Metadata[];
}

/**
 * Alert metadata.
 */
export interface AlertMetadataBatchRequest {
    /**
     * List of alert IDs.
     */
    alertIds?: number[];
    /**
     * The flag to control error policy in a bulk get work items request. Possible options are {Fail, Omit}.
     */
    errorPolicy?: AlertMetadataErrorPolicy;
}

/**
 * Used to represent an update in a relationship between an alert and an artifact.
 */
export interface AlertMetadataChange {
    /**
     * The ID of the alert.
     */
    alertId?: number;
    /**
     * The change that occurred to the metadata.
     */
    metadataChange?: MetadataChange;
}

/**
 * Enum to control error policy in a bulk get alert metadata items request.
 */
export enum AlertMetadataErrorPolicy {
    /**
     * Fail error policy: if an alert id is not found, the whole request fails.
     */
    Fail = 1,
    /**
     * Omit error policy: if an alert id is not found, it will be omitted from the results.
     */
    Omit = 2,
}

/**
 * Criteria for the POST alerts query endpoint. Only metadata type filtering is supported here; use GET alerts with SearchCriteria for other filters.
 */
export interface AlertMetadataQueryCriteria {
    /**
     * Filters alerts by linkage to specific metadata types (e.g. "pullRequest", "WorkItem"). A value of "true" requires the alert to be linked to that metadata type, "false" requires it not be linked. All entries must be satisfied for an alert to be returned.
     */
    metadataTypeFilters?: { [key: string] : boolean; };
}

export interface AlertStateUpdate {
    dismissedComment?: string;
    dismissedReason?: DismissalType;
    state?: State;
}

/**
 * Represents a state update for a single alert within a batch request.
 */
export interface AlertStateUpdateForAlert {
    /**
     * The ID of the alert to update.
     */
    alertId?: number;
    /**
     * Comment for dismissal (e.g., "Dismissed by AI scan validation").
     */
    dismissedComment?: string;
    /**
     * Reason for dismissal. Required when State == Dismissed.
     */
    dismissedReason?: DismissalType;
    /**
     * The state to transition the alert to. Only Active and Dismissed are supported.
     */
    state?: State;
}

/**
 * Provider-recommended disposition for an alert.
 */
export enum AlertTriageDisposition {
    /**
     * Triage is inconclusive, or a persisted disposition is not recognized.
     */
    Inconclusive = 0,
    Fix = 1,
    NoFix = 2,
    /**
     * Deprecated compatibility value for providers requiring more evidence. Normalized to Inconclusive.
     */
    NeedsEvidence = 4,
}

/**
 * Urgency assigned to a triage assessment or decision.
 */
export enum AlertTriageUrgency {
    /**
     * The upstream urgency is unknown or not recognized.
     */
    Unknown = 0,
    Immediate = 1,
    Accelerated = 2,
    Routine = 3,
    Deferred = 4,
    NotApplicable = 5,
}

export enum AlertType {
    /**
     * The code has an unspecified vulnerability type
     */
    Unknown = 0,
    /**
     * The code uses a dependency with a known vulnerability.
     */
    Dependency = 1,
    /**
     * The code contains a secret that has now been compromised and must be revoked.
     */
    Secret = 2,
    /**
     * The code contains a weakness determined by static analysis.
     */
    Code = 3,
    /**
     * The code uses a dependency with potential license incompliance.
     */
    License = 4,
    /**
     * The code contains a weakness determined by AI-powered analysis.
     */
    AICode = 5,
    /**
     * The code uses a dependency flagged as malware by the GitHub Advisory Database.
     */
    Malware = 6,
}

export enum AlertValidationRequestStatus {
    /**
     * Default, when the request status is not set/applicable.
     */
    None = 0,
    /**
     * First validation request for the alert's validation fingerprints, created when the sarif is submitted for processing.
     */
    Created = 1,
    /**
     * The secret validation jobs for the alert's validation fingerprints have been manually queued and at least one is still in progress.
     */
    InProgress = 2,
    /**
     * All the secret validation jobs for the alert's validation fingerprints have returned Completed or Failed.
     */
    Completed = 3,
    /**
     * This status is set only when there is an exception in the ValidationService.
     */
    Failed = 4,
}

/**
 * Validity data for an alert that will be part of Alerts APIs and UI.
 */
export interface AlertValidityInfo {
    isDynamicAnalysisSupported?: boolean;
    validityLastCheckedDate?: Date;
    validityStatus?: AlertValidityStatus;
}

export enum AlertValidityStatus {
    /**
     * When there are no validation fingerprints attached to the alert.
     */
    None = 0,
    /**
     * When the validations for validation fingerprints associated to the alert have not been conclusive.
     */
    Unknown = 1,
    /**
     * When at least one validation fingerprint associated to the alert is exploitable.
     */
    Active = 2,
    /**
     * When all validation fingerprints associated to the alert are not exploitable.
     */
    Inactive = 3,
}

/**
 * AnalysisConfiguration class models a build definition.
 */
export interface AnalysisConfiguration {
    /**
     * The type of alert this configuration is setup to detect.
     */
    alertType?: AlertType;
    /**
     * Details for the configuration. Populated values depend on the type of configuration.
     */
    analysisConfigurationDetails?: AnalysisConfigurationDetails;
    /**
     * Identifier for the analysis configuration.
     */
    analysisConfigurationId?: number;
    /**
     * Type of the configuration.
     */
    analysisConfigurationType?: AnalysisConfigurationType;
    /**
     * Name of the tool that ran on this configuration.
     */
    toolName?: string;
    /**
     * The latest version of the tool that ran on this configuration.
     */
    toolVersion?: string;
}

export interface AnalysisConfigurationDetails {
    /**
     * Properties of the pipeline.
     */
    additionalProperties?: { [key: string] : any; };
    /**
     * Reference to a git object, e.g. branch ref.
     */
    gitRef?: string;
    /**
     * Is this the default branch?
     */
    isDefaultBranch?: boolean;
    /**
     * Phase ID of the pipeline.
     */
    phaseId?: string;
    /**
     * Phase name.
     */
    phaseName?: string;
    /**
     * AzureDevOps pipeline id.
     */
    pipelineId?: number;
    /**
     * Name of the pipeline.
     */
    pipelineName?: string;
}

export enum AnalysisConfigurationType {
    /**
     * Default analysis configuration that is not attached to any other configuration data
     */
    Default = 0,
    /**
     * Ado Pipeline, contains branch, pipeline, phase, and ADOPipelineId
     */
    AdoPipeline = 1,
}

/**
 * AnalysisInstance class models a build.
 */
export interface AnalysisInstance {
    /**
     * CommitId is a commit id for that instance
     */
    commitId?: string;
    /**
     * Analysis configuration.
     */
    configuration?: AnalysisConfiguration;
    /**
     * Date when the analysis was created.
     */
    createdDate?: Date;
    /**
     * InstanceIdentifier is a key that uniquely establishes this instance
     */
    instanceIdentifier?: string;
    /**
     * Results that were reported by the analysis.
     */
    results?: AnalysisResult[];
    /**
     * Url is the permalink to the build.
     */
    url?: string;
}

export interface AnalysisResult {
    analysisResultId?: number;
    firstIntroducedInstanceId?: number;
    fixedInstanceId?: number;
    introducedInstanceId?: number;
    lastSeenInstanceId?: number;
    result?: Result;
    state?: State;
}

/**
 * Full persisted triage assessment from one provider for one alert and Git ref.
 */
export interface AssessmentDetail {
    /**
     * Service-generated identifier for this assessment. It is unique within the alert and Git ref.
     */
    alertAssessmentId?: number;
    /**
     * Provider assessment of whether the alert participates in an attack path.
     */
    attackPath?: string;
    /**
     * Provider classification of the alert.
     */
    classification?: string;
    /**
     * Commit the assessment was evaluated against. Absent when the provider did not supply one.
     */
    commitId?: string;
    /**
     * Identity of the user that published the submission. The persisted creator id is Id. Absent for submissions persisted before creator auditing.
     */
    createdBy?: VSSInterfaces.IdentityRef;
    /**
     * UTC timestamp at which the submission was persisted. Absent for submissions persisted before creator auditing.
     */
    createdDate?: Date;
    /**
     * Per-dimension values and their supporting metadata, such as exploitability or attacker position. Not persisted yet; empty until the data layer stores it.
     */
    dimensions?: AssessmentDimension[];
    /**
     * Provider-recommended disposition: <c>Fix</c>, <c>NoFix</c>, or <c>Inconclusive</c>.
     */
    disposition?: AlertTriageDisposition;
    /**
     * UTC timestamp at which the provider evaluated the alert.
     */
    evaluatedAt?: Date;
    /**
     * Evidence references and reason codes supporting the provider's decisions.
     */
    evidence?: AssessmentEvidence[];
    /**
     * Provider assessment of whether the alert is exploitable. Null when unknown. Not persisted yet; absent until the data layer stores it.
     */
    exploitable?: boolean;
    /**
     * Provider-defined reference to the assessment in an external system. Absent when the provider did not supply one.
     */
    externalReferenceId?: string;
    /**
     * Origin of the assessment.
     */
    kind?: AssessmentKind;
    /**
     * Provider-defined JSON descriptions of evidence that was unavailable.
     */
    missingEvidence?: any[];
    /**
     * Provider-defined identifier for the execution that produced the submission.
     */
    moduleRunId?: string;
    /**
     * Provider state indicating whether assessment processing is complete.
     */
    processingState?: string;
    /**
     * Provider-defined scalar properties of the assessment, such as a CVSS vector or CIA impact ratings. Not persisted yet; empty until the data layer stores it.
     */
    properties?: { [key: string] : string; };
    /**
     * Provider module and version that produced the assessment.
     */
    provider?: AssessmentProvider;
    /**
     * Provider-specific JSON that is preserved without interpretation.
     */
    providerExtensions?: any;
    /**
     * Alert and Git ref the assessment applies to.
     */
    scope?: AssessmentScope;
    /**
     * Provider severity assessment.
     */
    severity?: TriageSignalSeverity;
    /**
     * Server-generated identifier of the submission that delivered the assessment.
     */
    submissionId?: number;
    /**
     * Provider-assessed urgency of acting on the alert.
     */
    urgency?: AlertTriageUrgency;
}

/**
 * One named dimension of an assessment, such as exploitability or attacker position.
 */
export interface AssessmentDimension {
    /**
     * Dimension name.
     */
    name?: string;
    /**
     * Metadata entries describing how the value was determined.
     */
    properties?: AssessmentDimensionProperty[];
    /**
     * Provider-assessed value of the dimension.
     */
    value?: string;
}

/**
 * Metadata describing how an assessment dimension value was determined.
 */
export interface AssessmentDimensionProperty {
    /**
     * Provider confidence in the dimension value, when supplied.
     */
    confidence?: number;
    /**
     * Method used to gather the supporting evidence, when supplied.
     */
    evidenceMethod?: string;
    /**
     * Identifiers of the evidence supporting the dimension value.
     */
    evidenceRefs?: string[];
    /**
     * UTC timestamp at which the provider observed the value, when supplied.
     */
    observedUtc?: Date;
    /**
     * Severity value associated with the dimension, when the provider supplies one.
     */
    severityValue?: string;
    /**
     * State of the dimension value, such as Asserted.
     */
    state?: string;
}

/**
 * Evidence supporting one decision axis of an assessment.
 */
export interface AssessmentEvidence {
    /**
     * Decision dimension supported by the evidence, such as classification or severity.
     */
    axis?: string;
    /**
     * Provider evidence identifier that supports the decision.
     */
    evidenceId?: string;
    /**
     * Provider reason code explaining how the evidence supports the decision.
     */
    reasonCode?: string;
    /**
     * Human-readable title of the evidence. Not persisted yet.
     */
    title?: string;
    /**
     * Link to the evidence. Not persisted yet.
     */
    url?: string;
}

/**
 * Origin of a triage assessment.
 */
export enum AssessmentKind {
    /**
     * Assessment produced by an assessment provider.
     */
    AssessmentProvider = 0,
    /**
     * Assessment produced by the initial scanner run.
     */
    InitialScanner = 1,
}

/**
 * One page of the triage assessments stored for an alert, newest first. The continuation token for the next page is returned in the <c>x-ms-continuationtoken</c> response header.
 */
export interface AssessmentList {
    /**
     * Assessments in this page, newest first.
     */
    assessments?: AssessmentSummary[];
    /**
     * Alert the list is restricted to.
     */
    scope?: AssessmentScope;
}

/**
 * Provider module and version that produced a triage assessment.
 */
export interface AssessmentProvider {
    /**
     * Stable provider module name, such as SIFT, Argus, or LLM.
     */
    name?: string;
    /**
     * Provider-defined module version used to produce the assessment.
     */
    version?: string;
}

/**
 * Alert and Git ref that an assessment applies to.
 */
export interface AssessmentScope {
    /**
     * Alert evaluated by the provider.
     */
    alertId?: number;
    /**
     * Canonical branch ref on which the alert was evaluated.
     */
    gitRef?: string;
}

/**
 * Identifying summary of a stored triage assessment. Use AlertAssessmentId and GitRef to retrieve the full AssessmentDetail.
 */
export interface AssessmentSummary {
    /**
     * Service-generated identifier for this assessment. It is unique within the alert and Git ref.
     */
    alertAssessmentId?: number;
    /**
     * UTC timestamp at which the provider evaluated the alert.
     */
    evaluatedAt?: Date;
    /**
     * Canonical branch ref on which the alert was evaluated.
     */
    gitRef?: string;
    /**
     * Origin of the assessment.
     */
    kind?: AssessmentKind;
    /**
     * Provider module and version that produced the assessment.
     */
    provider?: AssessmentProvider;
}

/**
 * Payload sent by the autofix pipeline to report the outcome of a run.
 */
export interface AutofixCallbackRequest {
    /**
     * Optional diagnostic detail captured by the pipeline when the run fails — the tail of the pipeline run log (where the failing step's output is), bounded by the pipeline to fit the trace message size limit. Null or empty for successful runs or when no output was captured.
     */
    errorDetails?: string;
    /**
     * Orchestration plan id (System.PlanId) of the pipeline run reporting this callback.
     */
    pipelinePlanId?: string;
    pullRequestId?: number;
    requestId?: number;
    /**
     * Terminal status reported by the pipeline.
     */
    status?: AutofixCallbackStatus;
    /**
     * Total nanoAIU consumed by the autofix binary.
     */
    tokenUsage?: number;
}

export enum AutofixCallbackStatus {
    /**
     * The pipeline completed successfully and a pull request was created.
     */
    Done = 0,
    /**
     * The pipeline or post-processing failed.
     */
    Failed = 1,
    /**
     * The pipeline completed successfully but the autofix binary produced no changes, so no pull request was created.
     */
    NoChangesProduced = 2,
    /**
     * The pipeline completed successfully and determined that the alert is a false positive, so no pull request was created.
     */
    FalsePositive = 3,
    /**
     * The target file referenced by the analysis could not be found.
     */
    TargetFileNotFound = 4,
    /**
     * The push was rejected by the commit author email validation policy.
     */
    CommitAuthorEmailValidationFailed = 5,
}

/**
 * Represents an autofix request resource.
 */
export interface AutofixRequest {
    createdDate?: Date;
    failedReason?: AutofixRequestFailedReason;
    pipelinePlanId?: string;
    pullRequestId?: number;
    requestId?: number;
    status?: AutofixRequestStatus;
}

/**
 * Indicates the reason an autofix request failed. Maps to TINYINT (nullable) in the database.
 */
export enum AutofixRequestFailedReason {
    /**
     * Default sentinel value; not a valid failure reason.
     */
    None = 0,
    /**
     * The autofix pipeline run completed with a failure status.
     */
    PipelineFailed = 1,
    /**
     * The autofix pipeline did not complete within the allowed time window.
     */
    PipelineTimedOut = 2,
    /**
     * The expected callback from the pipeline was never received.
     */
    CallbackNotReceived = 3,
    /**
     * The processor job encountered an error.
     */
    ProcessorJobFailed = 4,
    /**
     * The pipeline completed successfully but produced no changes, so no pull request was created. A valid terminal outcome surfaced as a failure with this distinct reason.
     */
    NoChanges = 5,
    /**
     * The target project's agent pool could not be found or has not been authorized for use, so the validation pipeline could not be queued. This is a user/configuration error.
     */
    AgentPoolUnavailable = 6,
    /**
     * The alert ref cannot be resolved to an existing branch because the pull request or merge ref, source branch, or normal branch no longer exists.
     */
    BranchNotResolvable = 7,
    /**
     * The pipeline completed successfully and determined that the alert is a false positive, so no pull request was created. This is a terminal non-PR result, not an operational pipeline failure.
     */
    FalsePositive = 8,
    /**
     * The target file referenced by the analysis could not be found.
     */
    TargetFileNotFound = 9,
    /**
     * The push was rejected by the commit author email validation policy.
     */
    CommitAuthorEmailValidationFailed = 10,
}

/**
 * Indicates the lifecycle status of an autofix request. Maps to TINYINT in the database.
 */
export enum AutofixRequestStatus {
    /**
     * Default sentinel value; not a valid operational status.
     */
    None = 0,
    /**
     * The request has been created and is waiting for a pipeline to be triggered.
     */
    Pending = 1,
    /**
     * The pipeline has been triggered and is currently running.
     */
    PipelineRunning = 2,
    /**
     * The pipeline completed successfully and a pull request was created.
     */
    Done = 3,
    /**
     * The pipeline or post-processing failed.
     */
    Failed = 4,
}

export interface Branch {
    branchId?: number;
    deletedDate?: Date;
    name?: string;
}

/**
 * This enum defines the dependency components.
 */
export enum ComponentType {
    Unknown = 0,
    NuGet = 1,
    /**
     * Indicates the component is an Npm package.
     */
    Npm = 2,
    /**
     * Indicates the component is a Maven artifact.
     */
    Maven = 3,
    /**
     * Indicates the component is a Git repository.
     */
    Git = 4,
    /**
     * Indicates the component is not any of the supported component types by Governance.
     */
    Other = 5,
    /**
     * Indicates the component is a Ruby gem.
     */
    RubyGems = 6,
    /**
     * Indicates the component is a Cargo package.
     */
    Cargo = 7,
    /**
     * Indicates the component is a Pip package.
     */
    Pip = 8,
    /**
     * Indicates the component is a loose file. Not a package as understood by different package managers.
     */
    File = 9,
    /**
     * Indicates the component is a Go package.
     */
    Go = 10,
    /**
     * Indicates the component is a Docker Image
     */
    DockerImage = 11,
    /**
     * Indicates the component is a CocoaPods pod.
     */
    Pod = 12,
    /**
     * Indicates the component is found in a linux environment. A package understood by linux based package managers like apt and rpm.
     */
    Linux = 13,
    /**
     * Indicates the component is a Conda package.
     */
    Conda = 14,
    /**
     * Indicates the component is a Docker Reference.
     */
    DockerReference = 15,
    /**
     * Indicates the component is a Vcpkg Package.
     */
    Vcpkg = 16,
}

export enum Confidence {
    /**
     * High confidence level for alert
     */
    High = 0,
    /**
     * Other confidence level for alert
     */
    Other = 1,
}

/**
 * Information about a vulnerable dependency
 */
export interface Dependency {
    /**
     * Dependency name
     */
    componentName?: string;
    /**
     * Source of the dependency
     */
    componentType?: ComponentType;
    /**
     * Version information
     */
    componentVersion?: string;
    /**
     * Unique ID for the dependency
     */
    dependencyId?: number;
    /**
     * License information of the Component
     */
    license?: License;
}

export enum DependencyKind {
    Unknown = 0,
    /**
     * The root dependency introduced the component being alerted.
     */
    RootDependency = 1,
    /**
     * The component being alerted.
     */
    Component = 2,
    /**
     * Vulnerable Dependency. Deprecating this value. Use Component instead.
     */
    VulnerableDependency = 3,
}

/**
 * An instance of a vulnerable dependency that was detected
 */
export interface DependencyResult {
    /**
     * Information about the vulnerable dependency that was found
     */
    dependency?: Dependency;
    /**
     * Unique ID for this dependency
     */
    dependencyResultId?: number;
    /**
     * ID for the Result that this instance belongs to
     */
    resultId?: number;
    /**
     * Heirarchal information when multiple instances are found
     */
    rootDependencyId?: number;
    /**
     * Information about where the dependency was found
     */
    versionControlFilePath?: VersionControlFilePath;
}

export enum DependencyScope {
    Runtime = 0,
    Development = 1,
}

/**
 * Information about an alert dismissal
 */
export interface Dismissal {
    /**
     * Unique ID for this dismissal
     */
    dismissalId?: number;
    /**
     * Reason for the dismissal
     */
    dismissalType?: DismissalType;
    /**
     * Informational message attached to the dismissal
     */
    message?: string;
    requestedOn?: Date;
    /**
     * Identity that dismissed the alert
     */
    stateChangedBy?: string;
    /**
     * Identity that dismissed the alert
     */
    stateChangedByIdentity?: VSSInterfaces.IdentityRef;
}

export enum DismissalType {
    /**
     * Dismissal type unknown
     */
    Unknown = 0,
    /**
     * Dismissal indicating alert has been fixed
     */
    Fixed = 1,
    /**
     * Dismissal indicating user is accepting a risk for the alert
     */
    AcceptedRisk = 2,
    /**
     * Dismissal indicating alert is a false positive and will likely not be fixed.
     */
    FalsePositive = 3,
    /**
     * Dismissal indicating user is agreeing to follow license guidance.
     */
    AgreedToGuidance = 4,
    /**
     * Dismissal indicating backend detection tool was upgraded and the alert is not detected by the new version of tool.
     */
    ToolUpgrade = 5,
    /**
     * Dismissal indicating the affected dependency is not distributed to end users.
     */
    NotDistributed = 6,
    /**
     * Dismissal indicating another security alert tracks the same finding.
     */
    Duplicate = 7,
}

/**
 * Draft alert projection returned by the Draft Alert API.
 */
export interface DraftAlert extends Alert {
    /**
     * Highest mapped SARIF submission ID for this alert and branch, when available.
     */
    sarifSubmissionId?: number;
}

/**
 * Metadata returned after a repository-scoped evidence upload request. Storage-specific identifiers are deliberately not exposed to callers.
 */
export interface Evidence {
    evidenceId?: string;
    /**
     * Stable AdvancedSecurity URL to download the file. It may redirect to a short-lived storage URL.
     */
    url?: string;
}

export enum ExpandOption {
    /**
     * No Expands.
     */
    None = 0,
    /**
     * Return validationFingerprints in Alert.
     */
    ValidationFingerprint = 1,
}

/**
 * Details for a legal review for a given component
 */
export interface LegalReview {
    /**
     * The review id. This indicates the associated work item id for dev it's witness-dev and for prod it's ossmsft.
     */
    id?: number;
    /**
     * The review state.
     */
    state?: string;
    /**
     * The review web url.
     */
    webUrl?: string;
}

/**
 * License information for dependencies
 */
export interface License {
    /**
     * License name
     */
    name?: string;
    /**
     * License state
     */
    state?: LicenseState;
    /**
     * License type
     */
    type?: LicenseType;
    /**
     * Url for license information
     */
    url?: string;
}

export enum LicenseState {
    /**
     * Information of the license has not been harvested by ClearlyDefined
     */
    Unknown = 0,
    /**
     * Information of the license has not been harvested by ClearlyDefined
     */
    NotHarvested = 1,
    /**
     * Information of the license has been harvested by ClearlyDefined
     */
    Harvested = 2,
}

/**
 * Enumerates types of licenses.
 */
export enum LicenseType {
    /**
     * The license type is unknown or not specified.
     */
    Unknown = 0,
    /**
     * A permissive license allows software to be freely used, modified, and distributed with minimal restrictions. Examples: MIT, Apache 2.0.
     */
    Permissive = 1,
    /**
     * A weak copyleft license requires modifications to the software to be shared under the same license, but does not impose restrictions on larger works that include the software. Examples: LGPL.
     */
    WeakCopyleft = 2,
    /**
     * A strong copyleft license requires that any derivative works or larger works that include the software must also be distributed under the same license. Examples: GPL.
     */
    StrongCopyleft = 3,
    /**
     * A network copyleft license extends the copyleft requirement to software that is accessed over a network, requiring the source code to be made available. Examples: AGPL.
     */
    NetworkCopyleft = 4,
    /**
     * A license that does not fit into the standard categories or is custom-defined. In CG, it indicates a commercial license.
     */
    Other = 5,
    /**
     * No assertion is made about the license type, leaving it unspecified.
     */
    NoAssertion = 6,
}

export interface LogicalLocation {
    fullyQualifiedName?: string;
    /**
     * Dependency kind of this logical location.
     */
    kind?: DependencyKind;
    /**
     * License information for Dependency Only applicable when Kind is "Component" and the alertType of the alert with this location is License
     */
    license?: License;
}

/**
 * The metadata operation to be performed on the alert.
 */
export interface Metadata {
    /**
     * The type of operation to be performed.
     */
    op?: MetadataOperation;
    /**
     * The metadata value
     */
    value?: RelationMetadata;
}

/**
 * The change that has been made to the metadata.
 */
export interface MetadataChange {
    /**
     * The type of change on the metadata.
     */
    changeType?: MetadataChangeType;
    /**
     * Represents a metadata association to an alert.
     */
    value?: RelationMetadata;
}

/**
 * The type of change that occurred to the metadata.
 */
export enum MetadataChangeType {
    None = 0,
    Created = 1,
    Updated = 2,
    Deleted = 3,
}

/**
 * The operation to be performed on the metadata.
 */
export enum MetadataOperation {
    /**
     * Represents the defualt value if the operation is not specified or not supported.
     */
    None = 0,
    /**
     * Represents the addition of the metadata.
     */
    Add = 1,
    /**
     * Represents the removal of the metadata.
     */
    Remove = 2,
}

/**
 * Location in the source control system where the issue was found
 */
export interface PhysicalLocation {
    /**
     * Additional properties for where the issue was found
     */
    additionalProperties?: { [key: string] : any; };
    /**
     * Path of the file where the issue was found
     */
    filePath?: string;
    /**
     * Indicates whether the path is a valid Git path that exists in the git repository associated with the alert.
     */
    isValidGitPath?: boolean;
    /**
     * Details about the location where the issue was found including a snippet
     */
    region?: Region;
    /**
     * Source control system-specific information about the location
     */
    versionControl?: VersionControlDetails;
}

export interface Pipeline {
    adoPipelineId?: number;
    name?: string;
    phase?: string;
    phaseId?: string;
    properties?: { [key: string] : any; };
}

export interface Region {
    /**
     * The column where the code snippet ends
     */
    columnEnd?: number;
    /**
     * The column where the code snippet starts
     */
    columnStart?: number;
    /**
     * The line number where the code snippet ends
     */
    lineEnd?: number;
    /**
     * The line number where the code snippet starts
     */
    lineStart?: number;
}

/**
 * The metadata to be associated with the alert.
 */
export interface RelationMetadata {
    /**
     * Any additional attributes of the metadata.
     */
    attributes?: { [key: string] : any; };
    /**
     * The properties of the metadata.
     */
    properties?: { [key: string] : any; };
    /**
     * The type of the metadata.
     */
    rel?: string;
    /**
     * The URL of the metadata.
     */
    url?: string;
}

export interface Result {
    /**
     * Additional information about the alert.  Valid when ResultType is Dependency
     */
    dependencyResult?: DependencyResult;
    /**
     * Full fingerprint of the Result.  This is used to detect duplicate instances of the same alert
     */
    fingerprint?: string;
    /**
     * Unique ID of the fingerprint of the Result
     */
    fingerprintId?: number;
    /**
     * Unique ID of the Result
     */
    resultId?: number;
    /**
     * This is the index into the SARIF Results array. If we have to do any tool specific insertions, we'll use this key to index back into the SARIF Results array.
     */
    resultIndex?: number;
    /**
     * Detailed description of the rule that triggered the alert
     */
    resultMessage?: string;
    /**
     * The type of rule that triggered the alert
     */
    resultType?: ResultType;
    /**
     * ID of the rule that the triggered the alert
     */
    ruleId?: number;
    /**
     * Short description of the rule that triggered the alert
     */
    ruleShortDescription?: string;
    /**
     * The severity of the alert
     */
    severity?: Severity;
    /**
     * Additional information about the alert.  Valid when ResultType is VersionControl
     */
    versionControlResult?: VersionControlResult;
}

/**
 * This enum defines the different result types.
 */
export enum ResultType {
    /**
     * The result was found from an unspecified analysis type
     */
    Unknown = 0,
    /**
     * The result was found from dependency analysis
     */
    Dependency = 1,
    /**
     * The result was found from static code analysis
     */
    VersionControl = 2,
}

/**
 * The analysis rule that caused the alert.
 */
export interface Rule {
    /**
     * Additional properties of this rule dependent on the rule type.  For example, dependency rules may include the CVE ID if it is available.
     */
    additionalProperties?: { [key: string] : any; };
    /**
     * Description of what this rule detects
     */
    description?: string;
    /**
     * Plain-text rule identifier
     */
    friendlyName?: string;
    /**
     * Additional information about this rule
     */
    helpMessage?: string;
    /**
     * Tool-specific rule identifier
     */
    opaqueId?: string;
    /**
     * Markdown-formatted list of resources to learn more about the Rule. In some cases, RuleInfo.AdditionalProperties.advisoryUrls is used instead.
     */
    resources?: string;
    /**
     * Classification tags for this rule
     */
    tags?: string[];
}

export enum SarifJobStatus {
    /**
     * The job type when it is new
     */
    New = 0,
    /**
     * The job type when it is queued
     */
    Queued = 1,
    /**
     * The job type when it is completed
     */
    Completed = 2,
    /**
     * The job type when it fails
     */
    Failed = 3,
    /**
     * The job type when it is queued on exception
     */
    Requeued = 4,
    /**
     * The job is currently being processed in the concurrent processing workflow exclusive for no autofix flows
     */
    ConcurrentProcessing = 5,
    /**
     * The original AI SARIF has been superseded by a consolidated SARIF (AI alert consolidation experiment). Terminal status: the original is never processed for alerts and is never re-consolidated.
     */
    Consolidated = 6,
    /**
     * An original AI SARIF awaiting consolidation (AI alert consolidation experiment). Excluded from normal alert processing; selected by the consolidation job, which moves it to Consolidated once it has launched the consolidation pipeline.
     */
    WaitingConsolidation = 7,
}

export interface SarifUploadStatus {
    errors?: SarifValidationError[];
    processingStatus?: SarifJobStatus;
}

export interface SarifValidationError {
    nodePointer?: string;
    ruleId?: string;
    validationError?: string;
}

export interface SearchCriteria {
    /**
     * If provided, only return alerts with the ids specified. <br />Otherwise, return any alert.
     */
    alertIds?: number[];
    /**
     * If provided, only return alerts of this type. Otherwise, return alerts of all types.
     */
    alertType?: AlertType;
    /**
     * If provided, only return alerts at these confidence levels. <br />Both High and Other need to be specified to fetch alerts of all confidence levels. <br />Otherwise, return alerts with high confidence level. <br />Only applicable for secret alerts.
     */
    confidenceLevels?: Confidence[];
    /**
     * If provided, only alerts for this dependency are returned. <br />Otherwise, return alerts for all dependencies. <br />In a sarif submission, a dependency (or a component) is specified in result.RelatedLocations[].logicalLocation. <br />Not applicable for secret alerts.
     */
    dependencyName?: string;
    /**
     * If provided, only alerts for dependencies in this scope are returned. <br />Otherwise, return alerts regardless of scope. <br />Only applicable for dependency alerts.
     */
    dependencyScope?: DependencyScope;
    /**
     * If provided, only alerts whose advisory has an EPSS percentile less than or equal to this value are returned. Alerts without EPSS metadata are excluded when either bound is provided. <br />Only applicable for dependency alerts.
     */
    epssPercentileMax?: number;
    /**
     * If provided, only alerts whose advisory has an EPSS percentile greater than or equal to this value are returned. Alerts without EPSS metadata are excluded when either bound is provided. <br />Only applicable for dependency alerts.
     */
    epssPercentileMin?: number;
    /**
     * If provided, only return alerts last seen after this date. <br />Otherwise return all alerts.
     */
    fromDate?: Date;
    /**
     * If provided, filters alerts based on whether they have linked work items. <br />Set to "true" to return only alerts with linked work items. <br />Set to "false" to return only alerts without linked work items. <br />If not provided, returns all alerts regardless of linked work items. <br />Not applicable for secret and dependency scanning alerts. <br />This property will be deprecated in the future; prefer filtering by metadata type instead.
     */
    hasLinkedWorkItems?: boolean;
    /**
     * If provided, only return alerts whose titles match this pattern.
     */
    keywords?: string;
    /**
     * If provided, only alerts created for dependency with this license are returned. <br />Otherwise, return alerts for all licenses. <br />In a sarif submission, license for a dependency (or a component) is specified in result.RelatedLocations[].logicalLocation.properties.license. <br />Not applicable for secret alerts.
     */
    licenseName?: string;
    /**
     * If provided, only return alerts that were modified since this date. <br />Otherwise return all alerts.
     */
    modifiedSince?: Date;
    /**
     * If true or not set, only return alerts found on the default branch of the repository. <br />If there have been no runs completed on the default branch, the last run is used instead regardless of the branch used for that run. If false, return alerts from all branches. <br />This option is ignored if ref is provided. <br />Not applicable for secret alerts.
     */
    onlyDefaultBranch?: boolean;
    /**
     * If provided with pipelineName, only return alerts detected in this pipeline phase <br />Otherwise, return alerts detected in all phases. <br />Not applicable for secret alerts.
     */
    phaseId?: string;
    /**
     * If provided with pipelineName, only return alerts detected in this pipeline phase <br />Otherwise, return alerts detected in all phases. <br />Not applicable for secret alerts.
     */
    phaseName?: string;
    /**
     * If provided with pipelineId, only return alerts detected in this pipeline <br />Otherwise, return alerts detected in all pipelines.
     */
    pipelineId?: number;
    /**
     * If provided, only return alerts detected in this pipeline. <br />Otherwise, return alerts detected in all pipelines. <br />Not applicable for secret alerts.
     */
    pipelineName?: string;
    /**
     * If provided, only include alerts for this ref. <br />If not provided and OnlyDefaultBranch is true, only include alerts found on the default branch or last run branch if there is no analysis configuration for the default branch. <br />Otherwise, include alerts from all branches. <br />Not applicable for secret alerts.
     */
    ref?: string;
    /**
     * If provided, only return alerts for this rule. <br />Otherwise, return alerts of all rules.
     */
    ruleId?: string;
    /**
     * If provided, only return alerts for this rule. <br />Otherwise, return alerts for all rules.
     */
    ruleName?: string;
    /**
     * If provided, only return alerts at these severities. <br />Otherwise, return alerts at any severity.
     */
    severities?: Severity[];
    /**
     * If provided, only return alerts in these states. <br />Otherwise, return alerts in any state.
     */
    states?: State[];
    /**
     * If provided, only return alerts last seen before this date. <br />Otherwise return all alerts.
     */
    toDate?: Date;
    /**
     * If provided with toolName, only return alerts detected by this tool. <br />Otherwise, return alerts detected by all tools.
     */
    toolName?: string;
    /**
     * If provided, only return alerts detected by these tools. <br />Takes precedence over ToolName when populated. <br />Requires the EnableMultiToolSelection feature flag.
     */
    toolNames?: string[];
    /**
     * If provided, only return alerts with the validity specified here. If the validity status is Unknown, fetch alerts of all validity results. <br />Only applicable for secret alerts. <br />Filtering by validity status may cause less alerts to be returned than requested with TOP parameter. <br />Due to this behavior, the ContinuationToken(<![CDATA[<header name>]]>) in the response header should be relied on to decide if another batch needs to be fetched.
     */
    validity?: AlertValidityStatus[];
}

export enum Severity {
    Low = 0,
    Medium = 1,
    High = 2,
    Critical = 3,
    Note = 4,
    Warning = 5,
    Error = 6,
    Undefined = 7,
}

export enum State {
    /**
     * Alert is in an indeterminate state
     */
    Unknown = 0,
    /**
     * Alert has been detected in the code
     */
    Active = 1,
    /**
     * Alert was dismissed by a user
     */
    Dismissed = 2,
    /**
     * The issue is no longer detected in the code
     */
    Fixed = 4,
    /**
     * The tool has determined that the issue is no longer a risk
     */
    AutoDismissed = 8,
    /**
     * Alert is in a draft state and is only visible to identities in the Advanced Security draft-alert privileged identity list. Filtered out of all Get alert responses (results and counts) for non-privileged callers.
     */
    Draft = 16,
}

/**
 * An Analysis tool that can generate security alerts
 */
export interface Tool {
    /**
     * Whether the tool produces deterministic results. Used to group tools in the alerts filter UI.
     */
    isDeterministic?: boolean;
    /**
     * Name of the tool
     */
    name?: string;
    /**
     * The rules that the tool defines
     */
    rules?: Rule[];
    /**
     * String representation of the tool version
     */
    toolVersion?: string;
}

/**
 * Raw provider assessment for one alert and Git ref.
 */
export interface TriageSignalAssessment {
    /**
     * Alert evaluated by the provider.
     */
    alertId?: number;
    /**
     * Optional provider-defined identifier of the assessment, at most 128 characters. It is only carried in the serialized request; it is not persisted and the service generates the stored alert assessment ID.
     */
    assessmentId?: string;
    /**
     * Provider assessment of whether the alert participates in an attack path.
     */
    attackPath?: string;
    /**
     * Provider classification of the alert.
     */
    classification?: string;
    /**
     * Optional commit the assessment was evaluated against, at most 512 characters.
     */
    commitId?: string;
    /**
     * Evidence references and reason codes supporting the provider's decisions.
     */
    decisionEvidence?: TriageSignalDecisionEvidence[];
    /**
     * Required provider-recommended disposition for the alert. Persisted as the normalized enum name: <c>Fix</c>, <c>NoFix</c>, or <c>Inconclusive</c>.
     */
    disposition?: AlertTriageDisposition;
    /**
     * UTC timestamp at which the provider evaluated the alert.
     */
    evaluatedAt?: Date;
    /**
     * Optional provider-defined reference to the assessment in an external system, at most 128 characters.
     */
    externalReferenceId?: string;
    /**
     * Canonical branch ref on which the alert was evaluated.
     */
    gitRef?: string;
    /**
     * Optional origin of the assessment. Defaults to AssessmentProvider.
     */
    kind?: AssessmentKind;
    /**
     * Provider-defined JSON descriptions of evidence that was unavailable and may limit assessment confidence.
     */
    missingEvidence?: any[];
    /**
     * Provider state indicating whether assessment processing is complete.
     */
    processingState?: string;
    /**
     * Provider-specific JSON that is preserved without interpretation.
     */
    providerExtensions?: any;
    /**
     * Provider severity assessment.
     */
    severity?: TriageSignalSeverity;
    /**
     * Required provider-assessed urgency of acting on the alert. Persisted using the validated enum name.
     */
    urgency?: AlertTriageUrgency;
}

/**
 * Associates provider evidence records with a decision axis.
 */
export interface TriageSignalDecisionEvidence {
    /**
     * Decision dimension supported by the evidence, such as classification or severity.
     */
    axis?: string;
    /**
     * Provider evidence identifiers that support the decision.
     */
    evidenceIds?: string[];
    /**
     * Provider reason code explaining how the evidence supports the decision.
     */
    reasonCode?: string;
}

/**
 * Identifies the provider module and execution that produced a triage batch.
 */
export interface TriageSignalModule {
    /**
     * Stable provider module name.
     */
    name?: string;
    /**
     * Provider-defined identifier for the execution that produced this submission.
     */
    runId?: string;
    /**
     * Provider-defined module version used to produce the assessments.
     */
    version?: string;
}

/**
 * Provider severity rating and optional numeric score.
 */
export interface TriageSignalSeverity {
    /**
     * Provider severity category, such as low, medium, high, or critical.
     */
    rating?: string;
    /**
     * Optional numeric severity score in the provider's declared scoring system.
     */
    score?: number;
    /**
     * Scoring system used for Score, such as CVSS.
     */
    system?: string;
}

/**
 * Provider-neutral batch of triage assessments submitted for durable admission.
 */
export interface TriageSignalSubmissionRequest {
    /**
     * Assessments to admit as one atomic submission.
     */
    assessments?: TriageSignalAssessment[];
    /**
     * Version of the provider-neutral submission contract.
     */
    contractVersion?: string;
    /**
     * Identifies the provider module and execution that produced the assessments.
     */
    module?: TriageSignalModule;
}

/**
 * Receipt returned after a triage submission is durably admitted.
 */
export interface TriageSignalSubmissionResponse {
    /**
     * Number of assessments supplied in the accepted submission.
     */
    assessmentCount?: number;
    /**
     * Durable server-generated identifier for the accepted submission.
     */
    submissionId?: number;
}

export interface UxFilters {
    /**
     * Display alerts for specified branches. Show alerts for all branches if none are specified.
     */
    branches?: Branch[];
    /**
     * Display alerts for specified confidence levels. Show alerts for all confidence levels. if none are specified.
     */
    confidenceLevels?: Confidence[];
    /**
     * Display alerts for specified licenses. Show alerts for all licenses if none are specified.
     */
    licenses?: License[];
    /**
     * Display alerts for specified packages. Show alerts for all packages if none are specified.
     */
    packages?: Dependency[];
    /**
     * Display alerts for specified pipelines. Show alerts for all pipelines if none are specified.
     */
    pipelines?: Pipeline[];
    progressPercentage?: number;
    /**
     * Display alerts for specified rules. Show alerts for all rules if none are specified.
     */
    rules?: Rule[];
    /**
     * Display alerts for specified secret types. Show alerts for all secret types if none are specified.
     */
    secretTypes?: string[];
    /**
     * Display alerts for specified severities. Show alerts for all severities if none are specified.
     */
    severities?: Severity[];
    /**
     * Display alerts for specified states. Show alerts for all states if none are specified.
     */
    states?: State[];
    /**
     * Display alerts for specified tools. Show alerts for all tools if none are specified.
     */
    tools?: Tool[];
    /**
     * Display alerts for specified validity. Show alerts for all validities if none are specified.
     */
    validity?: AlertValidityStatus[];
}

export interface ValidationFingerprint {
    /**
     * The key value representation of the asset fingerprint.
     */
    assetFingerprint?: { [key: string] : string; };
    /**
     * Represents the CrossCompanyCorrelatingId for the secret in the ValidationFingerprintJson.
     */
    c3Id?: string;
    /**
     * A normalized string representation of the validation tool version.
     */
    normalizedValidationToolVersion?: number;
    /**
     * The hash associated to the secret.
     */
    validationFingerprintHash?: string;
    /**
     * The JSON representation of the secret. Be aware that this field may contain the secret in its unencrypted form. Please exercise caution when using this field.
     */
    validationFingerprintJson?: string;
    /**
     * The date when the validity was last updated.
     */
    validityLastUpdatedDate?: Date;
    /**
     * The result of the validation.
     */
    validityResult?: ValidationResult;
}

/**
 * Data associated to a validation request for an alert. Along with the request status, this includes the validity data that is part of Get Alert(s) response.
 */
export interface ValidationRequestInfo extends AlertValidityInfo {
    alertValidationRequestStatus?: AlertValidationRequestStatus;
}

export enum ValidationResult {
    /**
     * Default value, no information about the secret can be inferred from this.
     */
    None = 0,
    /**
     * Represents a secret that can be used to connect to a resource.
     */
    Exploitable = 1,
    /**
     * Represents a secret that can't be used to connect to a resource.
     */
    NotExploitable = 2,
    /**
     * Represents a secret where no determination can be made about its exploitability.
     */
    Inconclusive = 3,
    /**
     * Represents a secret where we are unable to validate, e.g. dynamic validator missing.
     */
    ValidationNotSupported = 4,
    /**
     * Represents a secret where the validation process failed due to a transient error, e.g. network issue. This result indicates that the validation process should be retried.
     */
    TransientError = 5,
}

/**
 * Information for locating files in a source control system
 */
export interface VersionControlDetails {
    commitHash?: string;
    itemUrl?: string;
}

export interface VersionControlFilePath {
    /**
     * Path of the file in the version control system
     */
    filePath?: string;
    /**
     * Hash of the file in the version control system
     */
    filePathHash?: number[];
    /**
     * Unique ID for the file in the version control system
     */
    versionControlFilePathId?: number;
}

export interface VersionControlResult {
    /**
     * The ID to associate this structure with the cooresponding Result
     */
    resultId?: number;
    /**
     * Information about the snippet where the Result was found
     */
    versionControlSnippet?: VersionControlSnippet;
}

export interface VersionControlSnippet {
    /**
     * column in the code file where the snippet ends
     */
    endColumn?: number;
    /**
     * line in the code file where the snippet ends
     */
    endLine?: number;
    /**
     * column in the code file where the snippet starts
     */
    startColumn?: number;
    /**
     * line in the code file where the snippet starts
     */
    startLine?: number;
    /**
     * path of the code file in the version control system
     */
    versionControlFilePath?: VersionControlFilePath;
    /**
     * Unique Id number for the file path
     */
    versionControlFilePathId?: number;
    /**
     * Unique Id number for this snippet
     */
    versionControlSnippetId?: number;
}

export var TypeInfo = {
    Alert: <any>{
    },
    AlertAnalysisInstance: <any>{
    },
    AlertBatchRequest: <any>{
    },
    AlertBatchStateUpdateRequest: <any>{
    },
    AlertExploitability: <any>{
    },
    AlertExploitabilityCreateRequest: <any>{
    },
    AlertExploitabilityLevel: {
        enumValues: {
            "unknown": 0,
            "notExploitable": 1,
            "low": 2,
            "medium": 3,
            "high": 4
        }
    },
    AlertJob: <any>{
    },
    AlertJobArtifact: <any>{
    },
    AlertJobArtifactType: {
        enumValues: {
            "unknown": 0,
            "pullRequest": 1
        }
    },
    AlertJobType: {
        enumValues: {
            "unknown": 0,
            "wimAutoPR": 1,
            "aiAlertConsolidation": 2
        }
    },
    AlertListExpandOption: {
        enumValues: {
            "none": 0,
            "minimal": 1,
            "count": 2
        }
    },
    AlertMetadata: <any>{
    },
    AlertMetadataBatchRequest: <any>{
    },
    AlertMetadataChange: <any>{
    },
    AlertMetadataErrorPolicy: {
        enumValues: {
            "fail": 1,
            "omit": 2
        }
    },
    AlertStateUpdate: <any>{
    },
    AlertStateUpdateForAlert: <any>{
    },
    AlertTriageDisposition: {
        enumValues: {
            "inconclusive": 0,
            "fix": 1,
            "noFix": 2,
            "needsEvidence": 4
        }
    },
    AlertTriageUrgency: {
        enumValues: {
            "unknown": 0,
            "immediate": 1,
            "accelerated": 2,
            "routine": 3,
            "deferred": 4,
            "notApplicable": 5
        }
    },
    AlertType: {
        enumValues: {
            "unknown": 0,
            "dependency": 1,
            "secret": 2,
            "code": 3,
            "license": 4,
            "aiCode": 5,
            "malware": 6
        }
    },
    AlertValidationRequestStatus: {
        enumValues: {
            "none": 0,
            "created": 1,
            "inProgress": 2,
            "completed": 3,
            "failed": 4
        }
    },
    AlertValidityInfo: <any>{
    },
    AlertValidityStatus: {
        enumValues: {
            "none": 0,
            "unknown": 1,
            "active": 2,
            "inactive": 3
        }
    },
    AnalysisConfiguration: <any>{
    },
    AnalysisConfigurationType: {
        enumValues: {
            "default": 0,
            "adoPipeline": 1
        }
    },
    AnalysisInstance: <any>{
    },
    AnalysisResult: <any>{
    },
    AssessmentDetail: <any>{
    },
    AssessmentDimension: <any>{
    },
    AssessmentDimensionProperty: <any>{
    },
    AssessmentKind: {
        enumValues: {
            "assessmentProvider": 0,
            "initialScanner": 1
        }
    },
    AssessmentList: <any>{
    },
    AssessmentSummary: <any>{
    },
    AutofixCallbackRequest: <any>{
    },
    AutofixCallbackStatus: {
        enumValues: {
            "done": 0,
            "failed": 1,
            "noChangesProduced": 2,
            "falsePositive": 3,
            "targetFileNotFound": 4,
            "commitAuthorEmailValidationFailed": 5
        }
    },
    AutofixRequest: <any>{
    },
    AutofixRequestFailedReason: {
        enumValues: {
            "none": 0,
            "pipelineFailed": 1,
            "pipelineTimedOut": 2,
            "callbackNotReceived": 3,
            "processorJobFailed": 4,
            "noChanges": 5,
            "agentPoolUnavailable": 6,
            "branchNotResolvable": 7,
            "falsePositive": 8,
            "targetFileNotFound": 9,
            "commitAuthorEmailValidationFailed": 10
        }
    },
    AutofixRequestStatus: {
        enumValues: {
            "none": 0,
            "pending": 1,
            "pipelineRunning": 2,
            "done": 3,
            "failed": 4
        }
    },
    Branch: <any>{
    },
    ComponentType: {
        enumValues: {
            "unknown": 0,
            "nuGet": 1,
            "npm": 2,
            "maven": 3,
            "git": 4,
            "other": 5,
            "rubyGems": 6,
            "cargo": 7,
            "pip": 8,
            "file": 9,
            "go": 10,
            "dockerImage": 11,
            "pod": 12,
            "linux": 13,
            "conda": 14,
            "dockerReference": 15,
            "vcpkg": 16
        }
    },
    Confidence: {
        enumValues: {
            "high": 0,
            "other": 1
        }
    },
    Dependency: <any>{
    },
    DependencyKind: {
        enumValues: {
            "unknown": 0,
            "rootDependency": 1,
            "component": 2,
            "vulnerableDependency": 3
        }
    },
    DependencyResult: <any>{
    },
    DependencyScope: {
        enumValues: {
            "runtime": 0,
            "development": 1
        }
    },
    Dismissal: <any>{
    },
    DismissalType: {
        enumValues: {
            "unknown": 0,
            "fixed": 1,
            "acceptedRisk": 2,
            "falsePositive": 3,
            "agreedToGuidance": 4,
            "toolUpgrade": 5,
            "notDistributed": 6,
            "duplicate": 7
        }
    },
    DraftAlert: <any>{
    },
    ExpandOption: {
        enumValues: {
            "none": 0,
            "validationFingerprint": 1
        }
    },
    License: <any>{
    },
    LicenseState: {
        enumValues: {
            "unknown": 0,
            "notHarvested": 1,
            "harvested": 2
        }
    },
    LicenseType: {
        enumValues: {
            "unknown": 0,
            "permissive": 1,
            "weakCopyleft": 2,
            "strongCopyleft": 3,
            "networkCopyleft": 4,
            "other": 5,
            "noAssertion": 6
        }
    },
    LogicalLocation: <any>{
    },
    Metadata: <any>{
    },
    MetadataChange: <any>{
    },
    MetadataChangeType: {
        enumValues: {
            "none": 0,
            "created": 1,
            "updated": 2,
            "deleted": 3
        }
    },
    MetadataOperation: {
        enumValues: {
            "none": 0,
            "add": 1,
            "remove": 2
        }
    },
    Result: <any>{
    },
    ResultType: {
        enumValues: {
            "unknown": 0,
            "dependency": 1,
            "versionControl": 2
        }
    },
    SarifJobStatus: {
        enumValues: {
            "new": 0,
            "queued": 1,
            "completed": 2,
            "failed": 3,
            "requeued": 4,
            "concurrentProcessing": 5,
            "consolidated": 6,
            "waitingConsolidation": 7
        }
    },
    SarifUploadStatus: <any>{
    },
    SearchCriteria: <any>{
    },
    Severity: {
        enumValues: {
            "low": 0,
            "medium": 1,
            "high": 2,
            "critical": 3,
            "note": 4,
            "warning": 5,
            "error": 6,
            "undefined": 7
        }
    },
    State: {
        enumValues: {
            "unknown": 0,
            "active": 1,
            "dismissed": 2,
            "fixed": 4,
            "autoDismissed": 8,
            "draft": 16
        }
    },
    TriageSignalAssessment: <any>{
    },
    TriageSignalSubmissionRequest: <any>{
    },
    UxFilters: <any>{
    },
    ValidationFingerprint: <any>{
    },
    ValidationRequestInfo: <any>{
    },
    ValidationResult: {
        enumValues: {
            "none": 0,
            "exploitable": 1,
            "notExploitable": 2,
            "inconclusive": 3,
            "validationNotSupported": 4,
            "transientError": 5
        }
    },
};

TypeInfo.Alert.fields = {
    alertType: {
        enumType: TypeInfo.AlertType
    },
    confidence: {
        enumType: TypeInfo.Confidence
    },
    dismissal: {
        typeInfo: TypeInfo.Dismissal
    },
    firstSeenDate: {
        isDate: true,
    },
    fixedDate: {
        isDate: true,
    },
    introducedDate: {
        isDate: true,
    },
    lastSeenDate: {
        isDate: true,
    },
    logicalLocations: {
        isArray: true,
        typeInfo: TypeInfo.LogicalLocation
    },
    severity: {
        enumType: TypeInfo.Severity
    },
    state: {
        enumType: TypeInfo.State
    },
    validationFingerprints: {
        isArray: true,
        typeInfo: TypeInfo.ValidationFingerprint
    },
    validityDetails: {
        typeInfo: TypeInfo.AlertValidityInfo
    }
};

TypeInfo.AlertAnalysisInstance.fields = {
    analysisConfiguration: {
        typeInfo: TypeInfo.AnalysisConfiguration
    },
    firstSeen: {
        typeInfo: TypeInfo.AnalysisInstance
    },
    fixedIn: {
        typeInfo: TypeInfo.AnalysisInstance
    },
    lastSeen: {
        typeInfo: TypeInfo.AnalysisInstance
    },
    recentAnalysisInstance: {
        typeInfo: TypeInfo.AnalysisInstance
    },
    state: {
        enumType: TypeInfo.State
    }
};

TypeInfo.AlertBatchRequest.fields = {
    alertType: {
        enumType: TypeInfo.AlertType
    }
};

TypeInfo.AlertBatchStateUpdateRequest.fields = {
    alertStateUpdateList: {
        isArray: true,
        typeInfo: TypeInfo.AlertStateUpdateForAlert
    },
    alertType: {
        enumType: TypeInfo.AlertType
    }
};

TypeInfo.AlertExploitability.fields = {
    createdDate: {
        isDate: true,
    }
};

TypeInfo.AlertExploitabilityCreateRequest.fields = {
    level: {
        enumType: TypeInfo.AlertExploitabilityLevel
    }
};

TypeInfo.AlertJob.fields = {
    artifacts: {
        isArray: true,
        typeInfo: TypeInfo.AlertJobArtifact
    },
    createdDate: {
        isDate: true,
    },
    jobType: {
        enumType: TypeInfo.AlertJobType
    },
    lastUpdatedDate: {
        isDate: true,
    }
};

TypeInfo.AlertJobArtifact.fields = {
    type: {
        enumType: TypeInfo.AlertJobArtifactType
    }
};

TypeInfo.AlertMetadata.fields = {
    metadata: {
        isArray: true,
        typeInfo: TypeInfo.Metadata
    }
};

TypeInfo.AlertMetadataBatchRequest.fields = {
    errorPolicy: {
        enumType: TypeInfo.AlertMetadataErrorPolicy
    }
};

TypeInfo.AlertMetadataChange.fields = {
    metadataChange: {
        typeInfo: TypeInfo.MetadataChange
    }
};

TypeInfo.AlertStateUpdate.fields = {
    dismissedReason: {
        enumType: TypeInfo.DismissalType
    },
    state: {
        enumType: TypeInfo.State
    }
};

TypeInfo.AlertStateUpdateForAlert.fields = {
    dismissedReason: {
        enumType: TypeInfo.DismissalType
    },
    state: {
        enumType: TypeInfo.State
    }
};

TypeInfo.AlertValidityInfo.fields = {
    validityLastCheckedDate: {
        isDate: true,
    },
    validityStatus: {
        enumType: TypeInfo.AlertValidityStatus
    }
};

TypeInfo.AnalysisConfiguration.fields = {
    alertType: {
        enumType: TypeInfo.AlertType
    },
    analysisConfigurationType: {
        enumType: TypeInfo.AnalysisConfigurationType
    }
};

TypeInfo.AnalysisInstance.fields = {
    configuration: {
        typeInfo: TypeInfo.AnalysisConfiguration
    },
    createdDate: {
        isDate: true,
    },
    results: {
        isArray: true,
        typeInfo: TypeInfo.AnalysisResult
    }
};

TypeInfo.AnalysisResult.fields = {
    result: {
        typeInfo: TypeInfo.Result
    },
    state: {
        enumType: TypeInfo.State
    }
};

TypeInfo.AssessmentDetail.fields = {
    createdDate: {
        isDate: true,
    },
    dimensions: {
        isArray: true,
        typeInfo: TypeInfo.AssessmentDimension
    },
    disposition: {
        enumType: TypeInfo.AlertTriageDisposition
    },
    evaluatedAt: {
        isDate: true,
    },
    kind: {
        enumType: TypeInfo.AssessmentKind
    },
    urgency: {
        enumType: TypeInfo.AlertTriageUrgency
    }
};

TypeInfo.AssessmentDimension.fields = {
    properties: {
        isArray: true,
        typeInfo: TypeInfo.AssessmentDimensionProperty
    }
};

TypeInfo.AssessmentDimensionProperty.fields = {
    observedUtc: {
        isDate: true,
    }
};

TypeInfo.AssessmentList.fields = {
    assessments: {
        isArray: true,
        typeInfo: TypeInfo.AssessmentSummary
    }
};

TypeInfo.AssessmentSummary.fields = {
    evaluatedAt: {
        isDate: true,
    },
    kind: {
        enumType: TypeInfo.AssessmentKind
    }
};

TypeInfo.AutofixCallbackRequest.fields = {
    status: {
        enumType: TypeInfo.AutofixCallbackStatus
    }
};

TypeInfo.AutofixRequest.fields = {
    createdDate: {
        isDate: true,
    },
    failedReason: {
        enumType: TypeInfo.AutofixRequestFailedReason
    },
    status: {
        enumType: TypeInfo.AutofixRequestStatus
    }
};

TypeInfo.Branch.fields = {
    deletedDate: {
        isDate: true,
    }
};

TypeInfo.Dependency.fields = {
    componentType: {
        enumType: TypeInfo.ComponentType
    },
    license: {
        typeInfo: TypeInfo.License
    }
};

TypeInfo.DependencyResult.fields = {
    dependency: {
        typeInfo: TypeInfo.Dependency
    }
};

TypeInfo.Dismissal.fields = {
    dismissalType: {
        enumType: TypeInfo.DismissalType
    },
    requestedOn: {
        isDate: true,
    }
};

TypeInfo.DraftAlert.fields = {
    alertType: {
        enumType: TypeInfo.AlertType
    },
    confidence: {
        enumType: TypeInfo.Confidence
    },
    dismissal: {
        typeInfo: TypeInfo.Dismissal
    },
    firstSeenDate: {
        isDate: true,
    },
    fixedDate: {
        isDate: true,
    },
    introducedDate: {
        isDate: true,
    },
    lastSeenDate: {
        isDate: true,
    },
    logicalLocations: {
        isArray: true,
        typeInfo: TypeInfo.LogicalLocation
    },
    severity: {
        enumType: TypeInfo.Severity
    },
    state: {
        enumType: TypeInfo.State
    },
    validationFingerprints: {
        isArray: true,
        typeInfo: TypeInfo.ValidationFingerprint
    },
    validityDetails: {
        typeInfo: TypeInfo.AlertValidityInfo
    }
};

TypeInfo.License.fields = {
    state: {
        enumType: TypeInfo.LicenseState
    },
    type: {
        enumType: TypeInfo.LicenseType
    }
};

TypeInfo.LogicalLocation.fields = {
    kind: {
        enumType: TypeInfo.DependencyKind
    },
    license: {
        typeInfo: TypeInfo.License
    }
};

TypeInfo.Metadata.fields = {
    op: {
        enumType: TypeInfo.MetadataOperation
    }
};

TypeInfo.MetadataChange.fields = {
    changeType: {
        enumType: TypeInfo.MetadataChangeType
    }
};

TypeInfo.Result.fields = {
    dependencyResult: {
        typeInfo: TypeInfo.DependencyResult
    },
    resultType: {
        enumType: TypeInfo.ResultType
    },
    severity: {
        enumType: TypeInfo.Severity
    }
};

TypeInfo.SarifUploadStatus.fields = {
    processingStatus: {
        enumType: TypeInfo.SarifJobStatus
    }
};

TypeInfo.SearchCriteria.fields = {
    alertType: {
        enumType: TypeInfo.AlertType
    },
    confidenceLevels: {
        isArray: true,
        enumType: TypeInfo.Confidence
    },
    dependencyScope: {
        enumType: TypeInfo.DependencyScope
    },
    fromDate: {
        isDate: true,
    },
    modifiedSince: {
        isDate: true,
    },
    severities: {
        isArray: true,
        enumType: TypeInfo.Severity
    },
    states: {
        isArray: true,
        enumType: TypeInfo.State
    },
    toDate: {
        isDate: true,
    },
    validity: {
        isArray: true,
        enumType: TypeInfo.AlertValidityStatus
    }
};

TypeInfo.TriageSignalAssessment.fields = {
    disposition: {
        enumType: TypeInfo.AlertTriageDisposition
    },
    evaluatedAt: {
        isDate: true,
    },
    kind: {
        enumType: TypeInfo.AssessmentKind
    },
    urgency: {
        enumType: TypeInfo.AlertTriageUrgency
    }
};

TypeInfo.TriageSignalSubmissionRequest.fields = {
    assessments: {
        isArray: true,
        typeInfo: TypeInfo.TriageSignalAssessment
    }
};

TypeInfo.UxFilters.fields = {
    branches: {
        isArray: true,
        typeInfo: TypeInfo.Branch
    },
    confidenceLevels: {
        isArray: true,
        enumType: TypeInfo.Confidence
    },
    licenses: {
        isArray: true,
        typeInfo: TypeInfo.License
    },
    packages: {
        isArray: true,
        typeInfo: TypeInfo.Dependency
    },
    severities: {
        isArray: true,
        enumType: TypeInfo.Severity
    },
    states: {
        isArray: true,
        enumType: TypeInfo.State
    },
    validity: {
        isArray: true,
        enumType: TypeInfo.AlertValidityStatus
    }
};

TypeInfo.ValidationFingerprint.fields = {
    validityLastUpdatedDate: {
        isDate: true,
    },
    validityResult: {
        enumType: TypeInfo.ValidationResult
    }
};

TypeInfo.ValidationRequestInfo.fields = {
    alertValidationRequestStatus: {
        enumType: TypeInfo.AlertValidationRequestStatus
    },
    validityLastCheckedDate: {
        isDate: true,
    },
    validityStatus: {
        enumType: TypeInfo.AlertValidityStatus
    }
};
