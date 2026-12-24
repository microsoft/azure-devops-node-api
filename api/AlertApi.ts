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
import AlertInterfaces = require("./interfaces/AlertInterfaces");
import VSSInterfaces = require("./interfaces/common/VSSInterfaces");

export interface IAlertApi extends basem.ClientApiBase {
    getSarifContent(submissionId: number): Promise<any>;
    createAlertExploitability(assessment: AlertInterfaces.AlertExploitabilityCreateRequest, project: string, repository: string, alertId: number): Promise<AlertInterfaces.AlertExploitability>;
    getAlertExploitabilityList(project: string, repository: string, alertId: number, top?: number, continuationToken?: string, ref?: string): Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertExploitability>>;
    getJobsForAlert(project: string, repository: string, alertId: number, top?: number, continuationToken?: string): Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertJob>>;
    getAlert(project: string, alertId: number, repository: string, ref?: string, expand?: AlertInterfaces.ExpandOption): Promise<AlertInterfaces.Alert>;
    getAlerts(project: string, repository: string, top?: number, orderBy?: string, criteria?: AlertInterfaces.SearchCriteria, expand?: AlertInterfaces.AlertListExpandOption, continuationToken?: string): Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>>;
    getAlertSarif(project: string, alertId: number, repository: string, ref?: string, expand?: AlertInterfaces.ExpandOption): Promise<string>;
    updateAlert(stateUpdate: AlertInterfaces.AlertStateUpdate, project: string, alertId: number, repository: string): Promise<AlertInterfaces.Alert>;
    getAlertsByIds(request: AlertInterfaces.AlertBatchRequest, project: string, repository: string, includeSensitiveInformation?: boolean): Promise<AlertInterfaces.Alert[]>;
    updateAlertsBatch(request: AlertInterfaces.AlertBatchStateUpdateRequest, project: string, repository: string): Promise<AlertInterfaces.Alert[]>;
    queryAlerts(criteria: AlertInterfaces.AlertMetadataQueryCriteria, project: string, repository: string, top?: number, orderBy?: string, expand?: AlertInterfaces.AlertListExpandOption, continuationToken?: string): Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>>;
    getBranches(project: string, repository: string, alertType: AlertInterfaces.AlertType, continuationToken?: string, branchNameContains?: string, top?: number, includePullRequestBranches?: boolean): Promise<AlertInterfaces.Branch[]>;
    getUxFilters(project: string, repository: string, alertType: AlertInterfaces.AlertType): Promise<AlertInterfaces.UxFilters>;
    createAutofixRequest(project: string, alertId: number, repository: string, ref: string): Promise<AlertInterfaces.AutofixRequest>;
    getAutofixRequestsByAlertId(project: string, alertId: number, repository: string, ref: string): Promise<AlertInterfaces.AutofixRequest[]>;
    autofixCallback(callbackRequest: AlertInterfaces.AutofixCallbackRequest, project: string, repository: string): Promise<void>;
    getDraftAlerts(project: string, repository: string, top?: number, orderBy?: string, continuationToken?: string, sarifSubmissionId?: number, triageState?: string, ref?: string, alertIds?: number[]): Promise<VSSInterfaces.PagedList<AlertInterfaces.DraftAlert>>;
    downloadEvidence(project: string, repository: string, evidenceId: string): Promise<NodeJS.ReadableStream>;
    uploadEvidence(customHeaders: any, contentStream: NodeJS.ReadableStream, project: string, repository: string, fileName: string): Promise<AlertInterfaces.Evidence>;
    uploadSarifToGitHub(customHeaders: any, contentStream: NodeJS.ReadableStream, project: string, hostname: string, owner: string, repo: string): Promise<string>;
    getAlertInstances(project: string, alertId: number, repository: string, ref?: string): Promise<AlertInterfaces.AlertAnalysisInstance[]>;
    createJob(body: any, project: string, repository: string): Promise<AlertInterfaces.AlertJob>;
    getJob(project: string, repository: string, jobId: string): Promise<AlertInterfaces.AlertJob>;
    updateJob(patch: any, project: string, repository: string, jobId: string): Promise<AlertInterfaces.AlertJob>;
    createLegalReview(project: string, repository: string, alertId: number, ref?: string): Promise<AlertInterfaces.LegalReview>;
    updateAlertsMetadata(alertsMetadata: AlertInterfaces.AlertMetadata[], project: string, repository: string): Promise<AlertInterfaces.AlertMetadataChange[]>;
    getAlertMetadata(project: string, alertId: number, repository: string): Promise<AlertInterfaces.AlertMetadata>;
    getAlertMetadataBatch(alertMetadataBatchRequest: AlertInterfaces.AlertMetadataBatchRequest, project: string, repository: string): Promise<AlertInterfaces.AlertMetadata[]>;
    getOrgLevelAlertsByIds(alertIds: number[]): Promise<AlertInterfaces.Alert[]>;
    deleteAllPipelineAnalyses(project: string, repository: string): Promise<void>;
    deletePipelineAnalysis(project: string, repository: string, adoPipelineId: number): Promise<void>;
    exportSarif(project: string, repository: string, alertIds: number[], branchName?: string): Promise<any>;
    uploadSarif(customHeaders: any, contentStream: NodeJS.ReadableStream, project: string, repository: string, notificationFlag?: String): Promise<number>;
    getSarif(sarifId: number): Promise<AlertInterfaces.SarifUploadStatus>;
    uploadOrgSarif(customHeaders: any, contentStream: NodeJS.ReadableStream): Promise<number>;
    getAlertAssessment(project: string, repository: string, alertId: number, alertAssessmentId: number, ref: string): Promise<AlertInterfaces.AssessmentDetail>;
    getAlertAssessments(project: string, repository: string, alertId: number, top?: number, continuationToken?: string): Promise<AlertInterfaces.AssessmentList>;
    submitTriageSignals(submission: AlertInterfaces.TriageSignalSubmissionRequest, project: string, repository: string): Promise<AlertInterfaces.TriageSignalSubmissionResponse>;
    getValidityData(project: string, repository: string, alertId: number): Promise<AlertInterfaces.ValidationRequestInfo>;
    initiateValidation(project: string, repository: string, alertId: number): Promise<AlertInterfaces.AlertValidationRequestStatus>;
}

export class AlertApi extends basem.ClientApiBase implements IAlertApi {
    constructor(baseUrl: string, handlers: VsoBaseInterfaces.IRequestHandler[], options?: VsoBaseInterfaces.IRequestOptions, userAgent?: string) {
        super(baseUrl, handlers, userAgent || 'node-Alert-api', options);
    }

    /**
     * @param {number} submissionId
     */
    public async getSarifContent(
        submissionId: number
        ): Promise<any> {

        return new Promise<any>(async (resolve, reject) => {
            let routeValues: any = {
                submissionId: submissionId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "48874bf3-1780-4327-aa75-8f403583d71f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<any>;
                res = await this.rest.get<any>(url, options);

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
     * @param {AlertInterfaces.AlertExploitabilityCreateRequest} assessment
     * @param {string} project - Project ID or project name
     * @param {string} repository
     * @param {number} alertId
     */
    public async createAlertExploitability(
        assessment: AlertInterfaces.AlertExploitabilityCreateRequest,
        project: string,
        repository: string,
        alertId: number
        ): Promise<AlertInterfaces.AlertExploitability> {

        return new Promise<AlertInterfaces.AlertExploitability>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "ea90e834-c412-481a-b097-552b9dba69b0",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertExploitability>;
                res = await this.rest.create<AlertInterfaces.AlertExploitability>(url, assessment, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertExploitability,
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
     * Gets the exploitability assessment history for an alert on a branch.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The repository name or ID.
     * @param {number} alertId - The alert ID.
     * @param {number} top - The maximum number of assessments to return.
     * @param {string} continuationToken - The continuation token from the preceding page.
     * @param {string} ref - The canonical Git ref for the branch. If omitted, the default branch is used when the alert exists there; otherwise, the latest affected branch is used.
     */
    public async getAlertExploitabilityList(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string,
        ref?: string
        ): Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertExploitability>> {

        return new Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertExploitability>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            let queryValues: any = {
                top: top,
                continuationToken: continuationToken,
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "ea90e834-c412-481a-b097-552b9dba69b0",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<AlertInterfaces.AlertExploitability>>;
                res = await this.rest.get<VSSInterfaces.PagedList<AlertInterfaces.AlertExploitability>>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertExploitability,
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
     * Get the alert jobs associated with an alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {number} alertId - The ID of the alert
     * @param {number} top - The maximum number of jobs to return
     * @param {string} continuationToken - If there are more jobs than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header. Use that token here to get the next page of jobs
     */
    public async getJobsForAlert(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertJob>> {

        return new Promise<VSSInterfaces.PagedList<AlertInterfaces.AlertJob>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            let queryValues: any = {
                top: top,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "8ac86f6f-c22d-4f11-9c3e-e03d170abb8c",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<AlertInterfaces.AlertJob>>;
                res = await this.rest.get<VSSInterfaces.PagedList<AlertInterfaces.AlertJob>>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertJob,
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
     * Get an alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - ID of alert to retrieve
     * @param {string} repository - Name or id  of a repository that alert is part of
     * @param {string} ref
     * @param {AlertInterfaces.ExpandOption} expand - Expand attributes of a secret alert. Possible values are `None` and `ValidationFingerprint`. Defaults to `None`. Be aware that if `expand` is set to `ValidationFingerprint`, the response may contain the secret in its unencrypted form. Please exercise caution when using this data.
     */
    public async getAlert(
        project: string,
        alertId: number,
        repository: string,
        ref?: string,
        expand?: AlertInterfaces.ExpandOption
        ): Promise<AlertInterfaces.Alert> {

        return new Promise<AlertInterfaces.Alert>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                alertId: alertId,
                repository: repository
            };

            let queryValues: any = {
                ref: ref,
                expand: expand,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "e21b4630-b7d2-4031-99e3-3ad328cc4a7f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Alert>;
                res = await this.rest.get<AlertInterfaces.Alert>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Get alerts for a repository
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {number} top - The maximum number of alerts to return
     * @param {string} orderBy - Must be "id" "firstSeen" "lastSeen" "fixedOn" or "severity"  Defaults to "id"
     * @param {AlertInterfaces.SearchCriteria} criteria - Options to limit the alerts returned
     * @param {AlertInterfaces.AlertListExpandOption} expand
     * @param {string} continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header.  Use that token here to get the next page of alerts
     */
    public async getAlerts(
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        criteria?: AlertInterfaces.SearchCriteria,
        expand?: AlertInterfaces.AlertListExpandOption,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>> {

        return new Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                top: top,
                orderBy: orderBy,
                criteria: criteria,
                expand: expand,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "e21b4630-b7d2-4031-99e3-3ad328cc4a7f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<AlertInterfaces.Alert>>;
                res = await this.rest.get<VSSInterfaces.PagedList<AlertInterfaces.Alert>>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Get an alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - ID of alert to retrieve
     * @param {string} repository - Name or id  of a repository that alert is part of
     * @param {string} ref
     * @param {AlertInterfaces.ExpandOption} expand - Expand attributes of a secret alert. Possible values are `None` and `ValidationFingerprint`. Defaults to `None`. Be aware that if `expand` is set to `ValidationFingerprint`, the response may contain the secret in its unencrypted form. Please exercise caution when using this data.
     */
    public async getAlertSarif(
        project: string,
        alertId: number,
        repository: string,
        ref?: string,
        expand?: AlertInterfaces.ExpandOption
        ): Promise<string> {

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                alertId: alertId,
                repository: repository
            };

            let queryValues: any = {
                ref: ref,
                expand: expand,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "e21b4630-b7d2-4031-99e3-3ad328cc4a7f",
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
     * Update the status of an alert
     * 
     * @param {AlertInterfaces.AlertStateUpdate} stateUpdate - The new status of the alert
     * @param {string} project - Project ID or project name
     * @param {number} alertId - The ID of the alert
     * @param {string} repository - The name or ID of the repository
     */
    public async updateAlert(
        stateUpdate: AlertInterfaces.AlertStateUpdate,
        project: string,
        alertId: number,
        repository: string
        ): Promise<AlertInterfaces.Alert> {

        return new Promise<AlertInterfaces.Alert>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                alertId: alertId,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "e21b4630-b7d2-4031-99e3-3ad328cc4a7f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Alert>;
                res = await this.rest.update<AlertInterfaces.Alert>(url, stateUpdate, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Get alerts by alert IDs Currently supports fetching secret alerts only.
     * 
     * @param {AlertInterfaces.AlertBatchRequest} request - Request containing alert IDs and optional alert type filter
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {boolean} includeSensitiveInformation - Applies to secret alerts only. When false (the default), the 'ValidationFingerprintJson' of each secret alert's validation fingerprints is omitted from the response. Set to true to include it; be aware that the validation fingerprint JSON may contain the unencrypted secret and other sensitive data, so exercise caution when requesting it.
     */
    public async getAlertsByIds(
        request: AlertInterfaces.AlertBatchRequest,
        project: string,
        repository: string,
        includeSensitiveInformation?: boolean
        ): Promise<AlertInterfaces.Alert[]> {

        return new Promise<AlertInterfaces.Alert[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                includeSensitiveInformation: includeSensitiveInformation,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "a1f5c6d3-1d2b-4f4c-8e2e-3c6f5b8d9a0b",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Alert[]>;
                res = await this.rest.create<AlertInterfaces.Alert[]>(url, request, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Batch update alert states.
     * 
     * @param {AlertInterfaces.AlertBatchStateUpdateRequest} request - Request containing alert state updates
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     */
    public async updateAlertsBatch(
        request: AlertInterfaces.AlertBatchStateUpdateRequest,
        project: string,
        repository: string
        ): Promise<AlertInterfaces.Alert[]> {

        return new Promise<AlertInterfaces.Alert[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "a1f5c6d3-1d2b-4f4c-8e2e-3c6f5b8d9a0b",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Alert[]>;
                res = await this.rest.update<AlertInterfaces.Alert[]>(url, request, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Query alerts for a repository by metadata type linkage.
     * 
     * @param {AlertInterfaces.AlertMetadataQueryCriteria} criteria - Metadata type filters to limit the alerts returned
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {number} top - The maximum number of alerts to return
     * @param {string} orderBy - Must be "id" "firstSeen" "lastSeen" "fixedOn" or "severity"  Defaults to "id"
     * @param {AlertInterfaces.AlertListExpandOption} expand - Options to expand the response, e.g. returning alert counts instead of alerts
     * @param {string} continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header.  Use that token here to get the next page of alerts
     */
    public async queryAlerts(
        criteria: AlertInterfaces.AlertMetadataQueryCriteria,
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        expand?: AlertInterfaces.AlertListExpandOption,
        continuationToken?: string
        ): Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>> {

        return new Promise<VSSInterfaces.PagedList<AlertInterfaces.Alert>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                top: top,
                orderBy: orderBy,
                expand: expand,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "27376df1-20e3-4bad-8164-064e92e11d39",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<AlertInterfaces.Alert>>;
                res = await this.rest.create<VSSInterfaces.PagedList<AlertInterfaces.Alert>>(url, criteria, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Returns the branches for which analysis results were submitted.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository
     * @param {AlertInterfaces.AlertType} alertType - The type of alert: Dependency Scanning (1), Secret (2), Code QL (3), etc.
     * @param {string} continuationToken - A string variable that represents the branch name and is used to fetch branches that follow it in alphabetical order.
     * @param {string} branchNameContains - A string variable used to fetch branches that contain this string anywhere in the branch name, case insensitive.
     * @param {number} top - An int variable used to return the top k branches that satisfy the search criteria.
     * @param {boolean} includePullRequestBranches - A bool variable indicating whether or not to include pull request branches.
     */
    public async getBranches(
        project: string,
        repository: string,
        alertType: AlertInterfaces.AlertType,
        continuationToken?: string,
        branchNameContains?: string,
        top?: number,
        includePullRequestBranches?: boolean
        ): Promise<AlertInterfaces.Branch[]> {
        if (alertType == null) {
            throw new TypeError('alertType can not be null or undefined');
        }

        return new Promise<AlertInterfaces.Branch[]>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Branches", 
                project: project,
                repository: repository
            };

            let queryValues: any = {
                alertType: alertType,
                continuationToken: continuationToken,
                branchNameContains: branchNameContains,
                top: top,
                includePullRequestBranches: includePullRequestBranches,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "8f90675b-f794-434d-8f2c-cfae0a11c02a",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Branch[]>;
                res = await this.rest.get<AlertInterfaces.Branch[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Branch,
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
     * @param {string} repository
     * @param {AlertInterfaces.AlertType} alertType
     */
    public async getUxFilters(
        project: string,
        repository: string,
        alertType: AlertInterfaces.AlertType
        ): Promise<AlertInterfaces.UxFilters> {
        if (alertType == null) {
            throw new TypeError('alertType can not be null or undefined');
        }

        return new Promise<AlertInterfaces.UxFilters>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
                project: project,
                repository: repository
            };

            let queryValues: any = {
                alertType: alertType,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "8f90675b-f794-434d-8f2c-cfae0a11c02a",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.UxFilters>;
                res = await this.rest.get<AlertInterfaces.UxFilters>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.UxFilters,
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
     * Create an autofix request for the specified alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - The ID of the alert to create an autofix for.
     * @param {string} repository - The name or ID of the repository.
     * @param {string} ref - The Git ref (e.g. refs/heads/feature/x) the autofix should target.
     */
    public async createAutofixRequest(
        project: string,
        alertId: number,
        repository: string,
        ref: string
        ): Promise<AlertInterfaces.AutofixRequest> {
        if (ref == null) {
            throw new TypeError('ref can not be null or undefined');
        }

        return new Promise<AlertInterfaces.AutofixRequest>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
                project: project,
                alertId: alertId,
                repository: repository
            };

            let queryValues: any = {
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "18c1939c-942a-4ff9-9ed8-b29e289095f8",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AutofixRequest>;
                res = await this.rest.create<AlertInterfaces.AutofixRequest>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AutofixRequest,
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
     * Get all autofix requests for the specified alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - The ID of the alert.
     * @param {string} repository - The name or ID of the repository.
     * @param {string} ref - The Git ref (e.g. refs/heads/feature/x) the autofix should target.
     */
    public async getAutofixRequestsByAlertId(
        project: string,
        alertId: number,
        repository: string,
        ref: string
        ): Promise<AlertInterfaces.AutofixRequest[]> {
        if (ref == null) {
            throw new TypeError('ref can not be null or undefined');
        }

        return new Promise<AlertInterfaces.AutofixRequest[]>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
                project: project,
                alertId: alertId,
                repository: repository
            };

            let queryValues: any = {
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "18c1939c-942a-4ff9-9ed8-b29e289095f8",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AutofixRequest[]>;
                res = await this.rest.get<AlertInterfaces.AutofixRequest[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AutofixRequest,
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
     * Receives a callback from the autofix pipeline with the outcome of the run. Idempotent: repeated calls for a request already in a terminal state return 200 without changes.
     * 
     * @param {AlertInterfaces.AutofixCallbackRequest} callbackRequest - The callback payload containing requestId, status, and optional pullRequestId.
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository.
     */
    public async autofixCallback(
        callbackRequest: AlertInterfaces.AutofixCallbackRequest,
        project: string,
        repository: string
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "275feef4-afa1-4a80-9574-fcba5c195cc6",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, callbackRequest, options);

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
     * Get Draft alerts for a repository.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {number} top - The maximum number of alerts to return
     * @param {string} orderBy - Must be "id", "firstSeen", "lastSeen", "fixedOn", or "severity". Defaults to "id". When triageState is provided, only "id" is supported.
     * @param {string} continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header. Use that token here to get the next page of alerts
     * @param {number} sarifSubmissionId - If provided, only return Draft AI Code alerts represented by this SARIF submission
     * @param {string} triageState - If provided, only return Draft AI Code alert-branch instances in this triage workflow state
     * @param {string} ref - If provided, only return Draft AI Code alerts found on this branch (for example "refs/heads/feature" or "feature"). When omitted, only default-branch alerts are returned unless sarifSubmissionId or triageState is provided. Returns 404 if the branch does not exist.
     * @param {number[]} alertIds - If provided, only return Draft AI Code alerts with these IDs. Requires ref. A maximum of 100 positive IDs can be provided.
     */
    public async getDraftAlerts(
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        continuationToken?: string,
        sarifSubmissionId?: number,
        triageState?: string,
        ref?: string,
        alertIds?: number[]
        ): Promise<VSSInterfaces.PagedList<AlertInterfaces.DraftAlert>> {

        return new Promise<VSSInterfaces.PagedList<AlertInterfaces.DraftAlert>>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                top: top,
                orderBy: orderBy,
                continuationToken: continuationToken,
                sarifSubmissionId: sarifSubmissionId,
                triageState: triageState,
                ref: ref,
                alertIds: alertIds && alertIds.join(","),
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "8e91b5ef-7ebb-4e1a-86b0-63874a329be0",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<VSSInterfaces.PagedList<AlertInterfaces.DraftAlert>>;
                res = await this.rest.get<VSSInterfaces.PagedList<AlertInterfaces.DraftAlert>>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.DraftAlert,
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
     * Downloads an evidence file. Either redirects (302) to a short-lived storage URL, or streams the file without file-sized buffers. Streamed responses are always application/octet-stream with attachment disposition so browsers never render them.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository
     * @param {string} evidenceId
     */
    public async downloadEvidence(
        project: string,
        repository: string,
        evidenceId: string
        ): Promise<NodeJS.ReadableStream> {

        return new Promise<NodeJS.ReadableStream>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                evidenceId: evidenceId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "9c623796-50b5-4041-9002-1fe5c9879f88",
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
     * Uploads raw application/octet-stream evidence with a required Content-Length of at most 100 MiB and a file name of at most 255 characters. Returns the evidence ID and its download URL.
     * 
     * @param {NodeJS.ReadableStream} contentStream - Content to upload
     * @param {string} project - Project ID or project name
     * @param {string} repository
     * @param {string} fileName
     */
    public async uploadEvidence(
        customHeaders: any,
        contentStream: NodeJS.ReadableStream,
        project: string,
        repository: string,
        fileName: string
        ): Promise<AlertInterfaces.Evidence> {
        if (fileName == null) {
            throw new TypeError('fileName can not be null or undefined');
        }

        return new Promise<AlertInterfaces.Evidence>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                fileName: fileName,
            };
            
            customHeaders = customHeaders || {};
            customHeaders["Content-Type"] = "application/octet-stream";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "9c623796-50b5-4041-9002-1fe5c9879f88",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                
                let options: restm.IRequestOptions = this.createRequestOptions('application/json',
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<AlertInterfaces.Evidence>;
                res = await this.rest.uploadStream<AlertInterfaces.Evidence>("POST", url, contentStream, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                resolve(ret);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Upload a SARIF to GitHub Code Scanning via a GitOps app.
     * 
     * @param {NodeJS.ReadableStream} contentStream - Content to upload
     * @param {string} project - Project ID or project name
     * @param {string} hostname - The GitHub hostname (e.g., github.com or microsoft.ghe.com)
     * @param {string} owner - The GitHub repository owner (organization or user)
     * @param {string} repo - The GitHub repository name
     */
    public async uploadSarifToGitHub(
        customHeaders: any,
        contentStream: NodeJS.ReadableStream,
        project: string,
        hostname: string,
        owner: string,
        repo: string
        ): Promise<string> {

        return new Promise<string>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                hostname: hostname,
                owner: owner,
                repo: repo
            };

            customHeaders = customHeaders || {};
            customHeaders["Content-Type"] = "application/octet-stream";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "351ec46f-fd7b-407d-b021-2782106dc189",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let options: restm.IRequestOptions = this.createRequestOptions('application/json',
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<string>;
                res = await this.rest.uploadStream<string>("POST", url, contentStream, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                resolve(ret);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get instances of an alert on a branch specified with @ref. If @ref is not provided, return instances of an alert on default branch(if the alert exist in default branch) or latest affected branch.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - ID of alert to retrieve
     * @param {string} repository - Name or id of a repository that alert is part of
     * @param {string} ref
     */
    public async getAlertInstances(
        project: string,
        alertId: number,
        repository: string,
        ref?: string
        ): Promise<AlertInterfaces.AlertAnalysisInstance[]> {

        return new Promise<AlertInterfaces.AlertAnalysisInstance[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                alertId: alertId,
                repository: repository
            };

            let queryValues: any = {
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "f451ba96-0e95-458a-8dd5-3df894770a49",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertAnalysisInstance[]>;
                res = await this.rest.get<AlertInterfaces.AlertAnalysisInstance[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertAnalysisInstance,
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
     * Create an alert job.
     * 
     * @param {any} body
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     */
    public async createJob(
        body: any,
        project: string,
        repository: string
        ): Promise<AlertInterfaces.AlertJob> {

        return new Promise<AlertInterfaces.AlertJob>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "bd8b5f61-548e-467c-8276-3982135fa3fa",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertJob>;
                res = await this.rest.create<AlertInterfaces.AlertJob>(url, body, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertJob,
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
     * Get an alert job by ID.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {string} jobId - The provider-assigned job identifier
     */
    public async getJob(
        project: string,
        repository: string,
        jobId: string
        ): Promise<AlertInterfaces.AlertJob> {

        return new Promise<AlertInterfaces.AlertJob>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                jobId: jobId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "bd8b5f61-548e-467c-8276-3982135fa3fa",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertJob>;
                res = await this.rest.get<AlertInterfaces.AlertJob>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertJob,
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
     * Update an alert job.
     * 
     * @param {any} patch - The patch describing the fields to update
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {string} jobId - The provider-assigned job identifier
     */
    public async updateJob(
        patch: any,
        project: string,
        repository: string,
        jobId: string
        ): Promise<AlertInterfaces.AlertJob> {

        return new Promise<AlertInterfaces.AlertJob>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                jobId: jobId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "bd8b5f61-548e-467c-8276-3982135fa3fa",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertJob>;
                res = await this.rest.update<AlertInterfaces.AlertJob>(url, patch, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertJob,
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
     * Create legal review. This creates the legal review associated with the alert. It include the review work item url.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - Name or id  of a repository for the legal alert
     * @param {number} alertId - Advance Security alert id of the legal alert to get the legal review
     * @param {string} ref
     */
    public async createLegalReview(
        project: string,
        repository: string,
        alertId: number,
        ref?: string
        ): Promise<AlertInterfaces.LegalReview> {
        if (alertId == null) {
            throw new TypeError('alertId can not be null or undefined');
        }

        return new Promise<AlertInterfaces.LegalReview>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                alertId: alertId,
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "65de4b84-7519-4ae8-8623-175f79b49b80",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.LegalReview>;
                res = await this.rest.create<AlertInterfaces.LegalReview>(url, null, options);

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
     * Update alert metadata associations.
     * 
     * @param {AlertInterfaces.AlertMetadata[]} alertsMetadata - A list of metadata to associate with alerts.
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository.
     */
    public async updateAlertsMetadata(
        alertsMetadata: AlertInterfaces.AlertMetadata[],
        project: string,
        repository: string
        ): Promise<AlertInterfaces.AlertMetadataChange[]> {

        return new Promise<AlertInterfaces.AlertMetadataChange[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "65de4b84-7519-4ae8-8623-175f79b49b80",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertMetadataChange[]>;
                res = await this.rest.update<AlertInterfaces.AlertMetadataChange[]>(url, alertsMetadata, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertMetadataChange,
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
     * Get an alert metadata.
     * 
     * @param {string} project - Project ID or project name
     * @param {number} alertId - ID of alert to retrieve
     * @param {string} repository - Name or id  of a repository that alert is part of
     */
    public async getAlertMetadata(
        project: string,
        alertId: number,
        repository: string
        ): Promise<AlertInterfaces.AlertMetadata> {

        return new Promise<AlertInterfaces.AlertMetadata>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                alertId: alertId,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "e3f1a69c-4f45-4b89-92a0-09ad47b6573f",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertMetadata>;
                res = await this.rest.get<AlertInterfaces.AlertMetadata>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertMetadata,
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
     * Get alerts metadata.
     * 
     * @param {AlertInterfaces.AlertMetadataBatchRequest} alertMetadataBatchRequest
     * @param {string} project - Project ID or project name
     * @param {string} repository - Name or id  of a repository that alert is part of
     */
    public async getAlertMetadataBatch(
        alertMetadataBatchRequest: AlertInterfaces.AlertMetadataBatchRequest,
        project: string,
        repository: string
        ): Promise<AlertInterfaces.AlertMetadata[]> {

        return new Promise<AlertInterfaces.AlertMetadata[]>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "1e95edda-cc13-48e1-91af-f800dc3227c8",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertMetadata[]>;
                res = await this.rest.create<AlertInterfaces.AlertMetadata[]>(url, alertMetadataBatchRequest, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertMetadata,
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
     * Get alerts by their IDs at the organization level. Only retruns alerts that the user has permission to view. Only returns alerts of sku plans that are enabled.
     * 
     * @param {number[]} alertIds - List of alert IDs to retrieve
     */
    public async getOrgLevelAlertsByIds(
        alertIds: number[]
        ): Promise<AlertInterfaces.Alert[]> {
        if (alertIds == null) {
            throw new TypeError('alertIds can not be null or undefined');
        }

        return new Promise<AlertInterfaces.Alert[]>(async (resolve, reject) => {
            let routeValues: any = {
            };

            let queryValues: any = {
                alertIds: alertIds && alertIds.join(","),
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "cb88aefa-7c92-44f9-89c9-e663e3a1e4c8",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.Alert[]>;
                res = await this.rest.get<AlertInterfaces.Alert[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.Alert,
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
     * Soft-deletes analysis data for all pipelines in a repository, cleaning up the associated Advanced Security alerts.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository.
     */
    public async deleteAllPipelineAnalyses(
        project: string,
        repository: string
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "61938bc0-d589-4659-9185-ae2c06d1183f",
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
     * Soft-deletes analysis data for a specific pipeline, cleaning up the associated Advanced Security alerts.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository.
     * @param {number} adoPipelineId - The ID of the ADO pipeline whose analysis data should be cleaned up.
     */
    public async deletePipelineAnalysis(
        project: string,
        repository: string,
        adoPipelineId: number
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                adoPipelineId: adoPipelineId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "3504fbed-f292-4ffe-82e2-799400b7f593",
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
     * Export alerts as a single SARIF file
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of a repository
     * @param {number[]} alertIds - List of alert IDs to export
     * @param {string} branchName - The branch name of the target alerts. If not specified, the default branch will be used.
     */
    public async exportSarif(
        project: string,
        repository: string,
        alertIds: number[],
        branchName?: string
        ): Promise<any> {
        if (alertIds == null) {
            throw new TypeError('alertIds can not be null or undefined');
        }

        return new Promise<any>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                alertIds: alertIds,
                branchName: branchName,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "2a141cae-a50d-4c22-b41b-13f77748d035",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<any>;
                res = await this.rest.get<any>(url, options);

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
     * Upload a Sarif containing security alerts
     * 
     * @param {NodeJS.ReadableStream} contentStream - Content to upload
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of a repository
     * @param {String} notificationFlag - Header to signal that this is a progress notification
     */
    public async uploadSarif(
        customHeaders: any,
        contentStream: NodeJS.ReadableStream,
        project: string,
        repository: string,
        notificationFlag?: String
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            customHeaders = customHeaders || {};
            customHeaders["Content-Type"] = "application/octet-stream";
            customHeaders["X-AdvSec-NotificationSarif"] = "notificationFlag";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "2a141cae-a50d-4c22-b41b-13f77748d035",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let options: restm.IRequestOptions = this.createRequestOptions('application/json',
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<number>;
                res = await this.rest.uploadStream<number>("POST", url, contentStream, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                resolve(ret);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Get the status of the Sarif processing job
     * 
     * @param {number} sarifId - Sarif ID returned when the Sarif was uploaded
     */
    public async getSarif(
        sarifId: number
        ): Promise<AlertInterfaces.SarifUploadStatus> {

        return new Promise<AlertInterfaces.SarifUploadStatus>(async (resolve, reject) => {
            let routeValues: any = {
                sarifId: sarifId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "Alert",
                    "a04689e7-0f81-48a2-8d18-40654c47494c",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.SarifUploadStatus>;
                res = await this.rest.get<AlertInterfaces.SarifUploadStatus>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.SarifUploadStatus,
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
     * Upload a Sarif file at the organization level
     * 
     * @param {NodeJS.ReadableStream} contentStream - Content to upload
     */
    public async uploadOrgSarif(
        customHeaders: any,
        contentStream: NodeJS.ReadableStream
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
            };

            customHeaders = customHeaders || {};
            customHeaders["Content-Type"] = "application/octet-stream";

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.2",
                    "Alert",
                    "a04689e7-0f81-48a2-8d18-40654c47494c",
                    routeValues);

                let url: string = verData.requestUrl!;
                
                let options: restm.IRequestOptions = this.createRequestOptions('application/json',
                                                                                verData.apiVersion);
                options.additionalHeaders = customHeaders;

                let res: restm.IRestResponse<number>;
                res = await this.rest.uploadStream<number>("POST", url, contentStream, options);

                let ret = this.formatResponse(res.result,
                                              null,
                                              false);

                resolve(ret);
            }
            catch (err) {
                this.extractRateLimitHeaders(err?.responseHeaders, err);
                reject(err);
            }
        });
    }

    /**
     * Gets the full triage assessment from one provider (for example SIFT, Argus or LLM) for an alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The repository name or ID.
     * @param {number} alertId - The alert ID.
     * @param {number} alertAssessmentId - The service-generated assessment ID returned by the list operation.
     * @param {string} ref - The canonical Git ref for the branch that holds the assessment.
     */
    public async getAlertAssessment(
        project: string,
        repository: string,
        alertId: number,
        alertAssessmentId: number,
        ref: string
        ): Promise<AlertInterfaces.AssessmentDetail> {
        if (ref == null) {
            throw new TypeError('ref can not be null or undefined');
        }

        return new Promise<AlertInterfaces.AssessmentDetail>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId,
                alertAssessmentId: alertAssessmentId
            };

            let queryValues: any = {
                ref: ref,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "627cd4ec-19ee-4cd8-af10-e56351fdd3f6",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AssessmentDetail>;
                res = await this.rest.get<AlertInterfaces.AssessmentDetail>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AssessmentDetail,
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
     * Lists the triage assessments stored for an alert, newest first. Use a returned alert assessment ID and Git ref to get the full assessment.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The repository name or ID.
     * @param {number} alertId - The alert ID.
     * @param {number} top - The maximum number of assessments to return. Defaults to 50; the maximum is 200.
     * @param {string} continuationToken - The token from the "x-ms-continuationtoken" header of the preceding page.
     */
    public async getAlertAssessments(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string
        ): Promise<AlertInterfaces.AssessmentList> {

        return new Promise<AlertInterfaces.AssessmentList>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            let queryValues: any = {
                top: top,
                continuationToken: continuationToken,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "627cd4ec-19ee-4cd8-af10-e56351fdd3f6",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AssessmentList>;
                res = await this.rest.get<AlertInterfaces.AssessmentList>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AssessmentList,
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
     * Durably admits a batch of provider-neutral triage assessments.
     * 
     * @param {AlertInterfaces.TriageSignalSubmissionRequest} submission - The triage signal submission to admit.
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository.
     */
    public async submitTriageSignals(
        submission: AlertInterfaces.TriageSignalSubmissionRequest,
        project: string,
        repository: string
        ): Promise<AlertInterfaces.TriageSignalSubmissionResponse> {

        return new Promise<AlertInterfaces.TriageSignalSubmissionResponse>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "9e073baf-8ccb-4f3d-baed-4c7a46398970",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.TriageSignalSubmissionResponse>;
                res = await this.rest.create<AlertInterfaces.TriageSignalSubmissionResponse>(url, submission, options);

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
     * Get the validity details for an alert.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of a repository
     * @param {number} alertId - The ID of the alert
     */
    public async getValidityData(
        project: string,
        repository: string,
        alertId: number
        ): Promise<AlertInterfaces.ValidationRequestInfo> {

        return new Promise<AlertInterfaces.ValidationRequestInfo>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "2e022520-3508-4b5f-9855-acb954d673ba",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.ValidationRequestInfo>;
                res = await this.rest.get<AlertInterfaces.ValidationRequestInfo>(url, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.ValidationRequestInfo,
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
     * Initiate the validation process for a given alert
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of a repository
     * @param {number} alertId - The ID of the alert
     */
    public async initiateValidation(
        project: string,
        repository: string,
        alertId: number
        ): Promise<AlertInterfaces.AlertValidationRequestStatus> {

        return new Promise<AlertInterfaces.AlertValidationRequestStatus>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository,
                alertId: alertId
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Alert",
                    "2e022520-3508-4b5f-9855-acb954d673ba",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<AlertInterfaces.AlertValidationRequestStatus>;
                res = await this.rest.create<AlertInterfaces.AlertValidationRequestStatus>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              AlertInterfaces.TypeInfo.AlertValidationRequestStatus,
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

}
