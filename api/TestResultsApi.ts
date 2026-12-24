/*
 * ---------------------------------------------------------
 * Copyright(C) Microsoft Corporation. All rights reserved.
 * ---------------------------------------------------------
 *
 * ---------------------------------------------------------
 * Generated file, DO NOT EDIT
 * ---------------------------------------------------------
 */

// Licensed under the MIT license.  See LICENSE file in the project root for full license information.

import * as restm from 'typed-rest-client/RestClient';
import vsom = require('./VsoClient');
import basem = require('./ClientApiBases');
import VsoBaseInterfaces = require('./interfaces/common/VsoBaseInterfaces');
import Contracts = require("./interfaces/TestInterfaces");
import VSSInterfaces = require("./interfaces/common/VSSInterfaces");

export interface ITestResultsApi extends basem.ClientApiBase {
    getAfdTcmEndpoint(key: string): Promise<string>;
    createTestIterationResultAttachment(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, runId: number, testCaseResultId: number, iterationId: number, actionPath?: string): Promise<Contracts.TestAttachmentReference>;
    createTestResultAttachment(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, runId: number, testCaseResultId: number): Promise<Contracts.TestAttachmentReference>;
    createTestSubResultAttachment(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, runId: number, testCaseResultId: number, testSubResultId: number): Promise<Contracts.TestAttachmentReference>;
    deleteTestResultAttachment(project: string, runId: number, testCaseResultId: number, attachmentId: number): Promise<void>;
    getTestIterationAttachmentContent(project: string, runId: number, testCaseResultId: number, attachmentId: number, iterationId: number): Promise<NodeJS.ReadableStream>;
    getTestIterationAttachmentZip(project: string, runId: number, testCaseResultId: number, attachmentId: number, iterationId: number): Promise<NodeJS.ReadableStream>;
    getTestResultAttachmentContent(project: string, runId: number, testCaseResultId: number, attachmentId: number): Promise<NodeJS.ReadableStream>;
    getTestResultAttachments(project: string, runId: number, testCaseResultId: number): Promise<Contracts.TestAttachment[]>;
    getTestResultAttachmentZip(project: string, runId: number, testCaseResultId: number, attachmentId: number): Promise<NodeJS.ReadableStream>;
    getTestSubResultAttachmentContent(project: string, runId: number, testCaseResultId: number, attachmentId: number, testSubResultId: number): Promise<NodeJS.ReadableStream>;
    getTestSubResultAttachments(project: string, runId: number, testCaseResultId: number, testSubResultId: number): Promise<Contracts.TestAttachment[]>;
    getTestSubResultAttachmentZip(project: string, runId: number, testCaseResultId: number, attachmentId: number, testSubResultId: number): Promise<NodeJS.ReadableStream>;
    createTestRunAttachment(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, runId: number): Promise<Contracts.TestAttachmentReference>;
    deleteTestRunAttachment(project: string, runId: number, attachmentId: number): Promise<void>;
    getTestRunAttachmentContent(project: string, runId: number, attachmentId: number): Promise<NodeJS.ReadableStream>;
    getTestRunAttachments(project: string, runId: number): Promise<Contracts.TestAttachment[]>;
    getTestRunAttachmentZip(project: string, runId: number, attachmentId: number): Promise<NodeJS.ReadableStream>;
    createTestResultAttachmentMetadata(attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel, project: string, runId: number, testCaseResultId: number): Promise<Contracts.TestAttachmentReference>;
    createTestSubResultAttachmentMetadata(attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel, project: string, runId: number, testCaseResultId: number, testSubResultId: number): Promise<Contracts.TestAttachmentReference>;
    queryTestResultAttachmentsMetadata(project: string, runId: number, testCaseResultId: number, attachmentType?: string, fileNamePrefix?: string, attachmentId?: number, fetchMetaData?: boolean): Promise<Contracts.BlobStoreTestAttachment[]>;
    queryTestSubResultAttachmentsMetadata(project: string, runId: number, testCaseResultId: number, testSubResultId: number, attachmentType?: string, fileNamePrefix?: string, attachmentId?: number, fetchMetaData?: boolean): Promise<Contracts.BlobStoreTestAttachment[]>;
    createTestRunAttachmentMetadata(attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel, project: string, runId: number): Promise<Contracts.TestAttachmentReference>;
    queryTestRunAttachmentsMetadata(project: string, runId: number, attachmentType?: string, fileNamePrefix?: string, attachmentId?: number, fetchMetaData?: boolean): Promise<Contracts.BlobStoreTestAttachment[]>;
    getTestRunAttachmentUploadDetails(project: string, runId: number): Promise<Contracts.TestAttachmentUploadDetails>;
    getBugsLinkedToTestResult(project: string, runId: number, testCaseResultId: number): Promise<Contracts.WorkItemReference[]>;
    fetchSourceCodeCoverageReport(project: string, buildId: number): Promise<Contracts.SourceViewBuildCoverage[]>;
    getBuildCodeCoverage(project: string, buildId: number, flags: number): Promise<Contracts.BuildCoverage[]>;
    getCodeCoverageSummary(project: string, buildId: number, deltaBuildId?: number): Promise<Contracts.CodeCoverageSummary>;
    updateCodeCoverageSummary(project: string, buildId: number, coverageData?: Contracts.CodeCoverageData): Promise<void>;
    getTestRunCodeCoverage(project: string, runId: number, flags: number): Promise<Contracts.TestRunCoverage[]>;
    addCustomFields(newFields: Contracts.CustomTestFieldDefinition[], project: string): Promise<Contracts.CustomTestFieldDefinition[]>;
    queryCustomFields(project: string, scopeFilter: Contracts.CustomTestFieldScope): Promise<Contracts.CustomTestFieldDefinition[]>;
    deleteCustomFieldById(project: string, testExtensionFieldId: number): Promise<void>;
    updateCustomField(updateCustomTestField: Contracts.CustomTestFieldUpdateDefinition, project: string): Promise<Contracts.CustomTestFieldDefinition>;
    getFileLevelCodeCoverage(fileCoverageRequest: Contracts.FileCoverageRequest, project: string): Promise<NodeJS.ReadableStream>;
    deleteFlakyTestCaseRefIdsByBranch(project: string, repositoryId: string, branchInfo: Contracts.BranchInfo): Promise<number>;
    getFlakyTestCaseRefIdsByBranch(project: string, repositoryId: string, branchInfo: Contracts.BranchInfo): Promise<Contracts.TestCaseFlakinessBranchInfo[]>;
    getFlakyTestResultsByBuildDefinitionId(project: string, buildDefinitionId: number, minBuildCreatedDate: Date): Promise<Contracts.TestCaseResult[]>;
    getFlakyTestResultsByTestRun(project: string, runId: number): Promise<Contracts.TestCaseResult[]>;
    getBranchesByFlakyTestCaseRefId(project: string, testCaseReferenceId: number): Promise<Contracts.TestCaseFlakinessBranchInfo>;
    queryTestResultHistory(filter: Contracts.ResultsFilter, project: string): Promise<Contracts.TestResultHistory>;
    getLatestTestResultsByTestCaseIds(query: Contracts.TestCaseLatestResultsQuery, project: string): Promise<Contracts.TestCaseLatestResult[]>;
    getTestRunMessageLogs(project: string, runId: number): Promise<Contracts.TestMessageLogDetails[]>;
    getTestPipelineMetrics(project: string, pipelineId: number, stageName?: string, phaseName?: string, jobName?: string, metricNames?: Contracts.Metrics[], groupByNode?: boolean): Promise<Contracts.PipelineTestMetrics>;
    getTestResultDetailsForBuild(project: string, buildId: number, publishContext?: string, groupBy?: string, filter?: string, orderby?: string, shouldIncludeResults?: boolean, queryRunSummaryForInProgress?: boolean): Promise<Contracts.TestResultsDetails>;
    getTestResultDetailsForRelease(project: string, releaseId: number, releaseEnvId: number, publishContext?: string, groupBy?: string, filter?: string, orderby?: string, shouldIncludeResults?: boolean, queryRunSummaryForInProgress?: boolean): Promise<Contracts.TestResultsDetails>;
    publishTestResultDocument(document: Contracts.TestResultDocument, project: string, runId: number): Promise<Contracts.TestResultDocument>;
    getResultGroupsByBuild(project: string, buildId: number, publishContext: string, fields?: string[], continuationToken?: string): Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>;
    getResultGroupsByRelease(project: string, releaseId: number, publishContext: string, releaseEnvId?: number, fields?: string[], continuationToken?: string): Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>;
    queryTestResultsMetaData(testCaseReferenceIds: string[], project: string, detailsToInclude?: Contracts.ResultMetaDataDetails): Promise<Contracts.TestResultMetaData[]>;
    updateTestResultsMetaData(testResultMetaDataUpdateInput: Contracts.TestResultMetaDataUpdateInput, project: string, testCaseReferenceId: number): Promise<Contracts.TestResultMetaData>;
    getTestResultsByQuery(query: Contracts.TestResultsQuery, project: string): Promise<Contracts.TestResultsQuery>;
    getTestResultsByQueryWiql(queryModel: Contracts.QueryModel, project: string, includeResultDetails?: boolean, includeIterationDetails?: boolean, skip?: number, top?: number): Promise<Contracts.TestCaseResult[]>;
    addTestResultsToTestRun(results: Contracts.TestCaseResult[], project: string, runId: number): Promise<Contracts.TestCaseResult[]>;
    getTestResultById(project: string, runId: number, testResultId: number, detailsToInclude?: Contracts.ResultDetails): Promise<Contracts.TestCaseResult>;
    getTestResults(project: string, runId: number, detailsToInclude?: Contracts.ResultDetails, skip?: number, top?: number, outcomes?: Contracts.TestOutcome[], newTestsOnly?: boolean): Promise<Contracts.TestCaseResult[]>;
    updateTestResults(results: Contracts.TestCaseResult[], project: string, runId: number): Promise<Contracts.TestCaseResult[]>;
    getTestResultsByBuild(project: string, buildId: number, publishContext?: string, outcomes?: Contracts.TestOutcome[], top?: number, continuationToken?: string): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
    getTestResultsByPipeline(customHeaders: any, project: string, pipelineId: number, stageName?: string, phaseName?: string, jobName?: string, outcomes?: Contracts.TestOutcome[], includeAllBuildRuns?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
    getTestResultsByRelease(project: string, releaseId: number, releaseEnvid?: number, publishContext?: string, outcomes?: Contracts.TestOutcome[], top?: number, continuationToken?: string): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
    testResultsGroupDetails(project: string, pipelineId: number, stageName?: string, phaseName?: string, jobName?: string, shouldIncludeFailedAndAbortedResults?: boolean, queryGroupSummaryForInProgress?: boolean): Promise<Contracts.TestResultsDetails>;
    queryTestResultsReportForBuild(project: string, buildId: number, publishContext?: string, includeFailureDetails?: boolean, buildToCompare?: Contracts.BuildReference): Promise<Contracts.TestResultSummary>;
    queryTestResultsReportForPipeline(project: string, pipelineId: number, stageName?: string, phaseName?: string, jobName?: string, includeFailureDetails?: boolean): Promise<Contracts.TestResultSummary>;
    queryTestResultsReportForRelease(project: string, releaseId: number, releaseEnvId: number, publishContext?: string, includeFailureDetails?: boolean, releaseToCompare?: Contracts.ReleaseReference): Promise<Contracts.TestResultSummary>;
    queryTestResultsSummaryForReleases(releases: Contracts.ReleaseReference[], project: string): Promise<Contracts.TestResultSummary[]>;
    queryTestSummaryByRequirement(resultsContext: Contracts.TestResultsContext, project: string, workItemIds?: number[]): Promise<Contracts.TestSummaryForWorkItem[]>;
    queryResultTrendForBuild(filter: Contracts.TestResultTrendFilter, project: string): Promise<Contracts.AggregatedDataForResultTrend[]>;
    queryResultTrendForRelease(filter: Contracts.TestResultTrendFilter, project: string): Promise<Contracts.AggregatedDataForResultTrend[]>;
    createTestRun(testRun: Contracts.RunCreateModel, project: string): Promise<Contracts.TestRun>;
    deleteTestRun(project: string, runId: number): Promise<void>;
    getTestRunById(project: string, runId: number, includeDetails?: boolean, includeTags?: boolean): Promise<Contracts.TestRun>;
    getTestRuns(project: string, buildUri?: string, owner?: string, tmiRunId?: string, planId?: number, includeRunDetails?: boolean, automated?: boolean, skip?: number, top?: number): Promise<Contracts.TestRun[]>;
    queryTestRuns(project: string, minLastUpdatedDate: Date, maxLastUpdatedDate: Date, state?: Contracts.TestRunState, planIds?: number[], isAutomated?: boolean, publishContext?: Contracts.TestRunPublishContext, buildIds?: number[], buildDefIds?: number[], branchName?: string, releaseIds?: number[], releaseDefIds?: number[], releaseEnvIds?: number[], releaseEnvDefIds?: number[], runTitle?: string, top?: number, sortOrder?: Contracts.TestRunSortOrderType, continuationToken?: string): Promise<VSSInterfaces.PagedList<Contracts.TestRun>>;
    updateTestRun(runUpdateModel: Contracts.RunUpdateModel, project: string, runId: number): Promise<Contracts.TestRun>;
    getTestRunSummaryByOutcome(project: string, runId: number): Promise<Contracts.TestRunStatistic>;
    getTestResultsSettings(project: string, settingsType?: Contracts.TestResultsSettingsType): Promise<Contracts.TestResultsSettings>;
    updatePipelinesTestSettings(testResultsUpdateSettings: Contracts.TestResultsUpdateSettings, project: string): Promise<Contracts.TestResultsSettings>;
    getSimilarTestResults(customHeaders: any, project: string, runId: number, testResultId: number, testSubResultId: number, top?: number, continuationToken?: String): Promise<Contracts.TestCaseResult[]>;
    getTestRunStatistics(project: string, runId: number): Promise<Contracts.TestRunStatistic>;
    getCoverageStatusBadge(project: string, definition: string, branchName?: string, label?: string): Promise<string>;
    getTestTagsForBuild(project: string, buildId: number): Promise<Contracts.TestTag[]>;
    getTestTagsForRelease(project: string, releaseId: number, releaseEnvId: number): Promise<Contracts.TestTag[]>;
    updateTestRunTags(testTagsUpdateModel: Contracts.TestTagsUpdateModel, project: string, runId: number): Promise<Contracts.TestTag[]>;
    getTestTagSummaryForBuild(project: string, buildId: number): Promise<Contracts.TestTagSummary>;
    getTestTagSummaryForRelease(project: string, releaseId: number, releaseEnvId: number): Promise<Contracts.TestTagSummary>;
    callbackTestAgent(request: Contracts.TestAgentCallbackRequest, project: string): Promise<boolean>;
    enhanceCoverage(project: string, repository: string, pullRequestId: number): Promise<void>;
    getTestAgentToken(): Promise<string>;
    triggerTestAgent(request: Contracts.TestAgentTriggerRequest, project: string): Promise<boolean>;
    completeGitHubAuth(project: string, code: string): Promise<string>;
    generateTestPlanFromWorkItem(generateTestPlanFromWorkItemModel: Contracts.GenerateTestPlanFromWorkItemModel, project: string, workItemId: number): Promise<boolean>;
    createBuildAttachmentInLogStore(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, buildId: number): Promise<void>;
    createTestRunLogStoreAttachment(attachmentRequestModel: Contracts.TestAttachmentRequestModel, project: string, runId: number): Promise<Contracts.TestLogStoreAttachmentReference>;
    deleteTestRunLogStoreAttachment(project: string, runId: number, filename: string): Promise<void>;
    getTestRunLogStoreAttachmentContent(project: string, runId: number, filename: string): Promise<NodeJS.ReadableStream>;
    getTestRunLogStoreAttachments(project: string, runId: number): Promise<Contracts.TestLogStoreAttachment[]>;
    getTestRunLogStoreAttachmentZip(project: string, runId: number, filename: string): Promise<NodeJS.ReadableStream>;
    createFailureType(testResultFailureType: Contracts.TestResultFailureTypeRequestModel, project: string): Promise<Contracts.TestResultFailureType>;
    deleteFailureType(project: string, failureTypeId: number): Promise<void>;
    getFailureTypes(project: string): Promise<Contracts.TestResultFailureType[]>;
    queryTestHistory(filter: Contracts.TestHistoryQuery, project: string): Promise<Contracts.TestHistoryQuery>;
    getTestLogsForBuild(customHeaders: any, project: string, buildId: number, type: Contracts.TestLogType, directoryPath?: string, fileNamePrefix?: string, fetchMetaData?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.TestLog>>;
    getTestResultLogs(customHeaders: any, project: string, runId: number, resultId: number, type: Contracts.TestLogType, directoryPath?: string, fileNamePrefix?: string, fetchMetaData?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.TestLog>>;
    getTestSubResultLogs(customHeaders: any, project: string, runId: number, resultId: number, subResultId: number, type: Contracts.TestLogType, directoryPath?: string, fileNamePrefix?: string, fetchMetaData?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.TestLog>>;
    getTestRunLogs(customHeaders: any, project: string, runId: number, type: Contracts.TestLogType, directoryPath?: string, fileNamePrefix?: string, fetchMetaData?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.TestLog>>;
    getTestLogStoreEndpointDetailsForBuildLog(project: string, build: number, type: Contracts.TestLogType, filePath: string): Promise<Contracts.TestLogStoreEndpointDetails>;
    testLogStoreEndpointDetailsForBuild(project: string, buildId: number, testLogStoreOperationType: Contracts.TestLogStoreOperationType): Promise<Contracts.TestLogStoreEndpointDetails>;
    getTestLogStoreEndpointDetailsForResultLog(project: string, runId: number, resultId: number, type: Contracts.TestLogType, filePath: string): Promise<Contracts.TestLogStoreEndpointDetails>;
    getTestLogStoreEndpointDetailsForSubResultLog(project: string, runId: number, resultId: number, subResultId: number, type: Contracts.TestLogType, filePath: string): Promise<Contracts.TestLogStoreEndpointDetails>;
    testLogStoreEndpointDetailsForResult(project: string, runId: number, resultId: number, subResultId: number, filePath: string, type: Contracts.TestLogType): Promise<Contracts.TestLogStoreEndpointDetails>;
    getTestLogStoreEndpointDetailsForRunLog(project: string, runId: number, type: Contracts.TestLogType, filePath: string): Promise<Contracts.TestLogStoreEndpointDetails>;
    testLogStoreEndpointDetailsForRun(project: string, runId: number, testLogStoreOperationType: Contracts.TestLogStoreOperationType, filePath?: string, type?: Contracts.TestLogType): Promise<Contracts.TestLogStoreEndpointDetails>;
    createTestSession(session: Contracts.TestResultsSession, project: string): Promise<number>;
    getTestSession(project: string, buildId: number): Promise<Contracts.TestResultsSession[]>;
    getTestSessionLayout(project: string, sessionId: string): Promise<any[]>;
    updateTestSession(session: Contracts.TestResultsSession, project: string, sessionId: number): Promise<number>;
    createAnalysis(analysis: Contracts.TestSessionAnalysis[], project: string, sessionId: number): Promise<Contracts.AnalysisFailureGroupReturn[]>;
    createEnvironment(environments: Contracts.TestSessionEnvironment[], project: string): Promise<void>;
    createEnvironmentAndMachine(sessionEnvironmentAndMachine: Contracts.SessionEnvironmentAndMachine, project: string, sessionId: number): Promise<void>;
    getTestSessionLayoutBySessionId(project: string, sessionId: number): Promise<any[]>;
    createNotification(notifications: Contracts.TestSessionNotification[], project: string, sessionId: number): Promise<number[]>;
    getSessionNotifications(project: string, sessionId: number): Promise<Contracts.TestSessionNotification[]>;
    addTestResultsToTestRunSession(results: Contracts.TestCaseResult[], project: string, runId: number): Promise<Contracts.TestCaseResult[]>;
    getTestSessionResults(project: string, runId: number, detailsToInclude?: Contracts.ResultDetails, skip?: number, top?: number, outcomes?: Contracts.TestOutcome[], newTestsOnly?: boolean): Promise<Contracts.TestCaseResult[]>;
    updateTestResultsToTestRunSession(results: Contracts.TestCaseResult[], project: string, runId: number): Promise<number[]>;
    createTestResultMachines(testResultMachines: Contracts.TestResultMachine[], project: string, runId: number): Promise<void>;
    getTestResultMachines(project: string, runId: number): Promise<Contracts.TestResultMachine[]>;
    getTestResultsByPipelineMRX(customHeaders: any, project: string, pipelineId: number, stageName?: string, phaseName?: string, jobName?: string, outcomes?: Contracts.TestOutcome[], includeAllBuildRuns?: boolean, top?: number, continuationToken?: String): Promise<VSSInterfaces.PagedList<Contracts.TestCaseResult>>;
    getTestRunsBySessionId(project: string, sessionId: number): Promise<number[]>;
    updateTestRunsBySessionId(testRunIds: Contracts.TestSessionTestRun, project: string, sessionId: number): Promise<number[]>;
    createTestSettings(testSettings: Contracts.TestSettings, project: string): Promise<number>;
    deleteTestSettings(project: string, testSettingsId: number): Promise<void>;
    getTestSettingsById(project: string, testSettingsId: number): Promise<Contracts.TestSettings>;
    getTestWeightedScoreByTestRun(project: string, runIds: string, includeAllOutcomes?: boolean, onlyFlakyResults?: boolean): Promise<Contracts.TestCaseResult[]>;
    addWorkItemToTestLinks(workItemToTestLinks: Contracts.WorkItemToTestLinks, project: string): Promise<Contracts.WorkItemToTestLinks>;
    deleteTestMethodToWorkItemLink(project: string, testName: string, workItemId: number): Promise<boolean>;
    queryTestMethodLinkedWorkItems(project: string, testName: string): Promise<Contracts.TestToWorkItemLinks>;
    getTestResultWorkItemsById(project: string, runId: number, testCaseResultId: number): Promise<Contracts.WorkItemReference[]>;
    queryTestResultWorkItems(project: string, workItemCategory: string, automatedTestName?: string, testCaseId?: number, maxCompleteDate?: Date, days?: number, workItemCount?: number): Promise<Contracts.WorkItemReference[]>;
}

export class TestResultsApi extends basem.ClientApiBase implements ITestResultsApi {
    constructor(baseUrl: string, handlers: VsoBaseInterfaces.IRequestHandler[], options?: VsoBaseInterfaces.IRequestOptions, userAgent?: string) {
        super(baseUrl, handlers, userAgent || 'node-testResults-api', options);
    }

    public static readonly RESOURCE_AREA_ID = "c83eaf52-edf3-4034-ae11-17d38f25404c";

    /**
     * @param {string} key
     */
    public async getAfdTcmEndpoint(
        key: string
        ): Promise<string> {
        if (key == null) {
            throw new TypeError('key can not be null or undefined');
        }

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
            };

            let queryValues: any = {
                key: key,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "e15c7ef5-df02-4189-9607-5d5ed9909ad2",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<string>;
                res = await this.rest.get<string>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} iterationId
     * @param {string} actionPath
     */
    public async createTestIterationResultAttachment(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        runId: number,
        testCaseResultId: number,
        iterationId: number,
        actionPath?: string
        ): Promise<Contracts.TestAttachmentReference> {
        if (iterationId == null) {
            throw new TypeError('iterationId can not be null or undefined');
        }

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                iterationId: iterationId,
                actionPath: actionPath,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     */
    public async createTestResultAttachment(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        runId: number,
        testCaseResultId: number
        ): Promise<Contracts.TestAttachmentReference> {

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} testSubResultId
     */
    public async createTestSubResultAttachment(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        runId: number,
        testCaseResultId: number,
        testSubResultId: number
        ): Promise<Contracts.TestAttachmentReference> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     */
    public async deleteTestResultAttachment(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test iteration attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     * @param {number} iterationId
     */
    public async getTestIterationAttachmentContent(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number,
        iterationId: number
        ): Promise<NodeJS.ReadableStream> {
        if (iterationId == null) {
            throw new TypeError('iterationId can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            let queryValues: any = {
                iterationId: iterationId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/octet-stream", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test iteration attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     * @param {number} iterationId
     */
    public async getTestIterationAttachmentZip(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number,
        iterationId: number
        ): Promise<NodeJS.ReadableStream> {
        if (iterationId == null) {
            throw new TypeError('iterationId can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            let queryValues: any = {
                iterationId: iterationId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/zip", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test result attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     */
    public async getTestResultAttachmentContent(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/octet-stream", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     */
    public async getTestResultAttachments(
        project: string,
        runId: number,
        testCaseResultId: number
        ): Promise<Contracts.TestAttachment[]> {

        return new Promise<Contracts.TestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachment[]>;
                res = await this.rest.get<Contracts.TestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test result attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     */
    public async getTestResultAttachmentZip(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/zip", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test sub result attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     * @param {number} testSubResultId
     */
    public async getTestSubResultAttachmentContent(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number,
        testSubResultId: number
        ): Promise<NodeJS.ReadableStream> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/octet-stream", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns attachment references for test sub result.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} testSubResultId
     */
    public async getTestSubResultAttachments(
        project: string,
        runId: number,
        testCaseResultId: number,
        testSubResultId: number
        ): Promise<Contracts.TestAttachment[]> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<Contracts.TestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachment[]>;
                res = await this.rest.get<Contracts.TestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test sub result attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} attachmentId
     * @param {number} testSubResultId
     */
    public async getTestSubResultAttachmentZip(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentId: number,
        testSubResultId: number
        ): Promise<NodeJS.ReadableStream> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId,
                attachmentId: attachmentId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "2a632e97-e014-4275-978f-8e5c4906d4b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/zip", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async createTestRunAttachment(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        runId: number
        ): Promise<Contracts.TestAttachmentReference> {

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b5731898-8206-477a-a51d-3fdf116fc6bf",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} attachmentId
     */
    public async deleteTestRunAttachment(
        project: string,
        runId: number,
        attachmentId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b5731898-8206-477a-a51d-3fdf116fc6bf",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test run attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} attachmentId
     */
    public async getTestRunAttachmentContent(
        project: string,
        runId: number,
        attachmentId: number
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b5731898-8206-477a-a51d-3fdf116fc6bf",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/octet-stream", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async getTestRunAttachments(
        project: string,
        runId: number
        ): Promise<Contracts.TestAttachment[]> {

        return new Promise<Contracts.TestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b5731898-8206-477a-a51d-3fdf116fc6bf",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachment[]>;
                res = await this.rest.get<Contracts.TestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a test run attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} attachmentId
     */
    public async getTestRunAttachmentZip(
        project: string,
        runId: number,
        attachmentId: number
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                attachmentId: attachmentId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b5731898-8206-477a-a51d-3fdf116fc6bf",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/zip", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Registers metadata for a result-level test attachment whose content has already been uploaded to dedup storage by the caller. The request carries only the attachment metadata (dedup id, size, file name, type etc) and no file bytes.
     * 
     * @param {Contracts.TestAttachmentMetadataRequestModel} attachmentMetadataRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     */
    public async createTestResultAttachmentMetadata(
        attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel,
        project: string,
        runId: number,
        testCaseResultId: number
        ): Promise<Contracts.TestAttachmentReference> {

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "7af79ea6-7ee3-4bc5-a4d4-0cfd4a107460",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentMetadataRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Registers metadata for a sub-result-level test attachment whose content has already been uploaded to dedup storage by the caller. The request carries only the attachment metadata (dedup id, size, file name, type etc) and no file bytes.
     * 
     * @param {Contracts.TestAttachmentMetadataRequestModel} attachmentMetadataRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} testSubResultId
     */
    public async createTestSubResultAttachmentMetadata(
        attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel,
        project: string,
        runId: number,
        testCaseResultId: number,
        testSubResultId: number
        ): Promise<Contracts.TestAttachmentReference> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "7af79ea6-7ee3-4bc5-a4d4-0cfd4a107460",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentMetadataRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns metadata for the result-level BlobStore-backed test attachments whose file name starts with fileNamePrefix, or the single attachment identified by attachmentId when it is supplied.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {string} attachmentType
     * @param {string} fileNamePrefix
     * @param {number} attachmentId
     * @param {boolean} fetchMetaData
     */
    public async queryTestResultAttachmentsMetadata(
        project: string,
        runId: number,
        testCaseResultId: number,
        attachmentType?: string,
        fileNamePrefix?: string,
        attachmentId?: number,
        fetchMetaData?: boolean
        ): Promise<Contracts.BlobStoreTestAttachment[]> {

        return new Promise<Contracts.BlobStoreTestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                attachmentType: attachmentType,
                fileNamePrefix: fileNamePrefix,
                attachmentId: attachmentId,
                fetchMetaData: fetchMetaData,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "7af79ea6-7ee3-4bc5-a4d4-0cfd4a107460",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.BlobStoreTestAttachment[]>;
                res = await this.rest.get<Contracts.BlobStoreTestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.BlobStoreTestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns metadata for the sub-result-level BlobStore-backed test attachments whose file name starts with fileNamePrefix, or the single attachment identified by attachmentId when it is supplied.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     * @param {number} testSubResultId
     * @param {string} attachmentType
     * @param {string} fileNamePrefix
     * @param {number} attachmentId
     * @param {boolean} fetchMetaData
     */
    public async queryTestSubResultAttachmentsMetadata(
        project: string,
        runId: number,
        testCaseResultId: number,
        testSubResultId: number,
        attachmentType?: string,
        fileNamePrefix?: string,
        attachmentId?: number,
        fetchMetaData?: boolean
        ): Promise<Contracts.BlobStoreTestAttachment[]> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<Contracts.BlobStoreTestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
                attachmentType: attachmentType,
                fileNamePrefix: fileNamePrefix,
                attachmentId: attachmentId,
                fetchMetaData: fetchMetaData,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "7af79ea6-7ee3-4bc5-a4d4-0cfd4a107460",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.BlobStoreTestAttachment[]>;
                res = await this.rest.get<Contracts.BlobStoreTestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.BlobStoreTestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Registers metadata for a run-level test attachment whose content has already been uploaded to dedup storage by the caller. The request carries only the attachment metadata (dedup id, size, file name, type etc) and no file bytes.
     * 
     * @param {Contracts.TestAttachmentMetadataRequestModel} attachmentMetadataRequestModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async createTestRunAttachmentMetadata(
        attachmentMetadataRequestModel: Contracts.TestAttachmentMetadataRequestModel,
        project: string,
        runId: number
        ): Promise<Contracts.TestAttachmentReference> {

        return new Promise<Contracts.TestAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "6fe752c4-5e6b-47cf-8898-7c55cf1ffe04",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentReference>;
                res = await this.rest.create<Contracts.TestAttachmentReference>(url, attachmentMetadataRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns metadata for the run-level BlobStore-backed test attachments whose file name starts with fileNamePrefix, or the single attachment identified by attachmentId when it is supplied. The agent uses this to enumerate BlobStore (dedup) test logs, which are not present in the classic LogStore SAS container and so cannot be listed by the agent directly.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {string} attachmentType
     * @param {string} fileNamePrefix
     * @param {number} attachmentId
     * @param {boolean} fetchMetaData
     */
    public async queryTestRunAttachmentsMetadata(
        project: string,
        runId: number,
        attachmentType?: string,
        fileNamePrefix?: string,
        attachmentId?: number,
        fetchMetaData?: boolean
        ): Promise<Contracts.BlobStoreTestAttachment[]> {

        return new Promise<Contracts.BlobStoreTestAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                attachmentType: attachmentType,
                fileNamePrefix: fileNamePrefix,
                attachmentId: attachmentId,
                fetchMetaData: fetchMetaData,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "6fe752c4-5e6b-47cf-8898-7c55cf1ffe04",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.BlobStoreTestAttachment[]>;
                res = await this.rest.get<Contracts.BlobStoreTestAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.BlobStoreTestAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Pre-flight for a direct-to-BlobStore run attachment upload: enforces publish permission and returns the dedup domain to publish to. The agent calls this before uploading any bytes.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async getTestRunAttachmentUploadDetails(
        project: string,
        runId: number
        ): Promise<Contracts.TestAttachmentUploadDetails> {

        return new Promise<Contracts.TestAttachmentUploadDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "d1e8b4a2-7c93-4f16-9a5e-3b8c0d2f6e41",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestAttachmentUploadDetails>;
                res = await this.rest.get<Contracts.TestAttachmentUploadDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     */
    public async getBugsLinkedToTestResult(
        project: string,
        runId: number,
        testCaseResultId: number
        ): Promise<Contracts.WorkItemReference[]> {

        return new Promise<Contracts.WorkItemReference[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "d8dbf98f-eb34-4f8d-8365-47972af34f29",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.WorkItemReference[]>;
                res = await this.rest.get<Contracts.WorkItemReference[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     */
    public async fetchSourceCodeCoverageReport(
        project: string,
        buildId: number
        ): Promise<Contracts.SourceViewBuildCoverage[]> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.SourceViewBuildCoverage[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "a459e10b-d703-4193-b3c1-60f2287918b3",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.SourceViewBuildCoverage[]>;
                res = await this.rest.get<Contracts.SourceViewBuildCoverage[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.SourceViewBuildCoverage,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {number} flags
     */
    public async getBuildCodeCoverage(
        project: string,
        buildId: number,
        flags: number
        ): Promise<Contracts.BuildCoverage[]> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }
        if (flags == null) {
            throw new TypeError('flags can not be null or undefined');
        }

        return new Promise<Contracts.BuildCoverage[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                flags: flags,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "9b3e1ece-c6ab-4fbb-8167-8a32a0c92216",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.BuildCoverage[]>;
                res = await this.rest.get<Contracts.BuildCoverage[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.BuildCoverage,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * http://(tfsserver):8080/tfs/DefaultCollection/_apis/test/CodeCoverage?buildId=10&deltaBuildId=9 Request: build id and delta build id (optional)
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {number} deltaBuildId
     */
    public async getCodeCoverageSummary(
        project: string,
        buildId: number,
        deltaBuildId?: number
        ): Promise<Contracts.CodeCoverageSummary> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.CodeCoverageSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                deltaBuildId: deltaBuildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "9b3e1ece-c6ab-4fbb-8167-8a32a0c92216",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.CodeCoverageSummary>;
                res = await this.rest.get<Contracts.CodeCoverageSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.CodeCoverageSummary,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * http://(tfsserver):8080/tfs/DefaultCollection/_apis/test/CodeCoverage?buildId=10 Request: Json of code coverage summary
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {Contracts.CodeCoverageData} coverageData
     */
    public async updateCodeCoverageSummary(
        project: string,
        buildId: number,
        coverageData?: Contracts.CodeCoverageData
        ): Promise<void> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "9b3e1ece-c6ab-4fbb-8167-8a32a0c92216",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, coverageData, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} flags
     */
    public async getTestRunCodeCoverage(
        project: string,
        runId: number,
        flags: number
        ): Promise<Contracts.TestRunCoverage[]> {
        if (flags == null) {
            throw new TypeError('flags can not be null or undefined');
        }

        return new Promise<Contracts.TestRunCoverage[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                flags: flags,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "5641efbc-6f9b-401a-baeb-d3da22489e5e",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRunCoverage[]>;
                res = await this.rest.get<Contracts.TestRunCoverage[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates custom test fields based on the data provided.
     * 
     * @param {Contracts.CustomTestFieldDefinition[]} newFields - NewFields is an array of type CustomTestFieldDefinition.
     * @param {string} project - Project ID or project name
     */
    public async addCustomFields(
        newFields: Contracts.CustomTestFieldDefinition[],
        project: string
        ): Promise<Contracts.CustomTestFieldDefinition[]> {

        return new Promise<Contracts.CustomTestFieldDefinition[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b67d46d8-b70e-4dcc-a98c-7f74b52ba82f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.CustomTestFieldDefinition[]>;
                res = await this.rest.create<Contracts.CustomTestFieldDefinition[]>(url, newFields, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.CustomTestFieldDefinition,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns List of custom test fields for the given custom test field scope.
     * 
     * @param {string} project - Project ID or project name
     * @param {Contracts.CustomTestFieldScope} scopeFilter - Scope of custom test fields which are to be returned.
     */
    public async queryCustomFields(
        project: string,
        scopeFilter: Contracts.CustomTestFieldScope
        ): Promise<Contracts.CustomTestFieldDefinition[]> {
        if (scopeFilter == null) {
            throw new TypeError('scopeFilter can not be null or undefined');
        }

        return new Promise<Contracts.CustomTestFieldDefinition[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                scopeFilter: scopeFilter,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b67d46d8-b70e-4dcc-a98c-7f74b52ba82f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.CustomTestFieldDefinition[]>;
                res = await this.rest.get<Contracts.CustomTestFieldDefinition[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.CustomTestFieldDefinition,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns details of the custom test field for the specified testExtensionFieldId.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} testExtensionFieldId - Custom test field id which has to be deleted.
     */
    public async deleteCustomFieldById(
        project: string,
        testExtensionFieldId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                testExtensionFieldId: testExtensionFieldId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "75653fea-8649-4e07-b296-ca20e1bb5633",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns details of the custom test field which is updated.
     * 
     * @param {Contracts.CustomTestFieldUpdateDefinition} updateCustomTestField - Custom test field which has to be updated.
     * @param {string} project - Project ID or project name
     */
    public async updateCustomField(
        updateCustomTestField: Contracts.CustomTestFieldUpdateDefinition,
        project: string
        ): Promise<Contracts.CustomTestFieldDefinition> {

        return new Promise<Contracts.CustomTestFieldDefinition>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "75653fea-8649-4e07-b296-ca20e1bb5633",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.CustomTestFieldDefinition>;
                res = await this.rest.update<Contracts.CustomTestFieldDefinition>(url, updateCustomTestField, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.CustomTestFieldDefinition,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get file coverage for the specified file
     * 
     * @param {Contracts.FileCoverageRequest} fileCoverageRequest - File details with pull request iteration context
     * @param {string} project - Project ID or project name
     */
    public async getFileLevelCodeCoverage(
        fileCoverageRequest: Contracts.FileCoverageRequest,
        project: string
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "4a6d0c46-51ca-45aa-9163-249cee3289b7",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("text/plain", apiVersion);
                resolve((await this.http.post(url, JSON.stringify(fileCoverageRequest), { "Accept": accept, "Content-Type": "application/json" })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Delete flaky test case reference IDs by branch and repository information
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repositoryId - Guid of the repository
     * @param {Contracts.BranchInfo} branchInfo - Branch information containing name and type Note: Operations on protected branches such as 'master' or 'main' are not supported.
     */
    public async deleteFlakyTestCaseRefIdsByBranch(
        project: string,
        repositoryId: string,
        branchInfo: Contracts.BranchInfo
        ): Promise<number> {
        if (branchInfo == null) {
            throw new TypeError('branchInfo can not be null or undefined');
        }

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repositoryId: repositoryId
            };

            let queryValues: any = {
                branchInfo: branchInfo,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "9a8f7d2e-5c4b-4a1e-8d3f-6b9c8e1a4f7d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.del<number>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {string} repositoryId
     * @param {Contracts.BranchInfo} branchInfo
     */
    public async getFlakyTestCaseRefIdsByBranch(
        project: string,
        repositoryId: string,
        branchInfo: Contracts.BranchInfo
        ): Promise<Contracts.TestCaseFlakinessBranchInfo[]> {
        if (branchInfo == null) {
            throw new TypeError('branchInfo can not be null or undefined');
        }

        return new Promise<Contracts.TestCaseFlakinessBranchInfo[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repositoryId: repositoryId
            };

            let queryValues: any = {
                branchInfo: branchInfo,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "9a8f7d2e-5c4b-4a1e-8d3f-6b9c8e1a4f7d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseFlakinessBranchInfo[]>;
                res = await this.rest.get<Contracts.TestCaseFlakinessBranchInfo[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseFlakinessBranchInfo,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildDefinitionId
     * @param {Date} minBuildCreatedDate
     */
    public async getFlakyTestResultsByBuildDefinitionId(
        project: string,
        buildDefinitionId: number,
        minBuildCreatedDate: Date
        ): Promise<Contracts.TestCaseResult[]> {
        if (buildDefinitionId == null) {
            throw new TypeError('buildDefinitionId can not be null or undefined');
        }
        if (minBuildCreatedDate == null) {
            throw new TypeError('minBuildCreatedDate can not be null or undefined');
        }

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildDefinitionId: buildDefinitionId,
                minBuildCreatedDate: minBuildCreatedDate,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "8ed3cf63-7153-4722-a107-c49dae996143",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async getFlakyTestResultsByTestRun(
        project: string,
        runId: number
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "31cc4b31-416f-45cd-9b45-39534279e10c",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of branches where a test case reference id has flaked
     * 
     * @param {string} project - Project ID or project name
     * @param {number} testCaseReferenceId - Reference ID of test used by test result
     */
    public async getBranchesByFlakyTestCaseRefId(
        project: string,
        testCaseReferenceId: number
        ): Promise<Contracts.TestCaseFlakinessBranchInfo> {

        return new Promise<Contracts.TestCaseFlakinessBranchInfo>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                testCaseReferenceId: testCaseReferenceId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "5cf1f5d5-a978-4192-98f9-e3099a2ddabc",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseFlakinessBranchInfo>;
                res = await this.rest.get<Contracts.TestCaseFlakinessBranchInfo>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseFlakinessBranchInfo,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.ResultsFilter} filter
     * @param {string} project - Project ID or project name
     */
    public async queryTestResultHistory(
        filter: Contracts.ResultsFilter,
        project: string
        ): Promise<Contracts.TestResultHistory> {

        return new Promise<Contracts.TestResultHistory>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "bdf7a97b-0395-4da8-9d5d-f957619327d1",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultHistory>;
                res = await this.rest.create<Contracts.TestResultHistory>(url, filter, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultHistory,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get the latest result for each requested TestCaseId. Test cases that were never executed (no result in a non-deleted run) are omitted from the response - the caller treats their absence as "never run".
     * 
     * @param {Contracts.TestCaseLatestResultsQuery} query - TestCaseLatestResultsQuery carrying the TestCaseIds to look up.
     * @param {string} project - Project ID or project name
     */
    public async getLatestTestResultsByTestCaseIds(
        query: Contracts.TestCaseLatestResultsQuery,
        project: string
        ): Promise<Contracts.TestCaseLatestResult[]> {

        return new Promise<Contracts.TestCaseLatestResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b52eda56-fbd0-43ab-9ec5-ab8aed4f084a",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseLatestResult[]>;
                res = await this.rest.create<Contracts.TestCaseLatestResult[]>(url, query, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseLatestResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get test run message logs
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - ID of the run to get.
     */
    public async getTestRunMessageLogs(
        project: string,
        runId: number
        ): Promise<Contracts.TestMessageLogDetails[]> {

        return new Promise<Contracts.TestMessageLogDetails[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "e9ab0c6a-1984-418b-87c0-ee4202318ba3",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestMessageLogDetails[]>;
                res = await this.rest.get<Contracts.TestMessageLogDetails[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestMessageLogDetails,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get summary of test results.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} pipelineId - Pipeline Id. This is same as build Id.
     * @param {string} stageName - Name of the stage. Maximum supported length for name is 256 character.
     * @param {string} phaseName - Name of the phase. Maximum supported length for name is 256 character.
     * @param {string} jobName - Matrixing in YAML generates copies of a job with different inputs in matrix. JobName is the name of those input. Maximum supported length for name is 256 character.
     * @param {Contracts.Metrics[]} metricNames
     * @param {boolean} groupByNode - Group summary for each node of the pipleine heirarchy
     */
    public async getTestPipelineMetrics(
        project: string,
        pipelineId: number,
        stageName?: string,
        phaseName?: string,
        jobName?: string,
        metricNames?: Contracts.Metrics[],
        groupByNode?: boolean
        ): Promise<Contracts.PipelineTestMetrics> {
        if (pipelineId == null) {
            throw new TypeError('pipelineId can not be null or undefined');
        }

        return new Promise<Contracts.PipelineTestMetrics>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                pipelineId: pipelineId,
                stageName: stageName,
                phaseName: phaseName,
                jobName: jobName,
                metricNames: metricNames && metricNames.join(","),
                groupByNode: groupByNode,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "65f35817-86a1-4131-b38b-3ec2d4744e53",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.PipelineTestMetrics>;
                res = await this.rest.get<Contracts.PipelineTestMetrics>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.PipelineTestMetrics,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get a summary of test results for a build. To fetch the full TestCaseResult, call Results - Get.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {string} publishContext
     * @param {string} groupBy
     * @param {string} filter
     * @param {string} orderby
     * @param {boolean} shouldIncludeResults
     * @param {boolean} queryRunSummaryForInProgress
     */
    public async getTestResultDetailsForBuild(
        project: string,
        buildId: number,
        publishContext?: string,
        groupBy?: string,
        filter?: string,
        orderby?: string,
        shouldIncludeResults?: boolean,
        queryRunSummaryForInProgress?: boolean
        ): Promise<Contracts.TestResultsDetails> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultsDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                publishContext: publishContext,
                groupBy: groupBy,
                '$filter': filter,
                '$orderby': orderby,
                shouldIncludeResults: shouldIncludeResults,
                queryRunSummaryForInProgress: queryRunSummaryForInProgress,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "a518c749-4524-45b2-a7ef-1ac009b312cd",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsDetails>;
                res = await this.rest.get<Contracts.TestResultsDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} releaseId
     * @param {number} releaseEnvId
     * @param {string} publishContext
     * @param {string} groupBy
     * @param {string} filter
     * @param {string} orderby
     * @param {boolean} shouldIncludeResults
     * @param {boolean} queryRunSummaryForInProgress
     */
    public async getTestResultDetailsForRelease(
        project: string,
        releaseId: number,
        releaseEnvId: number,
        publishContext?: string,
        groupBy?: string,
        filter?: string,
        orderby?: string,
        shouldIncludeResults?: boolean,
        queryRunSummaryForInProgress?: boolean
        ): Promise<Contracts.TestResultsDetails> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }
        if (releaseEnvId == null) {
            throw new TypeError('releaseEnvId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultsDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                releaseEnvId: releaseEnvId,
                publishContext: publishContext,
                groupBy: groupBy,
                '$filter': filter,
                '$orderby': orderby,
                shouldIncludeResults: shouldIncludeResults,
                queryRunSummaryForInProgress: queryRunSummaryForInProgress,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "19a8183a-69fb-47d7-bfbf-1b6b0d921294",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsDetails>;
                res = await this.rest.get<Contracts.TestResultsDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestResultDocument} document
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async publishTestResultDocument(
        document: Contracts.TestResultDocument,
        project: string,
        runId: number
        ): Promise<Contracts.TestResultDocument> {

        return new Promise<Contracts.TestResultDocument>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "74838649-b038-42f1-a0e7-6deb3973bf14",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultDocument>;
                res = await this.rest.create<Contracts.TestResultDocument>(url, document, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {string} publishContext
     * @param {string[]} fields
     * @param {string} continuationToken
     */
    public async getResultGroupsByBuild(
        project: string,
        buildId: number,
        publishContext: string,
        fields?: string[],
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }
        if (publishContext == null) {
            throw new TypeError('publishContext can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                publishContext: publishContext,
                fields: fields && fields.join(","),
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "e49244d1-c49f-49ad-a717-3bbaefe6a201",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} releaseId
     * @param {string} publishContext
     * @param {number} releaseEnvId
     * @param {string[]} fields
     * @param {string} continuationToken
     */
    public async getResultGroupsByRelease(
        project: string,
        releaseId: number,
        publishContext: string,
        releaseEnvId?: number,
        fields?: string[],
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }
        if (publishContext == null) {
            throw new TypeError('publishContext can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                publishContext: publishContext,
                releaseEnvId: releaseEnvId,
                fields: fields && fields.join(","),
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "3c2b6bb0-0620-434a-a5c3-26aa0fcfda15",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.FieldDetailsForTestResults>>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of test Result meta data details for corresponding testcasereferenceId
     * 
     * @param {string[]} testCaseReferenceIds - TestCaseReference Ids of the test Result to be queried, comma separated list of valid ids (limit no. of ids 200).
     * @param {string} project - Project ID or project name
     * @param {Contracts.ResultMetaDataDetails} detailsToInclude - Details to include with test results metadata. Default is None. Other values are FlakyIdentifiers.
     */
    public async queryTestResultsMetaData(
        testCaseReferenceIds: string[],
        project: string,
        detailsToInclude?: Contracts.ResultMetaDataDetails
        ): Promise<Contracts.TestResultMetaData[]> {

        return new Promise<Contracts.TestResultMetaData[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                detailsToInclude: detailsToInclude,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.4",
                    "testresults",
                    "b72ff4c0-4341-4213-ba27-f517cf341c95",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultMetaData[]>;
                res = await this.rest.create<Contracts.TestResultMetaData[]>(url, testCaseReferenceIds, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Update properties of test result meta data
     * 
     * @param {Contracts.TestResultMetaDataUpdateInput} testResultMetaDataUpdateInput - TestResultMetaData update input TestResultMetaDataUpdateInput
     * @param {string} project - Project ID or project name
     * @param {number} testCaseReferenceId - TestCaseReference Id of Test Result to be updated.
     */
    public async updateTestResultsMetaData(
        testResultMetaDataUpdateInput: Contracts.TestResultMetaDataUpdateInput,
        project: string,
        testCaseReferenceId: number
        ): Promise<Contracts.TestResultMetaData> {

        return new Promise<Contracts.TestResultMetaData>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                testCaseReferenceId: testCaseReferenceId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.4",
                    "testresults",
                    "b72ff4c0-4341-4213-ba27-f517cf341c95",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultMetaData>;
                res = await this.rest.update<Contracts.TestResultMetaData>(url, testResultMetaDataUpdateInput, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestResultsQuery} query
     * @param {string} project - Project ID or project name
     */
    public async getTestResultsByQuery(
        query: Contracts.TestResultsQuery,
        project: string
        ): Promise<Contracts.TestResultsQuery> {

        return new Promise<Contracts.TestResultsQuery>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "14033a2c-af25-4af1-9e39-8ef6900482e3",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsQuery>;
                res = await this.rest.create<Contracts.TestResultsQuery>(url, query, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsQuery,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.QueryModel} queryModel
     * @param {string} project - Project ID or project name
     * @param {boolean} includeResultDetails
     * @param {boolean} includeIterationDetails
     * @param {number} skip
     * @param {number} top
     */
    public async getTestResultsByQueryWiql(
        queryModel: Contracts.QueryModel,
        project: string,
        includeResultDetails?: boolean,
        includeIterationDetails?: boolean,
        skip?: number,
        top?: number
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                includeResultDetails: includeResultDetails,
                includeIterationDetails: includeIterationDetails,
                '$skip': skip,
                '$top': top,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "5ea78be3-2f5a-4110-8034-c27f24c62db1",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.create<Contracts.TestCaseResult[]>(url, queryModel, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestCaseResult[]} results
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async addTestResultsToTestRun(
        results: Contracts.TestCaseResult[],
        project: string,
        runId: number
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "02afa165-e79a-4d70-8f0c-2af0f35b4e07",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.create<Contracts.TestCaseResult[]>(url, results, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testResultId
     * @param {Contracts.ResultDetails} detailsToInclude
     */
    public async getTestResultById(
        project: string,
        runId: number,
        testResultId: number,
        detailsToInclude?: Contracts.ResultDetails
        ): Promise<Contracts.TestCaseResult> {

        return new Promise<Contracts.TestCaseResult>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testResultId: testResultId
            };

            let queryValues: any = {
                detailsToInclude: detailsToInclude,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "02afa165-e79a-4d70-8f0c-2af0f35b4e07",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult>;
                res = await this.rest.get<Contracts.TestCaseResult>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {Contracts.ResultDetails} detailsToInclude
     * @param {number} skip
     * @param {number} top
     * @param {Contracts.TestOutcome[]} outcomes
     * @param {boolean} newTestsOnly
     */
    public async getTestResults(
        project: string,
        runId: number,
        detailsToInclude?: Contracts.ResultDetails,
        skip?: number,
        top?: number,
        outcomes?: Contracts.TestOutcome[],
        newTestsOnly?: boolean
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                detailsToInclude: detailsToInclude,
                '$skip': skip,
                '$top': top,
                outcomes: outcomes && outcomes.join(","),
                '$newTestsOnly': newTestsOnly,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "02afa165-e79a-4d70-8f0c-2af0f35b4e07",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestCaseResult[]} results
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async updateTestResults(
        results: Contracts.TestCaseResult[],
        project: string,
        runId: number
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "02afa165-e79a-4d70-8f0c-2af0f35b4e07",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.update<Contracts.TestCaseResult[]>(url, results, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {string} publishContext
     * @param {Contracts.TestOutcome[]} outcomes
     * @param {number} top
     * @param {string} continuationToken
     */
    public async getTestResultsByBuild(
        project: string,
        buildId: number,
        publishContext?: string,
        outcomes?: Contracts.TestOutcome[],
        top?: number,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                publishContext: publishContext,
                outcomes: outcomes && outcomes.join(","),
                '$top': top,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "f48cc885-dbc4-4efc-ab19-ae8c19d1e02a",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get a list of results.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} pipelineId - Pipeline Id. This is same as build Id.
     * @param {string} stageName - Name of the stage. Maximum supported length for name is 256 character.
     * @param {string} phaseName - Name of the phase. Maximum supported length for name is 256 character.
     * @param {string} jobName - Matrixing in YAML generates copies of a job with different inputs in matrix. JobName is the name of those input. Maximum supported length for name is 256 character.
     * @param {Contracts.TestOutcome[]} outcomes - List of outcome of results
     * @param {boolean} includeAllBuildRuns - Whether to include Test Runs from from all the build runs or not.
     * @param {number} top - Maximum number of results to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestResultsByPipeline(
        customHeaders: any,
        project: string,
        pipelineId: number,
        stageName?: string,
        phaseName?: string,
        jobName?: string,
        outcomes?: Contracts.TestOutcome[],
        includeAllBuildRuns?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>> {
        if (pipelineId == null) {
            throw new TypeError('pipelineId can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                pipelineId: pipelineId,
                stageName: stageName,
                phaseName: phaseName,
                jobName: jobName,
                outcomes: outcomes && outcomes.join(","),
                includeAllBuildRuns: includeAllBuildRuns,
                '$top': top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "80169dc2-30c3-4c25-84b2-dd67d7ff1f52",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} releaseId
     * @param {number} releaseEnvid
     * @param {string} publishContext
     * @param {Contracts.TestOutcome[]} outcomes
     * @param {number} top
     * @param {string} continuationToken
     */
    public async getTestResultsByRelease(
        project: string,
        releaseId: number,
        releaseEnvid?: number,
        publishContext?: string,
        outcomes?: Contracts.TestOutcome[],
        top?: number,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                releaseEnvid: releaseEnvid,
                publishContext: publishContext,
                outcomes: outcomes && outcomes.join(","),
                '$top': top,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "3994b949-77e5-495d-8034-edf80d95b84e",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.ShallowTestCaseResult>>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get all the available groups details and for these groups get failed and aborted results.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} pipelineId - Pipeline Id. This is same as build Id.
     * @param {string} stageName - Name of the stage. Maximum supported length for name is 256 character.
     * @param {string} phaseName - Name of the phase. Maximum supported length for name is 256 character.
     * @param {string} jobName - Matrixing in YAML generates copies of a job with different inputs in matrix. JobName is the name of those input. Maximum supported length for name is 256 character.
     * @param {boolean} shouldIncludeFailedAndAbortedResults - If true, it will return Ids of failed and aborted results for each test group
     * @param {boolean} queryGroupSummaryForInProgress - If true, it will calculate summary for InProgress runs as well.
     */
    public async testResultsGroupDetails(
        project: string,
        pipelineId: number,
        stageName?: string,
        phaseName?: string,
        jobName?: string,
        shouldIncludeFailedAndAbortedResults?: boolean,
        queryGroupSummaryForInProgress?: boolean
        ): Promise<Contracts.TestResultsDetails> {
        if (pipelineId == null) {
            throw new TypeError('pipelineId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultsDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                pipelineId: pipelineId,
                stageName: stageName,
                phaseName: phaseName,
                jobName: jobName,
                shouldIncludeFailedAndAbortedResults: shouldIncludeFailedAndAbortedResults,
                queryGroupSummaryForInProgress: queryGroupSummaryForInProgress,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "f903b850-06af-4b50-a344-d7bbfb19e93b",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsDetails>;
                res = await this.rest.get<Contracts.TestResultsDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     * @param {string} publishContext
     * @param {boolean} includeFailureDetails
     * @param {Contracts.BuildReference} buildToCompare
     */
    public async queryTestResultsReportForBuild(
        project: string,
        buildId: number,
        publishContext?: string,
        includeFailureDetails?: boolean,
        buildToCompare?: Contracts.BuildReference
        ): Promise<Contracts.TestResultSummary> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                publishContext: publishContext,
                includeFailureDetails: includeFailureDetails,
                buildToCompare: buildToCompare,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "e009fa95-95a5-4ad4-9681-590043ce2423",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultSummary>;
                res = await this.rest.get<Contracts.TestResultSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultSummary,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get summary of test results.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} pipelineId - Pipeline Id. This is same as build Id.
     * @param {string} stageName - Name of the stage. Maximum supported length for name is 256 character.
     * @param {string} phaseName - Name of the phase. Maximum supported length for name is 256 character.
     * @param {string} jobName - Matrixing in YAML generates copies of a job with different inputs in matrix. JobName is the name of those input. Maximum supported length for name is 256 character.
     * @param {boolean} includeFailureDetails - If true returns failure insights
     */
    public async queryTestResultsReportForPipeline(
        project: string,
        pipelineId: number,
        stageName?: string,
        phaseName?: string,
        jobName?: string,
        includeFailureDetails?: boolean
        ): Promise<Contracts.TestResultSummary> {
        if (pipelineId == null) {
            throw new TypeError('pipelineId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                pipelineId: pipelineId,
                stageName: stageName,
                phaseName: phaseName,
                jobName: jobName,
                includeFailureDetails: includeFailureDetails,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "71f746a1-7d68-40fe-b705-9d821a73dff2",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultSummary>;
                res = await this.rest.get<Contracts.TestResultSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultSummary,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} releaseId
     * @param {number} releaseEnvId
     * @param {string} publishContext
     * @param {boolean} includeFailureDetails
     * @param {Contracts.ReleaseReference} releaseToCompare
     */
    public async queryTestResultsReportForRelease(
        project: string,
        releaseId: number,
        releaseEnvId: number,
        publishContext?: string,
        includeFailureDetails?: boolean,
        releaseToCompare?: Contracts.ReleaseReference
        ): Promise<Contracts.TestResultSummary> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }
        if (releaseEnvId == null) {
            throw new TypeError('releaseEnvId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                releaseEnvId: releaseEnvId,
                publishContext: publishContext,
                includeFailureDetails: includeFailureDetails,
                releaseToCompare: releaseToCompare,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "f10f9577-2c04-45ab-8c99-b26567a7cd55",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultSummary>;
                res = await this.rest.get<Contracts.TestResultSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultSummary,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.ReleaseReference[]} releases
     * @param {string} project - Project ID or project name
     */
    public async queryTestResultsSummaryForReleases(
        releases: Contracts.ReleaseReference[],
        project: string
        ): Promise<Contracts.TestResultSummary[]> {

        return new Promise<Contracts.TestResultSummary[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "f10f9577-2c04-45ab-8c99-b26567a7cd55",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultSummary[]>;
                res = await this.rest.create<Contracts.TestResultSummary[]>(url, releases, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultSummary,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestResultsContext} resultsContext
     * @param {string} project - Project ID or project name
     * @param {number[]} workItemIds
     */
    public async queryTestSummaryByRequirement(
        resultsContext: Contracts.TestResultsContext,
        project: string,
        workItemIds?: number[]
        ): Promise<Contracts.TestSummaryForWorkItem[]> {

        return new Promise<Contracts.TestSummaryForWorkItem[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                workItemIds: workItemIds && workItemIds.join(","),
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "3b7fd26f-c335-4e55-afc1-a588f5e2af3c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestSummaryForWorkItem[]>;
                res = await this.rest.create<Contracts.TestSummaryForWorkItem[]>(url, resultsContext, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestSummaryForWorkItem,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestResultTrendFilter} filter
     * @param {string} project - Project ID or project name
     */
    public async queryResultTrendForBuild(
        filter: Contracts.TestResultTrendFilter,
        project: string
        ): Promise<Contracts.AggregatedDataForResultTrend[]> {

        return new Promise<Contracts.AggregatedDataForResultTrend[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "0886a7ae-315a-4dba-9122-bcce93301f3a",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.AggregatedDataForResultTrend[]>;
                res = await this.rest.create<Contracts.AggregatedDataForResultTrend[]>(url, filter, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.AggregatedDataForResultTrend,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestResultTrendFilter} filter
     * @param {string} project - Project ID or project name
     */
    public async queryResultTrendForRelease(
        filter: Contracts.TestResultTrendFilter,
        project: string
        ): Promise<Contracts.AggregatedDataForResultTrend[]> {

        return new Promise<Contracts.AggregatedDataForResultTrend[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "107f23c3-359a-460a-a70c-63ee739f9f9a",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.AggregatedDataForResultTrend[]>;
                res = await this.rest.create<Contracts.AggregatedDataForResultTrend[]>(url, filter, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.AggregatedDataForResultTrend,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.RunCreateModel} testRun
     * @param {string} project - Project ID or project name
     */
    public async createTestRun(
        testRun: Contracts.RunCreateModel,
        project: string
        ): Promise<Contracts.TestRun> {

        return new Promise<Contracts.TestRun>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRun>;
                res = await this.rest.create<Contracts.TestRun>(url, testRun, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRun,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async deleteTestRun(
        project: string,
        runId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {boolean} includeDetails
     * @param {boolean} includeTags
     */
    public async getTestRunById(
        project: string,
        runId: number,
        includeDetails?: boolean,
        includeTags?: boolean
        ): Promise<Contracts.TestRun> {

        return new Promise<Contracts.TestRun>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                includeDetails: includeDetails,
                includeTags: includeTags,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRun>;
                res = await this.rest.get<Contracts.TestRun>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRun,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {string} buildUri
     * @param {string} owner
     * @param {string} tmiRunId
     * @param {number} planId
     * @param {boolean} includeRunDetails
     * @param {boolean} automated
     * @param {number} skip
     * @param {number} top
     */
    public async getTestRuns(
        project: string,
        buildUri?: string,
        owner?: string,
        tmiRunId?: string,
        planId?: number,
        includeRunDetails?: boolean,
        automated?: boolean,
        skip?: number,
        top?: number
        ): Promise<Contracts.TestRun[]> {

        return new Promise<Contracts.TestRun[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildUri: buildUri,
                owner: owner,
                tmiRunId: tmiRunId,
                planId: planId,
                includeRunDetails: includeRunDetails,
                automated: automated,
                '$skip': skip,
                '$top': top,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRun[]>;
                res = await this.rest.get<Contracts.TestRun[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRun,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Query Test Runs based on filters. Mandatory fields are minLastUpdatedDate and maxLastUpdatedDate.
     * 
     * @param {string} project - Project ID or project name
     * @param {Date} minLastUpdatedDate - Minimum Last Modified Date of run to be queried (Mandatory).
     * @param {Date} maxLastUpdatedDate - Maximum Last Modified Date of run to be queried (Mandatory, difference between min and max date can be atmost 7 days).
     * @param {Contracts.TestRunState} state - Current state of the Runs to be queried.
     * @param {number[]} planIds - Plan Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {boolean} isAutomated - Automation type of the Runs to be queried.
     * @param {Contracts.TestRunPublishContext} publishContext - PublishContext of the Runs to be queried.
     * @param {number[]} buildIds - Build Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {number[]} buildDefIds - Build Definition Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {string} branchName - Source Branch name of the Runs to be queried.
     * @param {number[]} releaseIds - Release Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {number[]} releaseDefIds - Release Definition Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {number[]} releaseEnvIds - Release Environment Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {number[]} releaseEnvDefIds - Release Environment Definition Ids of the Runs to be queried, comma separated list of valid ids.
     * @param {string} runTitle - Run Title of the Runs to be queried.
     * @param {number} top - Number of runs to be queried. Limit is 100
     * @param {Contracts.TestRunSortOrderType} sortOrder - Sort order by LastUpdated for the test runs.
     * @param {string} continuationToken - continuationToken received from previous batch or null for first batch. It is not supposed to be created (or altered, if received from last batch) by user.
     */
    public async queryTestRuns(
        project: string,
        minLastUpdatedDate: Date,
        maxLastUpdatedDate: Date,
        state?: Contracts.TestRunState,
        planIds?: number[],
        isAutomated?: boolean,
        publishContext?: Contracts.TestRunPublishContext,
        buildIds?: number[],
        buildDefIds?: number[],
        branchName?: string,
        releaseIds?: number[],
        releaseDefIds?: number[],
        releaseEnvIds?: number[],
        releaseEnvDefIds?: number[],
        runTitle?: string,
        top?: number,
        sortOrder?: Contracts.TestRunSortOrderType,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<Contracts.TestRun>> {
        if (minLastUpdatedDate == null) {
            throw new TypeError('minLastUpdatedDate can not be null or undefined');
        }
        if (maxLastUpdatedDate == null) {
            throw new TypeError('maxLastUpdatedDate can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestRun>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                minLastUpdatedDate: minLastUpdatedDate,
                maxLastUpdatedDate: maxLastUpdatedDate,
                state: state,
                planIds: planIds && planIds.join(","),
                isAutomated: isAutomated,
                publishContext: publishContext,
                buildIds: buildIds && buildIds.join(","),
                buildDefIds: buildDefIds && buildDefIds.join(","),
                branchName: branchName,
                releaseIds: releaseIds && releaseIds.join(","),
                releaseDefIds: releaseDefIds && releaseDefIds.join(","),
                releaseEnvIds: releaseEnvIds && releaseEnvIds.join(","),
                releaseEnvDefIds: releaseEnvDefIds && releaseEnvDefIds.join(","),
                runTitle: runTitle,
                '$top': top,
                '$sortOrder': sortOrder,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestRun>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestRun>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRun,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.RunUpdateModel} runUpdateModel
     * @param {string} project - Project ID or project name
     * @param {number} runId
     */
    public async updateTestRun(
        runUpdateModel: Contracts.RunUpdateModel,
        project: string,
        runId: number
        ): Promise<Contracts.TestRun> {

        return new Promise<Contracts.TestRun>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "364538f9-8062-4ce0-b024-75a0fb463f0d",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRun>;
                res = await this.rest.update<Contracts.TestRun>(url, runUpdateModel, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRun,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get test run summary, used when we want to get summary of a run by outcome. Test run should be in completed state.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - ID of the run to get.
     */
    public async getTestRunSummaryByOutcome(
        project: string,
        runId: number
        ): Promise<Contracts.TestRunStatistic> {

        return new Promise<Contracts.TestRunStatistic>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "5c6a250c-53b7-4851-990c-42a7a00c8b39",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRunStatistic>;
                res = await this.rest.get<Contracts.TestRunStatistic>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRunStatistic,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get TestResultsSettings data
     * 
     * @param {string} project - Project ID or project name
     * @param {Contracts.TestResultsSettingsType} settingsType
     */
    public async getTestResultsSettings(
        project: string,
        settingsType?: Contracts.TestResultsSettingsType
        ): Promise<Contracts.TestResultsSettings> {

        return new Promise<Contracts.TestResultsSettings>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                settingsType: settingsType,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "testresults",
                    "7319952e-e5a9-4e19-a006-84f3be8b7c68",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsSettings>;
                res = await this.rest.get<Contracts.TestResultsSettings>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsSettings,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Update project settings of test results
     * 
     * @param {Contracts.TestResultsUpdateSettings} testResultsUpdateSettings
     * @param {string} project - Project ID or project name
     */
    public async updatePipelinesTestSettings(
        testResultsUpdateSettings: Contracts.TestResultsUpdateSettings,
        project: string
        ): Promise<Contracts.TestResultsSettings> {

        return new Promise<Contracts.TestResultsSettings>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "testresults",
                    "7319952e-e5a9-4e19-a006-84f3be8b7c68",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsSettings>;
                res = await this.rest.update<Contracts.TestResultsSettings>(url, testResultsUpdateSettings, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsSettings,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Gets the list of results whose failure matches with the provided one.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - id of test run
     * @param {number} testResultId - id of test result inside a test run
     * @param {number} testSubResultId - id of subresult inside a test result
     * @param {number} top - Maximum number of results to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getSimilarTestResults(
        customHeaders: any,
        project: string,
        runId: number,
        testResultId: number,
        testSubResultId: number,
        top?: number,
        continuationToken?: String
        ): Promise<Contracts.TestCaseResult[]> {
        if (testSubResultId == null) {
            throw new TypeError('testSubResultId can not be null or undefined');
        }

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testResultId: testResultId
            };

            let queryValues: any = {
                testSubResultId: testSubResultId,
                '$top': top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "67d0a074-b255-4902-a639-e3e6de7a3de6",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get test run statistics , used when we want to get summary of a run by outcome.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - ID of the run to get.
     */
    public async getTestRunStatistics(
        project: string,
        runId: number
        ): Promise<Contracts.TestRunStatistic> {

        return new Promise<Contracts.TestRunStatistic>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "82b986e8-ca9e-4a89-b39e-f65c69bc104a",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestRunStatistic>;
                res = await this.rest.get<Contracts.TestRunStatistic>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestRunStatistic,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * <p>Gets the coverage status for the last successful build of a definition, optionally scoped to a specific branch</p>
     * 
     * @param {string} project - Project ID or project name
     * @param {string} definition - The ID or name of the definition.
     * @param {string} branchName - The branch name.
     * @param {string} label - The String to replace the default text on the left side of the badge.
     */
    public async getCoverageStatusBadge(
        project: string,
        definition: string,
        branchName?: string,
        label?: string
        ): Promise<string> {

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                definition: definition
            };

            let queryValues: any = {
                branchName: branchName,
                label: label,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "73b7c9d8-defb-4b60-b3d6-2162d60d6b13",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<string>;
                res = await this.rest.get<string>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get all the tags in a build.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId - Build ID
     */
    public async getTestTagsForBuild(
        project: string,
        buildId: number
        ): Promise<Contracts.TestTag[]> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.TestTag[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "52ee2057-4b54-41a6-a18c-ed4375a00f8d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestTag[]>;
                res = await this.rest.get<Contracts.TestTag[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get all the tags in a release.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} releaseId - Release ID
     * @param {number} releaseEnvId - Release environment ID
     */
    public async getTestTagsForRelease(
        project: string,
        releaseId: number,
        releaseEnvId: number
        ): Promise<Contracts.TestTag[]> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }
        if (releaseEnvId == null) {
            throw new TypeError('releaseEnvId can not be null or undefined');
        }

        return new Promise<Contracts.TestTag[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                releaseEnvId: releaseEnvId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "52ee2057-4b54-41a6-a18c-ed4375a00f8d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestTag[]>;
                res = await this.rest.get<Contracts.TestTag[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Update tags of a run, Tags can be Added and Deleted
     * 
     * @param {Contracts.TestTagsUpdateModel} testTagsUpdateModel - TestTagsUpdateModel
     * @param {string} project - Project ID or project name
     * @param {number} runId - RunId of the run
     */
    public async updateTestRunTags(
        testTagsUpdateModel: Contracts.TestTagsUpdateModel,
        project: string,
        runId: number
        ): Promise<Contracts.TestTag[]> {

        return new Promise<Contracts.TestTag[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "a5e2f411-2b43-45f3-989c-05b71339f5b8",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestTag[]>;
                res = await this.rest.update<Contracts.TestTag[]>(url, testTagsUpdateModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get all the tags in a build.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId - Build ID
     */
    public async getTestTagSummaryForBuild(
        project: string,
        buildId: number
        ): Promise<Contracts.TestTagSummary> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.TestTagSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "655a8f6b-fec7-4b46-b672-68b44141b498",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestTagSummary>;
                res = await this.rest.get<Contracts.TestTagSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get all the tags in a release.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} releaseId - Release ID
     * @param {number} releaseEnvId - Release environment ID
     */
    public async getTestTagSummaryForRelease(
        project: string,
        releaseId: number,
        releaseEnvId: number
        ): Promise<Contracts.TestTagSummary> {
        if (releaseId == null) {
            throw new TypeError('releaseId can not be null or undefined');
        }
        if (releaseEnvId == null) {
            throw new TypeError('releaseEnvId can not be null or undefined');
        }

        return new Promise<Contracts.TestTagSummary>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                releaseId: releaseId,
                releaseEnvId: releaseEnvId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "655a8f6b-fec7-4b46-b672-68b44141b498",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestTagSummary>;
                res = await this.rest.get<Contracts.TestTagSummary>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAgentCallbackRequest} request
     * @param {string} project - Project ID or project name
     */
    public async callbackTestAgent(
        request: Contracts.TestAgentCallbackRequest,
        project: string
        ): Promise<boolean> {

        return new Promise<boolean>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b2a36c02-9e33-424c-8717-649f90cbdeaa",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<boolean>;
                res = await this.rest.create<boolean>(url, request, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Browser-clickable entry point for the "Enhance diff coverage" link rendered in PR coverage comments. Dispatches a coverage_test_generation task to ADOAgenticService for the given pull request and redirects the user back to the pull request page.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository
     * @param {number} pullRequestId
     */
    public async enhanceCoverage(
        project: string,
        repository: string,
        pullRequestId: number
        ): Promise<void> {
        if (repository == null) {
            throw new TypeError('repository can not be null or undefined');
        }
        if (pullRequestId == null) {
            throw new TypeError('pullRequestId can not be null or undefined');
        }

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                repository: repository,
                pullRequestId: pullRequestId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "c7f4a1e9-2b83-4d6c-9e15-3a8f0b2c7d41",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.get<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns the current user's GitHub OAuth token with permission to access Copilot APIs, gated behind a feature flag.
     * 
     */
    public async getTestAgentToken(
        ): Promise<string> {

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "d6e1a4b7-3c92-4f08-a5d1-7b8e9f0c2d34",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<string>;
                res = await this.rest.get<string>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestAgentTriggerRequest} request
     * @param {string} project - Project ID or project name
     */
    public async triggerTestAgent(
        request: Contracts.TestAgentTriggerRequest,
        project: string
        ): Promise<boolean> {

        return new Promise<boolean>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "0fe0f8ca-ffdf-4d2f-9373-9aa5737f2d9e",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<boolean>;
                res = await this.rest.create<boolean>(url, request, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * OAuth callback endpoint. GitHub redirects here after user authorizes. Exchanges the authorization code for tokens and stores them in TCM StrongBox. Requires the callback URL to be registered in the GitHub OAuth App settings.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} code - The authorization code returned by GitHub after user consent
     */
    public async completeGitHubAuth(
        project: string,
        code: string
        ): Promise<string> {
        if (code == null) {
            throw new TypeError('code can not be null or undefined');
        }

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                code: code,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "b4e2d9f3-8a65-4c1a-9b7d-3e2f4d5c6b70",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<string>;
                res = await this.rest.get<string>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Generates manual test plan from a work item using AI. If the user has no valid Copilot token, returns needsAuth=true with an authUrl instead of queuing the job.
     * 
     * @param {Contracts.GenerateTestPlanFromWorkItemModel} generateTestPlanFromWorkItemModel
     * @param {string} project - Project ID or project name
     * @param {number} workItemId
     */
    public async generateTestPlanFromWorkItem(
        generateTestPlanFromWorkItemModel: Contracts.GenerateTestPlanFromWorkItemModel,
        project: string,
        workItemId: number
        ): Promise<boolean> {

        return new Promise<boolean>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                workItemId: workItemId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "57e8f3b6-4d21-48e9-9c47-f0ae728d1f9b",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<boolean>;
                res = await this.rest.create<boolean>(url, generateTestPlanFromWorkItemModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates an attachment in the LogStore for the specified buildId.
     * 
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel - Contains attachment info like stream, filename, comment, attachmentType
     * @param {string} project - Project ID or project name
     * @param {number} buildId - BuildId
     */
    public async createBuildAttachmentInLogStore(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        buildId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                buildId: buildId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "6f747e16-18c2-435a-b4fb-fa05d6845fee",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates an attachment in the LogStore for the specified runId.
     * 
     * @param {Contracts.TestAttachmentRequestModel} attachmentRequestModel - Contains attachment info like stream, filename, comment, attachmentType
     * @param {string} project - Project ID or project name
     * @param {number} runId - Test RunId
     */
    public async createTestRunLogStoreAttachment(
        attachmentRequestModel: Contracts.TestAttachmentRequestModel,
        project: string,
        runId: number
        ): Promise<Contracts.TestLogStoreAttachmentReference> {

        return new Promise<Contracts.TestLogStoreAttachmentReference>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "1026d5de-4b0b-46ae-a31f-7c59b6af51ef",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreAttachmentReference>;
                res = await this.rest.create<Contracts.TestLogStoreAttachmentReference>(url, attachmentRequestModel, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Deletes the attachment with the specified filename for the specified runId from the LogStore.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Test RunId
     * @param {string} filename - Attachment FileName
     */
    public async deleteTestRunLogStoreAttachment(
        project: string,
        runId: number,
        filename: string
        ): Promise<void> {
        if (filename == null) {
            throw new TypeError('filename can not be null or undefined');
        }

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                filename: filename,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "1026d5de-4b0b-46ae-a31f-7c59b6af51ef",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns the attachment with the specified filename for the specified runId from the LogStore.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Test RunId
     * @param {string} filename - Attachment FileName
     */
    public async getTestRunLogStoreAttachmentContent(
        project: string,
        runId: number,
        filename: string
        ): Promise<NodeJS.ReadableStream> {
        if (filename == null) {
            throw new TypeError('filename can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                filename: filename,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "1026d5de-4b0b-46ae-a31f-7c59b6af51ef",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/octet-stream", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns a list of attachments for the specified runId from the LogStore.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Test RunId
     */
    public async getTestRunLogStoreAttachments(
        project: string,
        runId: number
        ): Promise<Contracts.TestLogStoreAttachment[]> {

        return new Promise<Contracts.TestLogStoreAttachment[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "1026d5de-4b0b-46ae-a31f-7c59b6af51ef",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreAttachment[]>;
                res = await this.rest.get<Contracts.TestLogStoreAttachment[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreAttachment,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns the attachment with the specified filename for the specified runId from the LogStore.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Test RunId
     * @param {string} filename - Attachment FileName
     */
    public async getTestRunLogStoreAttachmentZip(
        project: string,
        runId: number,
        filename: string
        ): Promise<NodeJS.ReadableStream> {
        if (filename == null) {
            throw new TypeError('filename can not be null or undefined');
        }

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                filename: filename,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "1026d5de-4b0b-46ae-a31f-7c59b6af51ef",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let apiVersion: string = verData.apiVersion!;
                let accept: string = this.createAcceptHeader("application/zip", apiVersion);
                resolve((await this.http.get(url, { "Accept": accept })).message);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates a new test failure type
     * 
     * @param {Contracts.TestResultFailureTypeRequestModel} testResultFailureType
     * @param {string} project - Project ID or project name
     */
    public async createFailureType(
        testResultFailureType: Contracts.TestResultFailureTypeRequestModel,
        project: string
        ): Promise<Contracts.TestResultFailureType> {

        return new Promise<Contracts.TestResultFailureType>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "c4ac0486-830c-4a2a-9ef9-e8a1791a70fd",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultFailureType>;
                res = await this.rest.create<Contracts.TestResultFailureType>(url, testResultFailureType, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Deletes a test failure type with specified failureTypeId
     * 
     * @param {string} project - Project ID or project name
     * @param {number} failureTypeId
     */
    public async deleteFailureType(
        project: string,
        failureTypeId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                failureTypeId: failureTypeId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "c4ac0486-830c-4a2a-9ef9-e8a1791a70fd",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Returns the list of test failure types.
     * 
     * @param {string} project - Project ID or project name
     */
    public async getFailureTypes(
        project: string
        ): Promise<Contracts.TestResultFailureType[]> {

        return new Promise<Contracts.TestResultFailureType[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "c4ac0486-830c-4a2a-9ef9-e8a1791a70fd",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultFailureType[]>;
                res = await this.rest.get<Contracts.TestResultFailureType[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get history of a test method using TestHistoryQuery
     * 
     * @param {Contracts.TestHistoryQuery} filter - TestHistoryQuery to get history
     * @param {string} project - Project ID or project name
     */
    public async queryTestHistory(
        filter: Contracts.TestHistoryQuery,
        project: string
        ): Promise<Contracts.TestHistoryQuery> {

        return new Promise<Contracts.TestHistoryQuery>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "2a41bd6a-8118-4403-b74e-5ba7492aed9d",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestHistoryQuery>;
                res = await this.rest.create<Contracts.TestHistoryQuery>(url, filter, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestHistoryQuery,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of build attachments reference
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId - Id of the build to get
     * @param {Contracts.TestLogType} type - type of the attachment to get
     * @param {string} directoryPath - directory path for which attachments are needed
     * @param {string} fileNamePrefix - file name prefix to filter the list of attachment
     * @param {boolean} fetchMetaData - Default is false, set if metadata is needed
     * @param {number} top - Number of test attachments reference to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestLogsForBuild(
        customHeaders: any,
        project: string,
        buildId: number,
        type: Contracts.TestLogType,
        directoryPath?: string,
        fileNamePrefix?: string,
        fetchMetaData?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.TestLog>> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestLog>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                type: type,
                directoryPath: directoryPath,
                fileNamePrefix: fileNamePrefix,
                fetchMetaData: fetchMetaData,
                top: top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "dff8ce3a-e539-4817-a405-d968491a88f1",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestLog>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestLog>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLog,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of test result attachments reference
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run that contains the result
     * @param {number} resultId - Id of the test result
     * @param {Contracts.TestLogType} type - type of attachments to get
     * @param {string} directoryPath - directory path of attachments to get
     * @param {string} fileNamePrefix - file name prefix to filter the list of attachment
     * @param {boolean} fetchMetaData - Default is false, set if metadata is needed
     * @param {number} top - Numbe of attachments reference to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestResultLogs(
        customHeaders: any,
        project: string,
        runId: number,
        resultId: number,
        type: Contracts.TestLogType,
        directoryPath?: string,
        fileNamePrefix?: string,
        fetchMetaData?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.TestLog>> {
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestLog>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                resultId: resultId
            };

            let queryValues: any = {
                type: type,
                directoryPath: directoryPath,
                fileNamePrefix: fileNamePrefix,
                fetchMetaData: fetchMetaData,
                top: top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "714caaac-ae1e-4869-8323-9bc0f5120dbf",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestLog>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestLog>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLog,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of test subresult attachments reference
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run that contains the results
     * @param {number} resultId - Id of the test result that contains subresult
     * @param {number} subResultId - Id of the test subresult
     * @param {Contracts.TestLogType} type - type of the attachments to get
     * @param {string} directoryPath - directory path of the attachment to get
     * @param {string} fileNamePrefix - file name prefix to filter the list of attachments
     * @param {boolean} fetchMetaData - Default is false, set if metadata is needed
     * @param {number} top - Number of attachments reference to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestSubResultLogs(
        customHeaders: any,
        project: string,
        runId: number,
        resultId: number,
        subResultId: number,
        type: Contracts.TestLogType,
        directoryPath?: string,
        fileNamePrefix?: string,
        fetchMetaData?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.TestLog>> {
        if (subResultId == null) {
            throw new TypeError('subResultId can not be null or undefined');
        }
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestLog>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                resultId: resultId
            };

            let queryValues: any = {
                subResultId: subResultId,
                type: type,
                directoryPath: directoryPath,
                fileNamePrefix: fileNamePrefix,
                fetchMetaData: fetchMetaData,
                top: top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "714caaac-ae1e-4869-8323-9bc0f5120dbf",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestLog>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestLog>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLog,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get list of test run attachments reference
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run
     * @param {Contracts.TestLogType} type - type of the attachments to get
     * @param {string} directoryPath - directory path for which attachments are needed
     * @param {string} fileNamePrefix - file name prefix to filter the list of attachment
     * @param {boolean} fetchMetaData - Default is false, set if metadata is needed
     * @param {number} top - Number of attachments reference to return
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestRunLogs(
        customHeaders: any,
        project: string,
        runId: number,
        type: Contracts.TestLogType,
        directoryPath?: string,
        fileNamePrefix?: string,
        fetchMetaData?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.TestLog>> {
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestLog>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                type: type,
                directoryPath: directoryPath,
                fileNamePrefix: fileNamePrefix,
                fetchMetaData: fetchMetaData,
                top: top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "5b47b946-e875-4c9a-acdc-2a20996caebe",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestLog>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestLog>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLog,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get SAS Uri of a build attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} build - Id of the build to get
     * @param {Contracts.TestLogType} type - type of the file
     * @param {string} filePath - filePath for which sas uri is needed
     */
    public async getTestLogStoreEndpointDetailsForBuildLog(
        project: string,
        build: number,
        type: Contracts.TestLogType,
        filePath: string
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (build == null) {
            throw new TypeError('build can not be null or undefined');
        }
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }
        if (filePath == null) {
            throw new TypeError('filePath can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                build: build,
                type: type,
                filePath: filePath,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "39b09be7-f0c9-4a83-a513-9ae31b45c56f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.get<Contracts.TestLogStoreEndpointDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Create and Get sas uri of the build container
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId - Id of the build to get
     * @param {Contracts.TestLogStoreOperationType} testLogStoreOperationType - Type of operation to perform using sas uri
     */
    public async testLogStoreEndpointDetailsForBuild(
        project: string,
        buildId: number,
        testLogStoreOperationType: Contracts.TestLogStoreOperationType
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }
        if (testLogStoreOperationType == null) {
            throw new TypeError('testLogStoreOperationType can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
                testLogStoreOperationType: testLogStoreOperationType,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "39b09be7-f0c9-4a83-a513-9ae31b45c56f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.create<Contracts.TestLogStoreEndpointDetails>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get SAS Uri of a test results attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run that contains result
     * @param {number} resultId - Id of the test result whose files need to be downloaded
     * @param {Contracts.TestLogType} type - type of the file
     * @param {string} filePath - filePath for which sas uri is needed
     */
    public async getTestLogStoreEndpointDetailsForResultLog(
        project: string,
        runId: number,
        resultId: number,
        type: Contracts.TestLogType,
        filePath: string
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }
        if (filePath == null) {
            throw new TypeError('filePath can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                resultId: resultId
            };

            let queryValues: any = {
                type: type,
                filePath: filePath,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "da630b37-1236-45b5-945e-1d7bdb673850",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.get<Contracts.TestLogStoreEndpointDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get SAS Uri of a test subresults attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run that contains result
     * @param {number} resultId - Id of the test result that contains subresult
     * @param {number} subResultId - Id of the test subresult whose file sas uri is needed
     * @param {Contracts.TestLogType} type - type of the file
     * @param {string} filePath - filePath for which sas uri is needed
     */
    public async getTestLogStoreEndpointDetailsForSubResultLog(
        project: string,
        runId: number,
        resultId: number,
        subResultId: number,
        type: Contracts.TestLogType,
        filePath: string
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (subResultId == null) {
            throw new TypeError('subResultId can not be null or undefined');
        }
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }
        if (filePath == null) {
            throw new TypeError('filePath can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                resultId: resultId
            };

            let queryValues: any = {
                subResultId: subResultId,
                type: type,
                filePath: filePath,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "da630b37-1236-45b5-945e-1d7bdb673850",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.get<Contracts.TestLogStoreEndpointDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Create empty file for a result and Get Sas uri for the file
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run that contains the result
     * @param {number} resultId - Id of the test results that contains sub result
     * @param {number} subResultId - Id of the test sub result whose file sas uri is needed
     * @param {string} filePath - file path inside the sub result for which sas uri is needed
     * @param {Contracts.TestLogType} type - Type of the file for download
     */
    public async testLogStoreEndpointDetailsForResult(
        project: string,
        runId: number,
        resultId: number,
        subResultId: number,
        filePath: string,
        type: Contracts.TestLogType
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (subResultId == null) {
            throw new TypeError('subResultId can not be null or undefined');
        }
        if (filePath == null) {
            throw new TypeError('filePath can not be null or undefined');
        }
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                resultId: resultId
            };

            let queryValues: any = {
                subResultId: subResultId,
                filePath: filePath,
                type: type,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "da630b37-1236-45b5-945e-1d7bdb673850",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.create<Contracts.TestLogStoreEndpointDetails>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get SAS Uri of a test run attachment
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the test run whose file has to be downloaded
     * @param {Contracts.TestLogType} type - type of the file
     * @param {string} filePath - filePath for which sas uri is needed
     */
    public async getTestLogStoreEndpointDetailsForRunLog(
        project: string,
        runId: number,
        type: Contracts.TestLogType,
        filePath: string
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (type == null) {
            throw new TypeError('type can not be null or undefined');
        }
        if (filePath == null) {
            throw new TypeError('filePath can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                type: type,
                filePath: filePath,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "67eb3f92-6c97-4fd9-8b63-6cbdc7e526ea",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.get<Contracts.TestLogStoreEndpointDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Create empty file for a run and Get Sas uri for the file
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - Id of the run to get endpoint details
     * @param {Contracts.TestLogStoreOperationType} testLogStoreOperationType - Type of operation to perform using sas uri
     * @param {string} filePath - file path to create an empty file
     * @param {Contracts.TestLogType} type - Default is GeneralAttachment, type of empty file to be created
     */
    public async testLogStoreEndpointDetailsForRun(
        project: string,
        runId: number,
        testLogStoreOperationType: Contracts.TestLogStoreOperationType,
        filePath?: string,
        type?: Contracts.TestLogType
        ): Promise<Contracts.TestLogStoreEndpointDetails> {
        if (testLogStoreOperationType == null) {
            throw new TypeError('testLogStoreOperationType can not be null or undefined');
        }

        return new Promise<Contracts.TestLogStoreEndpointDetails>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                testLogStoreOperationType: testLogStoreOperationType,
                filePath: filePath,
                type: type,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "67eb3f92-6c97-4fd9-8b63-6cbdc7e526ea",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestLogStoreEndpointDetails>;
                res = await this.rest.create<Contracts.TestLogStoreEndpointDetails>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestLogStoreEndpointDetails,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates TestResultsSession object in TCM data store
     * 
     * @param {Contracts.TestResultsSession} session - Received session object.
     * @param {string} project - Project ID or project name
     */
    public async createTestSession(
        session: Contracts.TestResultsSession,
        project: string
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "531e61ce-580d-4962-8591-0b2942b6bf78",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.create<number>(url, session, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Retrieves TestResultsSession metadata object in TCM data store
     * 
     * @param {string} project - Project ID or project name
     * @param {number} buildId
     */
    public async getTestSession(
        project: string,
        buildId: number
        ): Promise<Contracts.TestResultsSession[]> {
        if (buildId == null) {
            throw new TypeError('buildId can not be null or undefined');
        }

        return new Promise<Contracts.TestResultsSession[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                buildId: buildId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "531e61ce-580d-4962-8591-0b2942b6bf78",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultsSession[]>;
                res = await this.rest.get<Contracts.TestResultsSession[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestResultsSession,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Retrieves TestResultsSession Layout object in TCM data store
     * 
     * @param {string} project - Project ID or project name
     * @param {string} sessionId
     */
    public async getTestSessionLayout(
        project: string,
        sessionId: string
        ): Promise<any[]> {

        return new Promise<any[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "531e61ce-580d-4962-8591-0b2942b6bf78",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<any[]>;
                res = await this.rest.get<any[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Updates Test session object associated to a sessionId
     * 
     * @param {Contracts.TestResultsSession} session - Update Session object
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - Id of TestResults session to update Test session object for.
     */
    public async updateTestSession(
        session: Contracts.TestResultsSession,
        project: string,
        sessionId: number
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "531e61ce-580d-4962-8591-0b2942b6bf78",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.update<number>(url, session, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates Session Analysis object in TCM data store for a given session
     * 
     * @param {Contracts.TestSessionAnalysis[]} analysis - Session Analysis details
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - ID of Session to add Notification
     */
    public async createAnalysis(
        analysis: Contracts.TestSessionAnalysis[],
        project: string,
        sessionId: number
        ): Promise<Contracts.AnalysisFailureGroupReturn[]> {

        return new Promise<Contracts.AnalysisFailureGroupReturn[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "c83eaf52-edf3-4034-ae11-17d38f25404c",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.AnalysisFailureGroupReturn[]>;
                res = await this.rest.create<Contracts.AnalysisFailureGroupReturn[]>(url, analysis, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates Environment object in TCM data store
     * 
     * @param {Contracts.TestSessionEnvironment[]} environments - Received Environment object.
     * @param {string} project - Project ID or project name
     */
    public async createEnvironment(
        environments: Contracts.TestSessionEnvironment[],
        project: string
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "f9c2e9e4-9c9a-4c1d-9a7d-2b4c8a6f0d5f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, environments, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * For the provided sessionId, creates environment, configuration, and machine objects in TCM data store
     * 
     * @param {Contracts.SessionEnvironmentAndMachine} sessionEnvironmentAndMachine
     * @param {string} project - Project ID or project name
     * @param {number} sessionId
     */
    public async createEnvironmentAndMachine(
        sessionEnvironmentAndMachine: Contracts.SessionEnvironmentAndMachine,
        project: string,
        sessionId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "502ab173-18a6-427a-bee1-4068126b3e9b",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, sessionEnvironmentAndMachine, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Retrieves TestResultsSession Layout object in TCM data store
     * 
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - Retrieve session object.
     */
    public async getTestSessionLayoutBySessionId(
        project: string,
        sessionId: number
        ): Promise<any[]> {

        return new Promise<any[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "815d3979-81bd-4018-94fd-62000fc43163",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<any[]>;
                res = await this.rest.get<any[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates Notification object in TCM data store for a given session
     * 
     * @param {Contracts.TestSessionNotification[]} notifications - Notification(s) to add for the specified sessionId
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - ID of Session to add Notification
     */
    public async createNotification(
        notifications: Contracts.TestSessionNotification[],
        project: string,
        sessionId: number
        ): Promise<number[]> {

        return new Promise<number[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "ebff1c56-2188-4082-9d0e-1838a396f0c8",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number[]>;
                res = await this.rest.create<number[]>(url, notifications, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Retrieves TestResultsSession Notification objects in TCM data store
     * 
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - Id of TestResults session to obtain Notifications for.
     */
    public async getSessionNotifications(
        project: string,
        sessionId: number
        ): Promise<Contracts.TestSessionNotification[]> {

        return new Promise<Contracts.TestSessionNotification[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "ebff1c56-2188-4082-9d0e-1838a396f0c8",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestSessionNotification[]>;
                res = await this.rest.get<Contracts.TestSessionNotification[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Add Test Results to test run session
     * 
     * @param {Contracts.TestCaseResult[]} results
     * @param {string} project - Project ID or project name
     * @param {number} runId - RunId of test run
     */
    public async addTestResultsToTestRunSession(
        results: Contracts.TestCaseResult[],
        project: string,
        runId: number
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "ee6d95bf-7506-4c47-8100-9fed82cdc2f7",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.create<Contracts.TestCaseResult[]>(url, results, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {Contracts.ResultDetails} detailsToInclude
     * @param {number} skip
     * @param {number} top
     * @param {Contracts.TestOutcome[]} outcomes
     * @param {boolean} newTestsOnly
     */
    public async getTestSessionResults(
        project: string,
        runId: number,
        detailsToInclude?: Contracts.ResultDetails,
        skip?: number,
        top?: number,
        outcomes?: Contracts.TestOutcome[],
        newTestsOnly?: boolean
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            let queryValues: any = {
                detailsToInclude: detailsToInclude,
                '$skip': skip,
                '$top': top,
                outcomes: outcomes && outcomes.join(","),
                '$newTestsOnly': newTestsOnly,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "ee6d95bf-7506-4c47-8100-9fed82cdc2f7",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates TestResultsMRX objects in TCM data store for existing test results
     * 
     * @param {Contracts.TestCaseResult[]} results - Results object with only test results MRX properties and existing testResultId
     * @param {string} project - Project ID or project name
     * @param {number} runId - RunId of test run
     */
    public async updateTestResultsToTestRunSession(
        results: Contracts.TestCaseResult[],
        project: string,
        runId: number
        ): Promise<number[]> {

        return new Promise<number[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "ee6d95bf-7506-4c47-8100-9fed82cdc2f7",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number[]>;
                res = await this.rest.update<number[]>(url, results, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Creates test result machines for the provided TestRunId
     * 
     * @param {Contracts.TestResultMachine[]} testResultMachines - List of machines for test results in the run
     * @param {string} project - Project ID or project name
     * @param {number} runId - ID of the TestRun to add machines for
     */
    public async createTestResultMachines(
        testResultMachines: Contracts.TestResultMachine[],
        project: string,
        runId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "6485f27f-50a7-401e-828f-a8ee90978817",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, testResultMachines, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Gets test result machines for the provided TestRunId
     * 
     * @param {string} project - Project ID or project name
     * @param {number} runId - ID of the TestRun to add machines for
     */
    public async getTestResultMachines(
        project: string,
        runId: number
        ): Promise<Contracts.TestResultMachine[]> {

        return new Promise<Contracts.TestResultMachine[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "6485f27f-50a7-401e-828f-a8ee90978817",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestResultMachine[]>;
                res = await this.rest.get<Contracts.TestResultMachine[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Gets full TestCaseResult objects with 1MRX details for the provided pipelineId
     * 
     * @param {string} project - Project ID or project name
     * @param {number} pipelineId - Pipeline Id. This is same as build Id.
     * @param {string} stageName - Name of the stage. Maximum supported length for name is 256 character.
     * @param {string} phaseName - Name of the phase. Maximum supported length for name is 256 character.
     * @param {string} jobName - Matrixing in YAML generates copies of a job with different inputs in matrix. JobName is the name of those input. Maximum supported length for name is 256 character.
     * @param {Contracts.TestOutcome[]} outcomes - List of outcome of results
     * @param {boolean} includeAllBuildRuns - Whether to include Test Runs from from all the build runs or not. Defaults to false.
     * @param {number} top - Maximum number of results to return. Defaults to 10000.
     * @param {String} continuationToken - Header to pass the continuationToken
     */
    public async getTestResultsByPipelineMRX(
        customHeaders: any,
        project: string,
        pipelineId: number,
        stageName?: string,
        phaseName?: string,
        jobName?: string,
        outcomes?: Contracts.TestOutcome[],
        includeAllBuildRuns?: boolean,
        top?: number,
        continuationToken?: String
        ): Promise<VSSInterfaces.PagedList<Contracts.TestCaseResult>> {
        if (pipelineId == null) {
            throw new TypeError('pipelineId can not be null or undefined');
        }

        return new Promise<VSSInterfaces.PagedList<Contracts.TestCaseResult>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                pipelineId: pipelineId,
                stageName: stageName,
                phaseName: phaseName,
                jobName: jobName,
                outcomes: outcomes && outcomes.join(","),
                includeAllBuildRuns: includeAllBuildRuns,
                '$top': top,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["x-ms-continuationtoken"] = "continuationToken";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "607f51d4-91a2-4ea4-a496-b3d58a7baea1",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<VSSInterfaces.PagedList<Contracts.TestCaseResult>>;
                res = await this.rest.get<VSSInterfaces.PagedList<Contracts.TestCaseResult>>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);
                if (res.headers && res.headers['x-ms-continuationtoken']) {
                    ret.continuationToken = res.headers['x-ms-continuationtoken'];
                }

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Retrieves Test runs associated to a session
     * 
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - Id of TestResults session to obtain Test Runs for.
     */
    public async getTestRunsBySessionId(
        project: string,
        sessionId: number
        ): Promise<number[]> {

        return new Promise<number[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "6efc2c12-d4bf-4e86-ae37-b502e57a84c7",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number[]>;
                res = await this.rest.get<number[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Updates Test runs associated to a session
     * 
     * @param {Contracts.TestSessionTestRun} testRunIds
     * @param {string} project - Project ID or project name
     * @param {number} sessionId - Id of TestResults session to update Test Runs for.
     */
    public async updateTestRunsBySessionId(
        testRunIds: Contracts.TestSessionTestRun,
        project: string,
        sessionId: number
        ): Promise<number[]> {

        return new Promise<number[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                sessionId: sessionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "6efc2c12-d4bf-4e86-ae37-b502e57a84c7",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number[]>;
                res = await this.rest.update<number[]>(url, testRunIds, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.TestSettings} testSettings
     * @param {string} project - Project ID or project name
     */
    public async createTestSettings(
        testSettings: Contracts.TestSettings,
        project: string
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "930bad47-f826-4099-9597-f44d0a9c735c",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.create<number>(url, testSettings, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} testSettingsId
     */
    public async deleteTestSettings(
        project: string,
        testSettingsId: number
        ): Promise<void> {
        if (testSettingsId == null) {
            throw new TypeError('testSettingsId can not be null or undefined');
        }

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                testSettingsId: testSettingsId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "930bad47-f826-4099-9597-f44d0a9c735c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.del<void>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} testSettingsId
     */
    public async getTestSettingsById(
        project: string,
        testSettingsId: number
        ): Promise<Contracts.TestSettings> {
        if (testSettingsId == null) {
            throw new TypeError('testSettingsId can not be null or undefined');
        }

        return new Promise<Contracts.TestSettings>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                testSettingsId: testSettingsId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "testresults",
                    "930bad47-f826-4099-9597-f44d0a9c735c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestSettings>;
                res = await this.rest.get<Contracts.TestSettings>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Calculate Test Weighted Score for given comman separated list of Test Runs Ids.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} runIds - Comman Separated Test Run Ids. Maximum 100 supported.
     * @param {boolean} includeAllOutcomes - Include all test results outcome for TWS Calculation. By default, false is considered
     * @param {boolean} onlyFlakyResults - Option to return only flaky test results identified as flaky. By default, true is passed
     */
    public async getTestWeightedScoreByTestRun(
        project: string,
        runIds: string,
        includeAllOutcomes?: boolean,
        onlyFlakyResults?: boolean
        ): Promise<Contracts.TestCaseResult[]> {

        return new Promise<Contracts.TestCaseResult[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runIds: runIds
            };

            let queryValues: any = {
                includeAllOutcomes: includeAllOutcomes,
                onlyFlakyResults: onlyFlakyResults,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.7",
                    "testresults",
                    "70c29939-550b-4842-9151-4a46350e7de6",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestCaseResult[]>;
                res = await this.rest.get<Contracts.TestCaseResult[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestCaseResult,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {Contracts.WorkItemToTestLinks} workItemToTestLinks
     * @param {string} project - Project ID or project name
     */
    public async addWorkItemToTestLinks(
        workItemToTestLinks: Contracts.WorkItemToTestLinks,
        project: string
        ): Promise<Contracts.WorkItemToTestLinks> {

        return new Promise<Contracts.WorkItemToTestLinks>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "4e3abe63-ca46-4fe0-98b2-363f7ec7aa5f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.WorkItemToTestLinks>;
                res = await this.rest.create<Contracts.WorkItemToTestLinks>(url, workItemToTestLinks, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.WorkItemToTestLinks,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {string} testName
     * @param {number} workItemId
     */
    public async deleteTestMethodToWorkItemLink(
        project: string,
        testName: string,
        workItemId: number
        ): Promise<boolean> {
        if (testName == null) {
            throw new TypeError('testName can not be null or undefined');
        }
        if (workItemId == null) {
            throw new TypeError('workItemId can not be null or undefined');
        }

        return new Promise<boolean>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                testName: testName,
                workItemId: workItemId,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "cbd50bd7-f7ed-4e35-b127-4408ae6bfa2c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<boolean>;
                res = await this.rest.del<boolean>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {string} testName
     */
    public async queryTestMethodLinkedWorkItems(
        project: string,
        testName: string
        ): Promise<Contracts.TestToWorkItemLinks> {
        if (testName == null) {
            throw new TypeError('testName can not be null or undefined');
        }

        return new Promise<Contracts.TestToWorkItemLinks>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                testName: testName,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "cbd50bd7-f7ed-4e35-b127-4408ae6bfa2c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.TestToWorkItemLinks>;
                res = await this.rest.create<Contracts.TestToWorkItemLinks>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              Contracts.TypeInfo.TestToWorkItemLinks,
                                              false);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * @param {string} project - Project ID or project name
     * @param {number} runId
     * @param {number} testCaseResultId
     */
    public async getTestResultWorkItemsById(
        project: string,
        runId: number,
        testCaseResultId: number
        ): Promise<Contracts.WorkItemReference[]> {

        return new Promise<Contracts.WorkItemReference[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                runId: runId,
                testCaseResultId: testCaseResultId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "3d032fd6-e7a0-468b-b105-75d206f99aad",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.WorkItemReference[]>;
                res = await this.rest.get<Contracts.WorkItemReference[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Query Test Result WorkItems based on filter
     * 
     * @param {string} project - Project ID or project name
     * @param {string} workItemCategory - can take values Microsoft.BugCategory or all(for getting all workitems)
     * @param {string} automatedTestName
     * @param {number} testCaseId
     * @param {Date} maxCompleteDate
     * @param {number} days
     * @param {number} workItemCount
     */
    public async queryTestResultWorkItems(
        project: string,
        workItemCategory: string,
        automatedTestName?: string,
        testCaseId?: number,
        maxCompleteDate?: Date,
        days?: number,
        workItemCount?: number
        ): Promise<Contracts.WorkItemReference[]> {
        if (workItemCategory == null) {
            throw new TypeError('workItemCategory can not be null or undefined');
        }

        return new Promise<Contracts.WorkItemReference[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                workItemCategory: workItemCategory,
                automatedTestName: automatedTestName,
                testCaseId: testCaseId,
                maxCompleteDate: maxCompleteDate,
                days: days,
                '$workItemCount': workItemCount,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "testresults",
                    "f7401a26-331b-44fe-a470-f7ed35138e4a",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<Contracts.WorkItemReference[]>;
                res = await this.rest.get<Contracts.WorkItemReference[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              true);

                this.extractRateLimitHeaders(res.headers, ret);
                resolve(ret);
                
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

}
