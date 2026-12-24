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
import ManagementInterfaces = require("./interfaces/ManagementInterfaces");

export interface IManagementApi extends basem.ClientApiBase {
    getAdvancedSecurityAgentPoolSelection(): Promise<ManagementInterfaces.AgentPoolDetails>;
    updateAdvancedSecurityAgentPoolSelection(agentPoolName: string): Promise<ManagementInterfaces.AgentPoolDetails>;
    cancelCodeQLJobs(): Promise<number>;
    getCodeQLJobCount(): Promise<number>;
    getCodeQLSchedule(): Promise<ManagementInterfaces.CodeQLScheduleDetails>;
    updateCodeQLSchedule(scheduleDayOfWeek: number): Promise<ManagementInterfaces.CodeQLScheduleDetails>;
    getCodeQLScheduleLegacy(): Promise<ManagementInterfaces.CodeQLScheduleDetails>;
    updateCodeQLScheduleLegacy(scheduleDayOfWeek: number): Promise<ManagementInterfaces.CodeQLScheduleDetails>;
    createBillingSnapshot2(meterUsage: ManagementInterfaces.MeterUsageForPlan, plan: ManagementInterfaces.Plan): Promise<void>;
    getBillableCommitterDetails2(plan: ManagementInterfaces.Plan, billingDate?: Date): Promise<ManagementInterfaces.BillableCommitterDetails[]>;
    getLastMeterUsage2(plan: ManagementInterfaces.Plan): Promise<ManagementInterfaces.MeterUsageForPlan>;
    getMeterUsage2(plan: ManagementInterfaces.Plan, billingDate?: Date): Promise<ManagementInterfaces.MeterUsageForPlan>;
    getOrgEnablementStatus2(includeAllProperties?: boolean): Promise<ManagementInterfaces.OrgEnablementSettings>;
    updateOrgEnablementStatus2(orgEnablementSettings: ManagementInterfaces.OrgEnablementSettings): Promise<void>;
    getEstimatedBillablePushersDetailsForOrg2(plan?: ManagementInterfaces.Plan): Promise<ManagementInterfaces.MeterUsageEstimate>;
    getProjectEnablementStatus2(project: string, includeAllProperties?: boolean): Promise<ManagementInterfaces.ProjectEnablementSettings>;
    updateProjectEnablementStatus2(projectEnablementSettings: ManagementInterfaces.ProjectEnablementSettings, project: string): Promise<void>;
    getEstimatedBillablePushersDetailsForProject2(project: string, plan?: ManagementInterfaces.Plan): Promise<ManagementInterfaces.MeterUsageEstimate>;
    getRepoEnablementStatus2(project: string, repository: string, includeAllProperties?: boolean): Promise<ManagementInterfaces.RepoEnablementSettings>;
    updateRepoAdvSecEnablementStatus2(repoEnablementSettings: ManagementInterfaces.RepoEnablementSettings, project: string, repository: string): Promise<void>;
    getEstimatedBillableCommittersDetailsForRepo2(project: string, repository: string, plan?: ManagementInterfaces.Plan): Promise<ManagementInterfaces.MeterUsageEstimate>;
}

export class ManagementApi extends basem.ClientApiBase implements IManagementApi {
    constructor(baseUrl: string, handlers: VsoBaseInterfaces.IRequestHandler[], options?: VsoBaseInterfaces.IRequestOptions, userAgent?: string) {
        super(baseUrl, handlers, userAgent || 'node-Management-api', options);
    }

    /**
     * Base URL for getting All Available Agent Pools + Currently Selected Agent Pool This is a read-only operation that does not require manage permissions.
     * 
     */
    public async getAdvancedSecurityAgentPoolSelection(
        ): Promise<ManagementInterfaces.AgentPoolDetails> {

        return new Promise<ManagementInterfaces.AgentPoolDetails>(async (resolve, reject) => {
            let routeValues: any = {
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "7fee76d5-b2bb-43b7-b446-3d7900e8a9ad",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.AgentPoolDetails>;
                res = await this.rest.get<ManagementInterfaces.AgentPoolDetails>(url, options);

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
     * Updates Agent Pool Registry Value For the Selected Agent Pool This automatically uses the underlying http client for agent pools to validate that the user has permissions to use that pool
     * 
     * @param {string} agentPoolName
     */
    public async updateAdvancedSecurityAgentPoolSelection(
        agentPoolName: string
        ): Promise<ManagementInterfaces.AgentPoolDetails> {

        return new Promise<ManagementInterfaces.AgentPoolDetails>(async (resolve, reject) => {
            let routeValues: any = {
                agentPoolName: agentPoolName
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "7fee76d5-b2bb-43b7-b446-3d7900e8a9ad",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.AgentPoolDetails>;
                res = await this.rest.create<ManagementInterfaces.AgentPoolDetails>(url, null, options);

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
     * Cancels all running and queued CodeQL jobs and in-flight Dynamic Pipeline runs for the organization.
     * 
     */
    public async cancelCodeQLJobs(
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Cancel", 
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "10d89672-e618-4a23-bf53-58bea3890952",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.create<number>(url, null, options);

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
     * Gets the count of running and queued CodeQL jobs and in-flight Dynamic Pipeline runs for the organization.
     * 
     */
    public async getCodeQLJobCount(
        ): Promise<number> {

        return new Promise<number>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Count", 
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "10d89672-e618-4a23-bf53-58bea3890952",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<number>;
                res = await this.rest.get<number>(url, options);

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
     * Gets the current CodeQL default setup schedule configuration for the organization.
     * 
     */
    public async getCodeQLSchedule(
        ): Promise<ManagementInterfaces.CodeQLScheduleDetails> {

        return new Promise<ManagementInterfaces.CodeQLScheduleDetails>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Schedule", 
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "10d89672-e618-4a23-bf53-58bea3890952",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.CodeQLScheduleDetails>;
                res = await this.rest.get<ManagementInterfaces.CodeQLScheduleDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.CodeQLScheduleDetails,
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
     * Sets the day of the week when the CodeQL default setup scan should run for the organization.
     * 
     * @param {number} scheduleDayOfWeek - Day of week as an integer: 0=Sunday, 1=Monday, ..., 6=Saturday.
     */
    public async updateCodeQLSchedule(
        scheduleDayOfWeek: number
        ): Promise<ManagementInterfaces.CodeQLScheduleDetails> {

        return new Promise<ManagementInterfaces.CodeQLScheduleDetails>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Schedule", 
                scheduleDayOfWeek: scheduleDayOfWeek
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "10d89672-e618-4a23-bf53-58bea3890952",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.CodeQLScheduleDetails>;
                res = await this.rest.create<ManagementInterfaces.CodeQLScheduleDetails>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.CodeQLScheduleDetails,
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
     * Gets the current CodeQL default setup schedule configuration for the organization.
     * 
     */
    public async getCodeQLScheduleLegacy(
        ): Promise<ManagementInterfaces.CodeQLScheduleDetails> {

        return new Promise<ManagementInterfaces.CodeQLScheduleDetails>(async (resolve, reject) => {
            let routeValues: any = {
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "0869a410-16f5-4d74-9686-8d816f2011e2",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.CodeQLScheduleDetails>;
                res = await this.rest.get<ManagementInterfaces.CodeQLScheduleDetails>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.CodeQLScheduleDetails,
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
     * Sets the day of the week when the CodeQL default setup scan should run for the organization.
     * 
     * @param {number} scheduleDayOfWeek - Day of week as an integer: 0=Sunday, 1=Monday, ..., 6=Saturday.
     */
    public async updateCodeQLScheduleLegacy(
        scheduleDayOfWeek: number
        ): Promise<ManagementInterfaces.CodeQLScheduleDetails> {

        return new Promise<ManagementInterfaces.CodeQLScheduleDetails>(async (resolve, reject) => {
            let routeValues: any = {
                scheduleDayOfWeek: scheduleDayOfWeek
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.1",
                    "Management",
                    "0869a410-16f5-4d74-9686-8d816f2011e2",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.CodeQLScheduleDetails>;
                res = await this.rest.create<ManagementInterfaces.CodeQLScheduleDetails>(url, null, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.CodeQLScheduleDetails,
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
     * During multi-org billing computation in primary scale unit(EUS21), this API is used to create billing snapshot for a specific org. Primary scale unit will call this API for each org in different scsle units to create billing snapshot. Data will be stored in the org specific partition DB -> billing snapshot table. This is needed as customers will fetch billing data from their org specific partition DB.
     * 
     * @param {ManagementInterfaces.MeterUsageForPlan} meterUsage
     * @param {ManagementInterfaces.Plan} plan
     */
    public async createBillingSnapshot2(
        meterUsage: ManagementInterfaces.MeterUsageForPlan,
        plan: ManagementInterfaces.Plan
        ): Promise<void> {
        if (plan == null) {
            throw new TypeError('plan can not be null or undefined');
        }

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
            };

            let queryValues: any = {
                plan: plan,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "e58d8091-3d07-48b1-9527-7d6295fd4081",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.create<void>(url, meterUsage, options);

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
     * Get all billable committers details, including those not matched with a VSID.
     * 
     * @param {ManagementInterfaces.Plan} plan - The plan to query. Plans supported: CodeSecurity and SecretProtection. This is a mandatory parameter.
     * @param {Date} billingDate - The date to query, or if not provided, today
     */
    public async getBillableCommitterDetails2(
        plan: ManagementInterfaces.Plan,
        billingDate?: Date
        ): Promise<ManagementInterfaces.BillableCommitterDetails[]> {
        if (plan == null) {
            throw new TypeError('plan can not be null or undefined');
        }

        return new Promise<ManagementInterfaces.BillableCommitterDetails[]>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Details", 
            };

            let queryValues: any = {
                plan: plan,
                billingDate: billingDate,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "e58d8091-3d07-48b1-9527-7d6295fd4081",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.BillableCommitterDetails[]>;
                res = await this.rest.get<ManagementInterfaces.BillableCommitterDetails[]>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.BillableCommitterDetails,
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
     * @param {ManagementInterfaces.Plan} plan
     */
    public async getLastMeterUsage2(
        plan: ManagementInterfaces.Plan
        ): Promise<ManagementInterfaces.MeterUsageForPlan> {
        if (plan == null) {
            throw new TypeError('plan can not be null or undefined');
        }

        return new Promise<ManagementInterfaces.MeterUsageForPlan>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Last", 
            };

            let queryValues: any = {
                plan: plan,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "e58d8091-3d07-48b1-9527-7d6295fd4081",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.MeterUsageForPlan>;
                res = await this.rest.get<ManagementInterfaces.MeterUsageForPlan>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.MeterUsageForPlan,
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
     * Get commiters used when calculating billing information.
     * 
     * @param {ManagementInterfaces.Plan} plan - The plan to query. Plans supported: CodeSecurity and SecretProtection. This is a mandatory parameter.
     * @param {Date} billingDate - The date to query, or if not provided, today
     */
    public async getMeterUsage2(
        plan: ManagementInterfaces.Plan,
        billingDate?: Date
        ): Promise<ManagementInterfaces.MeterUsageForPlan> {
        if (plan == null) {
            throw new TypeError('plan can not be null or undefined');
        }

        return new Promise<ManagementInterfaces.MeterUsageForPlan>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
            };

            let queryValues: any = {
                plan: plan,
                billingDate: billingDate,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "e58d8091-3d07-48b1-9527-7d6295fd4081",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.MeterUsageForPlan>;
                res = await this.rest.get<ManagementInterfaces.MeterUsageForPlan>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.MeterUsageForPlan,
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
     * Get the current status of Advanced Security for the organization
     * 
     * @param {boolean} includeAllProperties - When true, also determine if pushes are blocked if they contain secrets
     */
    public async getOrgEnablementStatus2(
        includeAllProperties?: boolean
        ): Promise<ManagementInterfaces.OrgEnablementSettings> {

        return new Promise<ManagementInterfaces.OrgEnablementSettings>(async (resolve, reject) => {
            let routeValues: any = {
            };

            let queryValues: any = {
                includeAllProperties: includeAllProperties,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "d0c0450f-8882-46f4-a5a8-e48fea3095b0",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.OrgEnablementSettings>;
                res = await this.rest.get<ManagementInterfaces.OrgEnablementSettings>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.OrgEnablementSettings,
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
     * Update the status of Advanced Security for the organization
     * 
     * @param {ManagementInterfaces.OrgEnablementSettings} orgEnablementSettings - The new status
     */
    public async updateOrgEnablementStatus2(
        orgEnablementSettings: ManagementInterfaces.OrgEnablementSettings
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "d0c0450f-8882-46f4-a5a8-e48fea3095b0",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.update<void>(url, orgEnablementSettings, options);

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
     * Estimate the pushers that would be added to the customer's usage if Advanced Security was enabled for this organization.
     * 
     * @param {ManagementInterfaces.Plan} plan - The plan to query.
     */
    public async getEstimatedBillablePushersDetailsForOrg2(
        plan?: ManagementInterfaces.Plan
        ): Promise<ManagementInterfaces.MeterUsageEstimate> {

        return new Promise<ManagementInterfaces.MeterUsageEstimate>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
            };

            let queryValues: any = {
                plan: plan,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "10a9e9c3-89bf-4312-92ed-139ddbcd2e28",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.MeterUsageEstimate>;
                res = await this.rest.get<ManagementInterfaces.MeterUsageEstimate>(url, options);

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
     * Get the current status of Advanced Security for a project
     * 
     * @param {string} project - Project ID or project name
     * @param {boolean} includeAllProperties - When true, also determine if pushes are blocked if they contain secrets
     */
    public async getProjectEnablementStatus2(
        project: string,
        includeAllProperties?: boolean
        ): Promise<ManagementInterfaces.ProjectEnablementSettings> {

        return new Promise<ManagementInterfaces.ProjectEnablementSettings>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            let queryValues: any = {
                includeAllProperties: includeAllProperties,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "6b9a4b47-5f2d-40f3-8286-b0152079074d",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.ProjectEnablementSettings>;
                res = await this.rest.get<ManagementInterfaces.ProjectEnablementSettings>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.ProjectEnablementSettings,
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
     * Update the status of Advanced Security for the project
     * 
     * @param {ManagementInterfaces.ProjectEnablementSettings} projectEnablementSettings - The new status
     * @param {string} project - Project ID or project name
     */
    public async updateProjectEnablementStatus2(
        projectEnablementSettings: ManagementInterfaces.ProjectEnablementSettings,
        project: string
        ): Promise<void> {

        return new Promise<void>(async (resolve, reject) => {
            let routeValues: any = {
                project: project
            };

            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "6b9a4b47-5f2d-40f3-8286-b0152079074d",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.update<void>(url, projectEnablementSettings, options);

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
     * Estimate the pushers that would be added to the customer's usage if Advanced Security was enabled for this project.
     * 
     * @param {string} project - Project ID or project name
     * @param {ManagementInterfaces.Plan} plan
     */
    public async getEstimatedBillablePushersDetailsForProject2(
        project: string,
        plan?: ManagementInterfaces.Plan
        ): Promise<ManagementInterfaces.MeterUsageEstimate> {

        return new Promise<ManagementInterfaces.MeterUsageEstimate>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
                project: project
            };

            let queryValues: any = {
                plan: plan,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "bf09cb40-ecf4-4496-8cf7-9ec60c64fd3e",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.MeterUsageEstimate>;
                res = await this.rest.get<ManagementInterfaces.MeterUsageEstimate>(url, options);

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
     * Determines if Code Security, Secret Protection, and their features are enabled for the repository.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {boolean} includeAllProperties - When true, will also determine if pushes are blocked when secrets are detected
     */
    public async getRepoEnablementStatus2(
        project: string,
        repository: string,
        includeAllProperties?: boolean
        ): Promise<ManagementInterfaces.RepoEnablementSettings> {

        return new Promise<ManagementInterfaces.RepoEnablementSettings>(async (resolve, reject) => {
            let routeValues: any = {
                project: project,
                repository: repository
            };

            let queryValues: any = {
                includeAllProperties: includeAllProperties,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "d11a1c2b-b904-43dc-b970-bf42486262db",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.RepoEnablementSettings>;
                res = await this.rest.get<ManagementInterfaces.RepoEnablementSettings>(url, options);

                let ret = this.formatResponse(res.result,
                                              ManagementInterfaces.TypeInfo.RepoEnablementSettings,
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
     * Update the enablement status of Code Security and Secret Protection, along with their respective features, for a given repository.
     * 
     * @param {ManagementInterfaces.RepoEnablementSettings} repoEnablementSettings - new status
     * @param {string} project - Project ID or project name
     * @param {string} repository - Name or ID of the repository
     */
    public async updateRepoAdvSecEnablementStatus2(
        repoEnablementSettings: ManagementInterfaces.RepoEnablementSettings,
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
                    "7.2-preview.3",
                    "Management",
                    "d11a1c2b-b904-43dc-b970-bf42486262db",
                    routeValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<void>;
                res = await this.rest.update<void>(url, repoEnablementSettings, options);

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
     * Estimate the pushers that would be added to the customer's usage if Advanced Security was enabled for this repository.
     * 
     * @param {string} project - Project ID or project name
     * @param {string} repository - The name or ID of the repository
     * @param {ManagementInterfaces.Plan} plan - The plan to query.
     */
    public async getEstimatedBillableCommittersDetailsForRepo2(
        project: string,
        repository: string,
        plan?: ManagementInterfaces.Plan
        ): Promise<ManagementInterfaces.MeterUsageEstimate> {

        return new Promise<ManagementInterfaces.MeterUsageEstimate>(async (resolve, reject) => {
            let routeValues: any = {
                action: "Default", 
                project: project,
                repository: repository
            };

            let queryValues: any = {
                plan: plan,
            };
            
            try {
                let verData: vsom.ClientVersioningData = await this.vsoClient.getVersioningData(
                    "7.2-preview.3",
                    "Management",
                    "b60f1ebf-ae77-4557-bd7f-ae3d5598dd1f",
                    routeValues,
                    queryValues);

                let url: string = verData.requestUrl!;
                let options: restm.IRequestOptions = this.createRequestOptions('application/json', 
                                                                                verData.apiVersion);

                let res: restm.IRestResponse<ManagementInterfaces.MeterUsageEstimate>;
                res = await this.rest.get<ManagementInterfaces.MeterUsageEstimate>(url, options);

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

}
