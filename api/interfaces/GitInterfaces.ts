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

import PolicyInterfaces = require("../interfaces/PolicyInterfaces");
import TfsCoreInterfaces = require("../interfaces/CoreInterfaces");
import VSSInterfaces = require("../interfaces/common/VSSInterfaces");


export interface AdvSecEnablementOptions {
    /**
     * Enforces secret scanning job for a repo where AdvSec is already enabled.
     */
    forceRepoSecretScanning?: boolean;
}

export interface AdvSecEnablementStatus {
    /**
     * Enabled by VSID
     */
    changedById?: string;
    /**
     * Enabled changed on datetime
     */
    changedOnDate?: Date;
    /**
     * True if Dependabot is enabled for the repository, false if it is disabled.
     */
    dependabotEnabled?: boolean;
    /**
     * True if Dependency Scanning injection is enabled for the repository, false if it is disabled.
     */
    dependencyScanningInjectionEnabled?: boolean;
    /**
     * Enabled status 0 disabled, 1 enabled, Null never explicitly set, always whatever project is, ya this should probably be an enum somewhere
     */
    enabled?: boolean;
    /**
     * ProjectId
     */
    projectId?: string;
    /**
     * RepositoryId
     */
    repositoryId?: string;
}

export interface AdvSecEnablementUpdate {
    /**
     * New Dependabot status.
     */
    newDependabotStatus?: boolean;
    /**
     * New Dependency Scanning injection enablement status.
     */
    newDependencyScanningInjectionEnablementStatus?: boolean;
    /**
     * New status
     */
    newStatus?: boolean;
    /**
     * Options that can be added during enablement (i.e. force secret scanning job to run)
     */
    options?: AdvSecEnablementOptions;
    /**
     * ProjectId
     */
    projectId?: string;
    /**
     * RepositoryId Actual RepositoryId to Modify or Magic Repository Id "FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF" for ALL Repositories for that project
     */
    repositoryId?: string;
}

export interface AssociatedWorkItem {
    assignedTo?: string;
    /**
     * Id of associated the work item.
     */
    id?: number;
    state?: string;
    title?: string;
    /**
     * REST Url of the work item.
     */
    url?: string;
    webUrl?: string;
    workItemType?: string;
}

export interface AsyncGitOperationNotification {
    operationId?: number;
}

export interface AsyncRefOperationCommitLevelEventNotification extends AsyncGitOperationNotification {
    commitId?: string;
}

export interface AsyncRefOperationCompletedNotification extends AsyncGitOperationNotification {
    newRefName?: string;
}

export interface AsyncRefOperationConflictNotification extends AsyncRefOperationCommitLevelEventNotification {
}

export interface AsyncRefOperationGeneralFailureNotification extends AsyncGitOperationNotification {
}

export interface AsyncRefOperationProgressNotification extends AsyncRefOperationCommitLevelEventNotification {
    progress?: number;
}

export interface AsyncRefOperationTimeoutNotification extends AsyncGitOperationNotification {
}

/**
 * Meta data for a file attached to an artifact.
 */
export interface Attachment {
    /**
     * Links to other related objects.
     */
    _links?: any;
    /**
     * The person that uploaded this attachment.
     */
    author?: VSSInterfaces.IdentityRef;
    /**
     * Content hash of on-disk representation of file content. Its calculated by the server by using SHA1 hash function.
     */
    contentHash?: string;
    /**
     * The time the attachment was uploaded.
     */
    createdDate?: Date;
    /**
     * The description of the attachment.
     */
    description?: string;
    /**
     * The display name of the attachment. Can't be null or empty.
     */
    displayName?: string;
    /**
     * Id of the attachment.
     */
    id?: number;
    /**
     * Extended properties.
     */
    properties?: any;
    /**
     * The url to download the content of the attachment.
     */
    url?: string;
}

/**
 * Real time event (SignalR) for an auto-complete update on a pull request
 */
export interface AutoCompleteUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Used by AdvSec to return billable committers.
 */
export interface BillableCommitter {
    /**
     * RepositoryId commit was pushed to.
     */
    repoId?: string;
    /**
     * Visual Studio ID /Team Foundation ID
     */
    vSID?: string;
}

export interface BillableCommitterDetail extends BillableCommitter {
    /**
     * ID (SHA-1) of the commit.
     */
    commitId?: string;
    /**
     * Committer email address after parsing.
     */
    committerEmail?: string;
    /**
     * Time reported by the commit.
     */
    commitTime?: Date;
    /**
     * DisplayName of the Pusher.
     */
    displayName?: string;
    /**
     * MailNickName of the Pusher.
     */
    mailNickName?: string;
    /**
     * Project Id commit was pushed to.
     */
    projectId?: string;
    /**
     * Project name commit was pushed to.
     */
    projectName?: string;
    /**
     * Time of the push that contained the commit.
     */
    pushedTime?: Date;
    /**
     * Pusher Id for the push.
     */
    pusherId?: string;
    /**
     * Push Id that contained the commit.
     */
    pushId?: number;
    /**
     * Repository name commit was pushed to.
     */
    repoName?: string;
    /**
     * SamAccountName of the Pusher.
     */
    samAccountName?: string;
}

/**
 * Used by AdvSec to estimate billable pushers for a Host or Project.
 */
export interface BillablePusher {
    /**
     * ProjectId that was pushed to.
     */
    projectId?: string;
    /**
     * RepositoryId that was pushed to.
     */
    repoId?: string;
    /**
     * Visual Studio ID /Team Foundation ID
     */
    vSID?: string;
}

/**
 * Real time event (SignalR) for a source/target branch update on a pull request
 */
export interface BranchUpdatedEvent extends RealTimePullRequestEvent {
    /**
     * If true, the source branch of the pull request was updated
     */
    isSourceUpdate?: boolean;
}

export interface Change<T> {
    /**
     * The type of change that was made to the item.
     */
    changeType?: VersionControlChangeType;
    /**
     * Current version.
     */
    item?: T;
    /**
     * Content of the item after the change.
     */
    newContent?: ItemContent;
    /**
     * Path of the item on the server.
     */
    sourceServerItem?: string;
    /**
     * URL to retrieve the item.
     */
    url?: string;
}

export interface ChangeCountDictionary {
}

export interface ChangeList<T> {
    allChangesIncluded?: boolean;
    changeCounts?: { [key: number] : number; };
    changes?: Change<T>[];
    comment?: string;
    commentTruncated?: boolean;
    creationDate?: Date;
    notes?: CheckinNote[];
    owner?: string;
    ownerDisplayName?: string;
    ownerId?: string;
    sortDate?: Date;
    version?: string;
}

/**
 * Criteria used in a search for change lists
 */
export interface ChangeListSearchCriteria {
    /**
     * If provided, a version descriptor to compare against base
     */
    compareVersion?: string;
    /**
     * If true, don't include delete history entries
     */
    excludeDeletes?: boolean;
    /**
     * Whether or not to follow renames for the given item being queried
     */
    followRenames?: boolean;
    /**
     * If provided, only include history entries created after this date (string)
     */
    fromDate?: string;
    /**
     * If provided, a version descriptor for the earliest change list to include
     */
    fromVersion?: string;
    /**
     * Path of item to search under. If the itemPaths memebr is used then it will take precedence over this.
     */
    itemPath?: string;
    /**
     * List of item paths to search under. If this member is used then itemPath will be ignored.
     */
    itemPaths?: string[];
    /**
     * Version of the items to search
     */
    itemVersion?: string;
    /**
     * Number of results to skip (used when clicking more...)
     */
    skip?: number;
    /**
     * If provided, only include history entries created before this date (string)
     */
    toDate?: string;
    /**
     * If provided, the maximum number of history entries to return
     */
    top?: number;
    /**
     * If provided, a version descriptor for the latest change list to include
     */
    toVersion?: string;
    /**
     * Alias or display name of user who made the changes
     */
    user?: string;
}

export interface CheckinNote {
    name?: string;
    value?: string;
}

/**
 * Represents a comment which is one of potentially many in a comment thread.
 */
export interface Comment {
    /**
     * Links to other related objects.
     */
    _links?: any;
    /**
     * The author of the comment.
     */
    author?: VSSInterfaces.IdentityRef;
    /**
     * The comment type at the time of creation.
     */
    commentType?: CommentType;
    /**
     * The comment content.
     */
    content?: string;
    /**
     * The comment ID. IDs start at 1 and are unique to a pull request.
     */
    id?: number;
    /**
     * Whether or not this comment was soft-deleted.
     */
    isDeleted?: boolean;
    /**
     * The date the comment's content was last updated.
     */
    lastContentUpdatedDate?: Date;
    /**
     * The date the comment was last updated.
     */
    lastUpdatedDate?: Date;
    /**
     * The ID of the parent comment. This is used for replies.
     */
    parentCommentId?: number;
    /**
     * The date the comment was first published.
     */
    publishedDate?: Date;
    /**
     * A list of the users who have liked this comment.
     */
    usersLiked?: VSSInterfaces.IdentityRef[];
}

/**
 * Comment iteration context is used to identify which diff was being viewed when the thread was created.
 */
export interface CommentIterationContext {
    /**
     * The iteration of the file on the left side of the diff when the thread was created. If this value is equal to SecondComparingIteration, then this version is the common commit between the source and target branches of the pull request.
     */
    firstComparingIteration?: number;
    /**
     * The iteration of the file on the right side of the diff when the thread was created.
     */
    secondComparingIteration?: number;
}

export interface CommentPosition {
    /**
     * The line number of a thread's position. Starts at 1.
     */
    line?: number;
    /**
     * The character offset of a thread's position inside of a line. Starts at 1.
     */
    offset?: number;
}

/**
 * Represents a comment thread of a pull request. A thread contains meta data about the file it was left on along with one or more comments (an initial comment and the subsequent replies).
 */
export interface CommentThread {
    /**
     * Links to other related objects.
     */
    _links?: any;
    /**
     * A list of the comments.
     */
    comments?: Comment[];
    /**
     * The comment thread id.
     */
    id?: number;
    /**
     * Set of identities related to this thread
     */
    identities?: { [key: string] : VSSInterfaces.IdentityRef; };
    /**
     * Specify if the thread is deleted which happens when all comments are deleted.
     */
    isDeleted?: boolean;
    /**
     * The time this thread was last updated.
     */
    lastUpdatedDate?: Date;
    /**
     * Optional properties associated with the thread as a collection of key-value pairs.
     */
    properties?: any;
    /**
     * The time this thread was published.
     */
    publishedDate?: Date;
    /**
     * The status of the comment thread.
     */
    status?: CommentThreadStatus;
    /**
     * Specify thread context such as position in left/right file.
     */
    threadContext?: CommentThreadContext;
}

export interface CommentThreadContext {
    /**
     * File path relative to the root of the repository. It's up to the client to use any path format.
     */
    filePath?: string;
    /**
     * Position of last character of the thread's span in left file.
     */
    leftFileEnd?: CommentPosition;
    /**
     * Position of first character of the thread's span in left file.
     */
    leftFileStart?: CommentPosition;
    /**
     * Position of last character of the thread's span in right file.
     */
    rightFileEnd?: CommentPosition;
    /**
     * Position of first character of the thread's span in right file.
     */
    rightFileStart?: CommentPosition;
}

/**
 * The status of a comment thread.
 */
export enum CommentThreadStatus {
    /**
     * The thread status is unknown.
     */
    Unknown = 0,
    /**
     * The thread status is active.
     */
    Active = 1,
    /**
     * The thread status is resolved as fixed.
     */
    Fixed = 2,
    /**
     * The thread status is resolved as won't fix.
     */
    WontFix = 3,
    /**
     * The thread status is closed.
     */
    Closed = 4,
    /**
     * The thread status is resolved as by design.
     */
    ByDesign = 5,
    /**
     * The thread status is pending.
     */
    Pending = 6,
}

/**
 * Comment tracking criteria is used to identify which iteration context the thread has been tracked to (if any) along with some detail about the original position and filename.
 */
export interface CommentTrackingCriteria {
    /**
     * The iteration of the file on the left side of the diff that the thread will be tracked to. Threads were tracked if this is greater than 0.
     */
    firstComparingIteration?: number;
    /**
     * Original filepath the thread was created on before tracking. This will be different than the current thread filepath if the file in question was renamed in a later iteration.
     */
    origFilePath?: string;
    /**
     * Original position of last character of the thread's span in left file.
     */
    origLeftFileEnd?: CommentPosition;
    /**
     * Original position of first character of the thread's span in left file.
     */
    origLeftFileStart?: CommentPosition;
    /**
     * Original position of last character of the thread's span in right file.
     */
    origRightFileEnd?: CommentPosition;
    /**
     * Original position of first character of the thread's span in right file.
     */
    origRightFileStart?: CommentPosition;
    /**
     * The iteration of the file on the right side of the diff that the thread will be tracked to. Threads were tracked if this is greater than 0.
     */
    secondComparingIteration?: number;
}

/**
 * The type of a comment.
 */
export enum CommentType {
    /**
     * The comment type is not known.
     */
    Unknown = 0,
    /**
     * This is a regular user comment.
     */
    Text = 1,
    /**
     * The comment comes as a result of a code change.
     */
    CodeChange = 2,
    /**
     * The comment represents a system message.
     */
    System = 3,
}

/**
 * Real time event (SignalR) for a completion errors on a pull request
 */
export interface CompletionErrorsEvent extends RealTimePullRequestEvent {
    /**
     * The error message associated with the completion error
     */
    errorMessage?: string;
}

/**
 * Request to create an Enterprise Live Migration.
 */
export interface CreateMigrationRequest {
    /**
     * Optional name of the agent pool to run the migration pipeline. When not specified, the pool is determined by region.
     */
    agentPoolName?: string;
    /**
     * Optional configuration options for the migration. See ElmConfigOptions.
     */
    configOptions?: ElmConfigOptions;
    /**
     * GitHub token (Device Flow or PAT with read:org scope) proving the identity of the migration owner.
     */
    gitHubUserToken?: string;
    /**
     * Optional. The ID of a GitHub Enterprise service connection to use for pipeline rewiring. May be supplied at create time or attached later via PUT /pipelines. Required at create time when EnableAutoDiscoverPipelines is opted in: a create request that enables auto-discovery without a pipeline service connection is rejected with HTTP 400.
     */
    pipelineServiceConnectionId?: string;
    /**
     * The UTC date/time representing when the cutover is to occur.
     */
    scheduledCutoverDate?: Date;
    /**
     * Optional. The set of pre-migration validation policies to skip.
     */
    skipValidation?: SkipValidationPolicy;
    /**
     * URL identifying the destination respository of migration.
     */
    targetRepository: string;
    /**
     * True if the migration should only perform pre-migration validation.
     */
    validateOnly?: boolean;
}

/**
 * A failed or blocked resource from the GitHub migration, mapped back to ADO context.
 */
export interface CutoverReviewItem {
    /**
     * The error message from GitHub for this failed resource, if any.
     */
    error?: string;
    /**
     * The full URL to the ADO pull request.
     */
    pullRequestUrl?: string;
    /**
     * The node state: failed, blocked, or pending.
     */
    state?: string;
    /**
     * The resource type (e.g. pull_request, pull_request_comment).
     */
    type?: string;
}

/**
 * Response from the GetCutoverReview API containing failed and blocked resource details.
 */
export interface CutoverReviewResponse {
    blockedCount?: number;
    failedCount?: number;
    pendingCount?: number;
    requiresPipelineVerificationAcknowledgment?: boolean;
    totalUnprocessedCount?: number;
    unprocessedItems?: CutoverReviewItem[];
}

/**
 * Real time event (SignalR) for a discussions update on a pull request
 */
export interface DiscussionsUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Strongly-typed configuration options for an Enterprise Live Migration. Sent on <c>CreateMigrationRequest.ConfigOptions</c> and echoed back on <c>Migration.ConfigOptions</c>. All members are optional so the contract can grow additively.
 */
export interface ElmConfigOptions {
    /**
     * Enable auto-discovery of pipelines for the repository. When unset (default), pipelines must be submitted manually via the POST /pipelines API.
     */
    enableAutoDiscoverPipelines?: boolean;
    /**
     * Opt in to automatic Azure Boards GitHub connection provisioning on cutover. Disabled by default.
     */
    enableBoardsGitHubConnection?: boolean;
    /**
     * When <c>true</c>, branch policies will not be migrated to GitHub rulesets during cutover.
     */
    skipBranchPolicyMigration?: boolean;
    /**
     * When <c>true</c>, the source ADO repository will not be set to read-only (maintenance mode) during cutover.
     */
    skipSourceRepoLockdown?: boolean;
    /**
     * Pre-migration validation policies to skip. Only honored when the <c>Git.EnterpriseLiveMigration.EnableConfigOptionsSkipValidation</c> feature flag is on; when honored, overwrites the legacy top-level <c>CreateMigrationRequest.SkipValidation</c> bitmask.
     */
    skipValidation?: ElmSkipValidationOptions;
}

/**
 * Configuration flags for an Enterprise Live Migration. Bits 16-30, allocated downward from 30. Bits 0-15 are reserved for SkipValidationPolicy -- both share the same DB column.
 */
export enum ElmMigrationOption {
    /**
     * Default configuration.
     */
    None = 0,
    /**
     * When set, the sync job auto-discovers pipelines for the repository. When unset (default), the user must manually submit pipelines via the POST /pipelines API. Pipelines already in the config file are processed normally regardless.
     */
    EnableAutoDiscoverPipelines = 1073741824,
}

/**
 * Named-boolean form of <c>SkipValidationPolicy</c>. Setting a property to <c>true</c> tells the server to skip that pre-migration validation.
 */
export interface ElmSkipValidationOptions {
    activePullRequestCount?: boolean;
    agentPoolExists?: boolean;
    /**
     * When <c>true</c>, all validation policies are skipped. Equivalent to setting every other property to <c>true</c>. Never echoed back on responses — only the individual policy properties are populated.
     */
    all?: boolean;
    maxFileSize?: boolean;
    maxPullRequestSize?: boolean;
    maxPushPackSize?: boolean;
    maxReferenceNameLength?: boolean;
    pullRequestDeltaSize?: boolean;
    /**
     * Deprecated. Git LFS migration is supported, so this option has no effect. Retained for compatibility with existing requests and persisted migrations.
     */
    sourceRepositoryContainsLfsObjects?: boolean;
    targetRepositoryDoesNotExist?: boolean;
}

export interface FileContentMetadata {
    contentType?: string;
    encoding?: number;
    extension?: string;
    fileName?: string;
    isBinary?: boolean;
    isImage?: boolean;
    vsLink?: string;
}

/**
 * Provides properties that describe file differences
 */
export interface FileDiff {
    /**
     * The collection of line diff blocks
     */
    lineDiffBlocks?: LineDiffBlock[];
    /**
     * Original path of item if different from current path.
     */
    originalPath?: string;
    /**
     * Current path of item
     */
    path?: string;
}

/**
 * Provides properties that describe detailed file differences including line content
 */
export interface FileDiffDetail {
    /**
     * The type of change (add, delete, rename, edit, etc.)
     */
    changeType?: VersionControlChangeType;
    /**
     * Whether the item is a folder.
     */
    isFolder?: boolean;
    /**
     * Whether the item has the Linux executable bit set.
     */
    isLinuxExecutable?: boolean;
    /**
     * Whether the item is a symbolic link.
     */
    isSymbolicLink?: boolean;
    /**
     * The collection of detailed line diff blocks
     */
    lineDiffBlocks?: LineDiffBlockDetail[];
    /**
     * Original path of item if different from current path.
     */
    originalPath?: string;
    /**
     * Current path of item
     */
    path?: string;
}

/**
 * Provides parameters that describe inputs for the file diff
 */
export interface FileDiffParams {
    /**
     * Original path of the file
     */
    originalPath?: string;
    /**
     * Current path of the file
     */
    path?: string;
}

/**
 * Provides properties that describe inputs for the file diffs
 */
export interface FileDiffsCriteria {
    /**
     * Commit ID of the base version
     */
    baseVersionCommit?: string;
    /**
     * List of parameters for each of the files for which we need to get the file diff
     */
    fileDiffParams?: FileDiffParams[];
    /**
     * Commit ID of the target version
     */
    targetVersionCommit?: string;
}

/**
 * Request to get accessible repositories based on permission.
 */
export interface GetAccessibleRepositoriesRequest {
    /**
     * Permission being requested, must be "viewAlert" "dismissAlert" "manage" "viewEnablement" "repoRead" or "repoContribute"
     */
    permission?: string;
    /**
     * List of repository IDs to check permissions for
     */
    repositoryIds?: string[];
}

/**
 * Response containing accessible repository IDs.
 */
export interface GetAccessibleRepositoriesResponse {
    /**
     * List of repository IDs where the user has the requested permission
     */
    accessibleRepositoryIds?: string[];
}

/**
 * A Git annotated tag.
 */
export interface GitAnnotatedTag {
    /**
     * The tagging Message
     */
    message?: string;
    /**
     * The name of the annotated tag.
     */
    name?: string;
    /**
     * The objectId (Sha1Id) of the tag.
     */
    objectId?: string;
    /**
     * User info and date of tagging.
     */
    taggedBy?: GitUserDate;
    /**
     * Tagged git object.
     */
    taggedObject?: GitObject;
    url?: string;
}

/**
 * Current status of the asynchronous operation.
 */
export enum GitAsyncOperationStatus {
    /**
     * The operation is waiting in a queue and has not yet started.
     */
    Queued = 1,
    /**
     * The operation is currently in progress.
     */
    InProgress = 2,
    /**
     * The operation has completed.
     */
    Completed = 3,
    /**
     * The operation has failed. Check for an error message.
     */
    Failed = 4,
    /**
     * The operation has been abandoned.
     */
    Abandoned = 5,
}

export interface GitAsyncRefOperation {
    _links?: any;
    detailedStatus?: GitAsyncRefOperationDetail;
    parameters?: GitAsyncRefOperationParameters;
    status?: GitAsyncOperationStatus;
    /**
     * A URL that can be used to make further requests for status about the operation
     */
    url?: string;
}

/**
 * Information about the progress of a cherry pick or revert operation.
 */
export interface GitAsyncRefOperationDetail {
    /**
     * Indicates if there was a conflict generated when trying to cherry pick or revert the changes.
     */
    conflict?: boolean;
    /**
     * The current commit from the list of commits that are being cherry picked or reverted.
     */
    currentCommitId?: string;
    /**
     * Detailed information about why the cherry pick or revert failed to complete.
     */
    failureMessage?: string;
    /**
     * A number between 0 and 1 indicating the percent complete of the operation.
     */
    progress?: number;
    /**
     * Provides a status code that indicates the reason the cherry pick or revert failed.
     */
    status?: GitAsyncRefOperationFailureStatus;
    /**
     * Indicates if the operation went beyond the maximum time allowed for a cherry pick or revert operation.
     */
    timedout?: boolean;
}

export enum GitAsyncRefOperationFailureStatus {
    /**
     * No status
     */
    None = 0,
    /**
     * Indicates that the ref update request could not be completed because the ref name presented in the request was not valid.
     */
    InvalidRefName = 1,
    /**
     * The ref update could not be completed because, in case-insensitive mode, the ref name conflicts with an existing, differently-cased ref name.
     */
    RefNameConflict = 2,
    /**
     * The ref update request could not be completed because the user lacks the permission to create a branch
     */
    CreateBranchPermissionRequired = 3,
    /**
     * The ref update request could not be completed because the user lacks write permissions required to write this ref
     */
    WritePermissionRequired = 4,
    /**
     * Target branch was deleted after Git async operation started
     */
    TargetBranchDeleted = 5,
    /**
     * Git object is too large to materialize into memory
     */
    GitObjectTooLarge = 6,
    /**
     * Identity who authorized the operation was not found
     */
    OperationIndentityNotFound = 7,
    /**
     * Async operation was not found
     */
    AsyncOperationNotFound = 8,
    /**
     * Unexpected failure
     */
    Other = 9,
    /**
     * Initiator of async operation has signature with empty name or email
     */
    EmptyCommitterSignature = 10,
}

/**
 * Parameters that are provided in the request body when requesting to cherry pick or revert.
 */
export interface GitAsyncRefOperationParameters {
    /**
     * Proposed target branch name for the cherry pick or revert operation.
     */
    generatedRefName?: string;
    /**
     * The target branch for the cherry pick or revert operation.
     */
    ontoRefName?: string;
    /**
     * The git repository for the cherry pick or revert operation.
     */
    repository?: GitRepository;
    /**
     * Details about the source of the cherry pick or revert operation (e.g. A pull request or a specific commit).
     */
    source?: GitAsyncRefOperationSource;
}

/**
 * GitAsyncRefOperationSource specifies the pull request or list of commits to use when making a cherry pick and revert operation request. Only one should be provided.
 */
export interface GitAsyncRefOperationSource {
    /**
     * A list of commits to cherry pick or revert
     */
    commitList?: GitCommitRef[];
    /**
     * Id of the pull request to cherry pick or revert
     */
    pullRequestId?: number;
}

export interface GitBaseVersionDescriptor extends GitVersionDescriptor {
    /**
     * Version string identifier (name of tag/branch, SHA1 of commit)
     */
    baseVersion?: string;
    /**
     * Version options - Specify additional modifiers to version (e.g Previous)
     */
    baseVersionOptions?: GitVersionOptions;
    /**
     * Version type (branch, tag, or commit). Determines how Id is interpreted
     */
    baseVersionType?: GitVersionType;
}

export interface GitBlobRef {
    _links?: any;
    /**
     * SHA1 hash of git object
     */
    objectId?: string;
    /**
     * Size of blob content (in bytes)
     */
    size?: number;
    url?: string;
}

/**
 * Ahead and behind counts for a particular ref.
 */
export interface GitBranchStats {
    /**
     * Number of commits ahead.
     */
    aheadCount?: number;
    /**
     * Number of commits behind.
     */
    behindCount?: number;
    /**
     * Current commit.
     */
    commit?: GitCommitRef;
    /**
     * True if this is the result for the base version.
     */
    isBaseVersion?: boolean;
    /**
     * Name of the ref.
     */
    name?: string;
}

export interface GitChange extends Change<GitItem> {
    /**
     * ID of the change within the group of changes.
     */
    changeId?: number;
    /**
     * New Content template to be used when pushing new changes.
     */
    newContentTemplate?: GitTemplate;
    /**
     * Original path of item if different from current path.
     */
    originalPath?: string;
}

/**
 * This object is returned from Cherry Pick operations and provides the id and status of the operation
 */
export interface GitCherryPick extends GitAsyncRefOperation {
    cherryPickId?: number;
}

export interface GitCommit extends GitCommitRef {
    treeId?: string;
}

export interface GitCommitChanges {
    changeCounts?: ChangeCountDictionary;
    changes?: GitChange[];
}

export interface GitCommitDiffs {
    aheadCount?: number;
    allChangesIncluded?: boolean;
    baseCommit?: string;
    behindCount?: number;
    changeCounts?: { [key: number] : number; };
    changes?: GitChange[];
    commonCommit?: string;
    targetCommit?: string;
}

/**
 * Provides properties that describe a Git commit and associated metadata.
 */
export interface GitCommitRef {
    /**
     * A collection of related REST reference links.
     */
    _links?: any;
    /**
     * Author of the commit.
     */
    author?: GitUserDate;
    /**
     * Counts of the types of changes (edits, deletes, etc.) included with the commit.
     */
    changeCounts?: ChangeCountDictionary;
    /**
     * An enumeration of the changes included with the commit.
     */
    changes?: GitChange[];
    /**
     * Comment or message of the commit.
     */
    comment?: string;
    /**
     * Indicates if the comment is truncated from the full Git commit comment message.
     */
    commentTruncated?: boolean;
    /**
     * ID (SHA-1) of the commit.
     */
    commitId?: string;
    /**
     * Committer of the commit.
     */
    committer?: GitUserDate;
    /**
     * Indicates that commit contains too many changes to be displayed
     */
    commitTooManyChanges?: boolean;
    /**
     * An enumeration of the parent commit IDs for this commit.
     */
    parents?: string[];
    /**
     * The push associated with this commit.
     */
    push?: GitPushRef;
    /**
     * Remote URL path to the commit.
     */
    remoteUrl?: string;
    /**
     * A list of status metadata from services and extensions that may associate additional information to the commit.
     */
    statuses?: GitStatus[];
    /**
     * REST URL for this resource.
     */
    url?: string;
    /**
     * A list of workitems associated with this commit.
     */
    workItems?: VSSInterfaces.ResourceRef[];
}

export interface GitCommitToCreate {
    baseRef?: GitRef;
    comment?: string;
    pathActions?: GitPathAction[];
}

export interface GitConflict {
    _links?: any;
    conflictId?: number;
    conflictPath?: string;
    conflictType?: GitConflictType;
    mergeBaseCommit?: GitCommitRef;
    mergeOrigin?: GitMergeOriginRef;
    mergeSourceCommit?: GitCommitRef;
    mergeTargetCommit?: GitCommitRef;
    resolutionError?: GitResolutionError;
    resolutionStatus?: GitResolutionStatus;
    resolvedBy?: VSSInterfaces.IdentityRef;
    resolvedDate?: Date;
    url?: string;
}

/**
 * Data object for AddAdd conflict
 */
export interface GitConflictAddAdd extends GitConflict {
    resolution?: GitResolutionMergeContent;
    sourceBlob?: GitBlobRef;
    targetBlob?: GitBlobRef;
}

/**
 * Data object for RenameAdd conflict
 */
export interface GitConflictAddRename extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPathConflict;
    sourceBlob?: GitBlobRef;
    targetBlob?: GitBlobRef;
    targetOriginalPath?: string;
}

/**
 * Data object for EditDelete conflict
 */
export interface GitConflictDeleteEdit extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPickOneAction;
    targetBlob?: GitBlobRef;
}

/**
 * Data object for RenameDelete conflict
 */
export interface GitConflictDeleteRename extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPickOneAction;
    targetBlob?: GitBlobRef;
    targetNewPath?: string;
}

/**
 * Data object for FileDirectory conflict
 */
export interface GitConflictDirectoryFile extends GitConflict {
    resolution?: GitResolutionPathConflict;
    sourceTree?: GitTreeRef;
    targetBlob?: GitBlobRef;
}

/**
 * Data object for DeleteEdit conflict
 */
export interface GitConflictEditDelete extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPickOneAction;
    sourceBlob?: GitBlobRef;
}

/**
 * Data object for EditEdit conflict
 */
export interface GitConflictEditEdit extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionMergeContent;
    sourceBlob?: GitBlobRef;
    targetBlob?: GitBlobRef;
}

/**
 * Data object for DirectoryFile conflict
 */
export interface GitConflictFileDirectory extends GitConflict {
    resolution?: GitResolutionPathConflict;
    sourceBlob?: GitBlobRef;
    targetTree?: GitTreeRef;
}

/**
 * Data object for Rename1to2 conflict
 */
export interface GitConflictRename1to2 extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionRename1to2;
    sourceBlob?: GitBlobRef;
    sourceNewPath?: string;
    targetBlob?: GitBlobRef;
    targetNewPath?: string;
}

/**
 * Data object for Rename2to1 conflict
 */
export interface GitConflictRename2to1 extends GitConflict {
    resolution?: GitResolutionPathConflict;
    sourceNewBlob?: GitBlobRef;
    sourceOriginalBlob?: GitBlobRef;
    sourceOriginalPath?: string;
    targetNewBlob?: GitBlobRef;
    targetOriginalBlob?: GitBlobRef;
    targetOriginalPath?: string;
}

/**
 * Data object for AddRename conflict
 */
export interface GitConflictRenameAdd extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPathConflict;
    sourceBlob?: GitBlobRef;
    sourceOriginalPath?: string;
    targetBlob?: GitBlobRef;
}

/**
 * Data object for DeleteRename conflict
 */
export interface GitConflictRenameDelete extends GitConflict {
    baseBlob?: GitBlobRef;
    resolution?: GitResolutionPickOneAction;
    sourceBlob?: GitBlobRef;
    sourceNewPath?: string;
}

/**
 * Data object for RenameRename conflict
 */
export interface GitConflictRenameRename extends GitConflict {
    baseBlob?: GitBlobRef;
    originalPath?: string;
    resolution?: GitResolutionMergeContent;
    sourceBlob?: GitBlobRef;
    targetBlob?: GitBlobRef;
}

/**
 * The type of a merge conflict.
 */
export enum GitConflictType {
    /**
     * No conflict
     */
    None = 0,
    /**
     * Added on source and target; content differs
     */
    AddAdd = 1,
    /**
     * Added on source and rename destination on target
     */
    AddRename = 2,
    /**
     * Deleted on source and edited on target
     */
    DeleteEdit = 3,
    /**
     * Deleted on source and renamed on target
     */
    DeleteRename = 4,
    /**
     * Path is a directory on source and a file on target
     */
    DirectoryFile = 5,
    /**
     * Children of directory which has DirectoryFile or FileDirectory conflict
     */
    DirectoryChild = 6,
    /**
     * Edited on source and deleted on target
     */
    EditDelete = 7,
    /**
     * Edited on source and target; content differs
     */
    EditEdit = 8,
    /**
     * Path is a file on source and a directory on target
     */
    FileDirectory = 9,
    /**
     * Same file renamed on both source and target; destination paths differ
     */
    Rename1to2 = 10,
    /**
     * Different files renamed to same destination path on both source and target
     */
    Rename2to1 = 11,
    /**
     * Rename destination on source and new file on target
     */
    RenameAdd = 12,
    /**
     * Renamed on source and deleted on target
     */
    RenameDelete = 13,
    /**
     * Rename destination on both source and target; content differs
     */
    RenameRename = 14,
}

export interface GitConflictUpdateResult {
    /**
     * Conflict ID that was provided by input
     */
    conflictId?: number;
    /**
     * Reason for failing
     */
    customMessage?: string;
    /**
     * New state of the conflict after updating
     */
    updatedConflict?: GitConflict;
    /**
     * Status of the update on the server
     */
    updateStatus?: GitConflictUpdateStatus;
}

/**
 * Represents the possible outcomes from a request to update a pull request conflict
 */
export enum GitConflictUpdateStatus {
    /**
     * Indicates that pull request conflict update request was completed successfully
     */
    Succeeded = 0,
    /**
     * Indicates that the update request did not fit the expected data contract
     */
    BadRequest = 1,
    /**
     * Indicates that the requested resolution was not valid
     */
    InvalidResolution = 2,
    /**
     * Indicates that the conflict in the update request was not a supported conflict type
     */
    UnsupportedConflictType = 3,
    /**
     * Indicates that the conflict could not be found
     */
    NotFound = 4,
}

export interface GitDeletedRepository {
    createdDate?: Date;
    deletedBy?: VSSInterfaces.IdentityRef;
    deletedDate?: Date;
    id?: string;
    name?: string;
    project?: TfsCoreInterfaces.TeamProjectReference;
}

export interface GitFilePathsCollection {
    commitId?: string;
    paths?: string[];
    url?: string;
}

/**
 * Status information about a requested fork operation.
 */
export interface GitForkOperationStatusDetail {
    /**
     * All valid steps for the forking process
     */
    allSteps?: string[];
    /**
     * Index into AllSteps for the current step
     */
    currentStep?: number;
    /**
     * Error message if the operation failed.
     */
    errorMessage?: string;
}

/**
 * Information about a fork ref.
 */
export interface GitForkRef extends GitRef {
    /**
     * The repository ID of the fork.
     */
    repository?: GitRepository;
}

/**
 * Request to sync data between two forks.
 */
export interface GitForkSyncRequest {
    /**
     * Collection of related links
     */
    _links?: any;
    detailedStatus?: GitForkOperationStatusDetail;
    /**
     * Unique identifier for the operation.
     */
    operationId?: number;
    /**
     * Fully-qualified identifier for the source repository.
     */
    source: GlobalGitRepositoryKey;
    /**
     * If supplied, the set of ref mappings to use when performing a "sync" or create. If missing, all refs will be synchronized.
     */
    sourceToTargetRefs?: SourceToTargetRef[];
    status?: GitAsyncOperationStatus;
}

/**
 * Parameters for creating a fork request
 */
export interface GitForkSyncRequestParameters {
    /**
     * Fully-qualified identifier for the source repository.
     */
    source: GlobalGitRepositoryKey;
    /**
     * If supplied, the set of ref mappings to use when performing a "sync" or create. If missing, all refs will be synchronized.
     */
    sourceToTargetRefs?: SourceToTargetRef[];
}

export interface GitForkTeamProjectReference extends TfsCoreInterfaces.TeamProjectReference {
}

/**
 * Accepted types of version
 */
export enum GitHistoryMode {
    /**
     * The history mode used by `git log`. This is the default.
     */
    SimplifiedHistory = 0,
    /**
     * The history mode used by `git log --first-parent`
     */
    FirstParent = 1,
    /**
     * The history mode used by `git log --full-history`
     */
    FullHistory = 2,
    /**
     * The history mode used by `git log --full-history --simplify-merges`
     */
    FullHistorySimplifyMerges = 3,
}

export interface GitImportFailedEvent {
    sourceRepositoryName?: string;
    targetRepository?: GitRepository;
}

/**
 * Parameter for creating a git import request when source is Git version control
 */
export interface GitImportGitSource {
    /**
     * Tells if this is a sync request or not
     */
    overwrite?: boolean;
    /**
     * Url for the source repo
     */
    url?: string;
}

/**
 * A request to import data from a remote source control system.
 */
export interface GitImportRequest {
    /**
     * Links to related resources.
     */
    _links?: any;
    /**
     * Detailed status of the import, including the current step and an error message, if applicable.
     */
    detailedStatus?: GitImportStatusDetail;
    /**
     * The unique identifier for this import request.
     */
    importRequestId?: number;
    /**
     * Parameters for creating the import request.
     */
    parameters?: GitImportRequestParameters;
    /**
     * The target repository for this import.
     */
    repository?: GitRepository;
    /**
     * Current status of the import.
     */
    status?: GitAsyncOperationStatus;
    /**
     * A link back to this import request resource.
     */
    url?: string;
}

/**
 * Parameters for creating an import request
 */
export interface GitImportRequestParameters {
    /**
     * Option to delete service endpoint when import is done
     */
    deleteServiceEndpointAfterImportIsDone?: boolean;
    /**
     * Source for importing git repository
     */
    gitSource?: GitImportGitSource;
    /**
     * Service Endpoint for connection to external endpoint
     */
    serviceEndpointId?: string;
    /**
     * Source for importing tfvc repository
     */
    tfvcSource?: GitImportTfvcSource;
}

/**
 * Additional status information about an import request.
 */
export interface GitImportStatusDetail {
    /**
     * All valid steps for the import process
     */
    allSteps?: string[];
    /**
     * Index into AllSteps for the current step
     */
    currentStep?: number;
    /**
     * Error message if the operation failed.
     */
    errorMessage?: string;
}

export interface GitImportSucceededEvent {
    sourceRepositoryName?: string;
    targetRepository?: GitRepository;
}

/**
 * Parameter for creating a git import request when source is tfvc version control
 */
export interface GitImportTfvcSource {
    /**
     * Set true to import History, false otherwise
     */
    importHistory?: boolean;
    /**
     * Get history for last n days (max allowed value is 180 days)
     */
    importHistoryDurationInDays?: number;
    /**
     * Path which we want to import (this can be copied from Path Control in Explorer)
     */
    path?: string;
}

export interface GitItem extends ItemModel {
    /**
     * SHA1 of commit item was fetched at
     */
    commitId?: string;
    /**
     * Type of object (Commit, Tree, Blob, Tag, ...)
     */
    gitObjectType?: GitObjectType;
    /**
     * Shallow ref to commit that last changed this item Only populated if latestProcessedChange is requested May not be accurate if latest change is not yet cached
     */
    latestProcessedChange?: GitCommitRef;
    /**
     * Git object id
     */
    objectId?: string;
    /**
     * Git object id
     */
    originalObjectId?: string;
    /**
     * Web URL if the item is a Git submodule and target service is supported. Supported services are Azure Repos, GitHub, GitLab, Bitbucket.
     */
    submoduleWebUrl?: string;
}

export interface GitItemDescriptor {
    /**
     * Path to item
     */
    path?: string;
    /**
     * Specifies whether to include children (OneLevel), all descendants (Full), or None
     */
    recursionLevel?: VersionControlRecursionType;
    /**
     * Version string (interpretation based on VersionType defined in subclass
     */
    version?: string;
    /**
     * Version modifiers (e.g. previous)
     */
    versionOptions?: GitVersionOptions;
    /**
     * How to interpret version (branch,tag,commit)
     */
    versionType?: GitVersionType;
}

export interface GitItemRequestData {
    /**
     * Whether to include metadata for all items
     */
    includeContentMetadata?: boolean;
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    /**
     * Collection of items to fetch, including path, version, and recursion level
     */
    itemDescriptors?: GitItemDescriptor[];
    /**
     * Whether to include shallow ref to commit that last changed each item
     */
    latestProcessedChange?: boolean;
}

export interface GitLastChangeItem {
    /**
     * Gets or sets the commit Id this item was modified most recently for the provided version.
     */
    commitId?: string;
    /**
     * Gets or sets the path of the item.
     */
    path?: string;
}

export interface GitLastChangeTreeItems {
    /**
     * The list of commits referenced by Items, if they were requested.
     */
    commits?: GitCommitRef[];
    /**
     * The last change of items.
     */
    items?: GitLastChangeItem[];
    /**
     * The last explored time, in case the result is not comprehensive. Null otherwise.
     */
    lastExploredTime?: Date;
}

export interface GitMerge extends GitMergeParameters {
    /**
     * Reference links.
     */
    _links?: any;
    /**
     * Detailed status of the merge operation.
     */
    detailedStatus?: GitMergeOperationStatusDetail;
    /**
     * Unique identifier for the merge operation.
     */
    mergeOperationId?: number;
    /**
     * Status of the merge operation.
     */
    status?: GitAsyncOperationStatus;
}

/**
 * Status information about a requested merge operation.
 */
export interface GitMergeOperationStatusDetail {
    /**
     * Error message if the operation failed.
     */
    failureMessage?: string;
    /**
     * The commitId of the resultant merge commit.
     */
    mergeCommitId?: string;
}

export interface GitMergeOriginRef {
    cherryPickId?: number;
    pullRequestId?: number;
    revertId?: number;
}

/**
 * Parameters required for performing git merge.
 */
export interface GitMergeParameters {
    /**
     * Comment or message of the commit.
     */
    comment?: string;
    /**
     * An enumeration of the parent commit IDs for the merge  commit.
     */
    parents?: string[];
}

/**
 * Git object identifier and type information.
 */
export interface GitObject {
    /**
     * Object Id (Sha1Id).
     */
    objectId?: string;
    /**
     * Type of object (Commit, Tree, Blob, Tag)
     */
    objectType?: GitObjectType;
}

export enum GitObjectType {
    Bad = 0,
    Commit = 1,
    Tree = 2,
    Blob = 3,
    Tag = 4,
    Ext2 = 5,
    OfsDelta = 6,
    RefDelta = 7,
}

export interface GitPathAction {
    action?: GitPathActions;
    base64Content?: string;
    path?: string;
    rawTextContent?: string;
    targetPath?: string;
}

export enum GitPathActions {
    None = 0,
    Edit = 1,
    Delete = 2,
    Add = 3,
    Rename = 4,
}

export interface GitPathToItemsCollection {
    items?: { [key: string] : GitItem[]; };
}

export interface GitPolicyConfigurationResponse {
    /**
     * The HTTP client methods find the continuation token header in the response and populate this field.
     */
    continuationToken?: string;
    policyConfigurations?: PolicyInterfaces.PolicyConfiguration[];
}

/**
 * Represents all the data associated with a pull request.
 */
export interface GitPullRequest {
    /**
     * Links to other related objects.
     */
    _links?: any;
    /**
     * A string which uniquely identifies this pull request. To generate an artifact ID for a pull request, use this template: ```vstfs:///Git/PullRequestId/{projectId}/{repositoryId}/{pullRequestId}```
     */
    artifactId?: string;
    /**
     * If set, auto-complete is enabled for this pull request and this is the identity that enabled it.
     */
    autoCompleteSetBy?: VSSInterfaces.IdentityRef;
    /**
     * The user who closed the pull request.
     */
    closedBy?: VSSInterfaces.IdentityRef;
    /**
     * The date when the pull request was closed (completed, abandoned, or merged externally).
     */
    closedDate?: Date;
    /**
     * The code review ID of the pull request. Used internally.
     */
    codeReviewId?: number;
    /**
     * The commits contained in the pull request.
     */
    commits?: GitCommitRef[];
    /**
     * Options which affect how the pull request will be merged when it is completed.
     */
    completionOptions?: GitPullRequestCompletionOptions;
    /**
     * The most recent date at which the pull request entered the queue to be completed. Used internally.
     */
    completionQueueTime?: Date;
    /**
     * The identity of the user who created the pull request.
     */
    createdBy?: VSSInterfaces.IdentityRef;
    /**
     * The date when the pull request was created.
     */
    creationDate?: Date;
    /**
     * The description of the pull request.
     */
    description?: string;
    /**
     * If this is a PR from a fork this will contain information about its source.
     */
    forkSource?: GitForkRef;
    /**
     * Multiple mergebases warning
     */
    hasMultipleMergeBases?: boolean;
    /**
     * This optional parameter allows clients to use server-side dynamic choices for the target ref. Due to preexisting contracts, users _must_ specify a target ref, but this option will cause the server to ignore it and choose dynamically from the user's favorites (or the default branch).
     */
    ignoreTargetRefAndChooseDynamically?: boolean;
    /**
     * Draft / WIP pull request.
     */
    isDraft?: boolean;
    /**
     * The labels associated with the pull request.
     */
    labels?: TfsCoreInterfaces.WebApiTagDefinition[];
    /**
     * The commit of the most recent pull request merge. If empty, the most recent merge is in progress or was unsuccessful.
     */
    lastMergeCommit?: GitCommitRef;
    /**
     * The commit at the head of the source branch at the time of the last pull request merge.
     */
    lastMergeSourceCommit?: GitCommitRef;
    /**
     * The commit at the head of the target branch at the time of the last pull request merge.
     */
    lastMergeTargetCommit?: GitCommitRef;
    /**
     * If set, pull request merge failed for this reason.
     */
    mergeFailureMessage?: string;
    /**
     * The type of failure (if any) of the pull request merge.
     */
    mergeFailureType?: PullRequestMergeFailureType;
    /**
     * The ID of the job used to run the pull request merge. Used internally.
     */
    mergeId?: string;
    /**
     * Options used when the pull request merge runs. These are separate from completion options since completion happens only once and a new merge will run every time the source branch of the pull request changes.
     */
    mergeOptions?: GitPullRequestMergeOptions;
    /**
     * The current status of the pull request merge.
     */
    mergeStatus?: PullRequestAsyncStatus;
    /**
     * The ID of the pull request.
     */
    pullRequestId?: number;
    /**
     * Used internally.
     */
    remoteUrl?: string;
    /**
     * The repository containing the target branch of the pull request.
     */
    repository?: GitRepository;
    /**
     * A list of reviewers on the pull request along with the state of their votes.
     */
    reviewers?: IdentityRefWithVote[];
    /**
     * The name of the source branch of the pull request.
     */
    sourceRefName?: string;
    /**
     * The status of the pull request.
     */
    status?: PullRequestStatus;
    /**
     * If true, this pull request supports multiple iterations. Iteration support means individual pushes to the source branch of the pull request can be reviewed and comments left in one iteration will be tracked across future iterations.
     */
    supportsIterations?: boolean;
    /**
     * The name of the target branch of the pull request.
     */
    targetRefName?: string;
    /**
     * The title of the pull request.
     */
    title?: string;
    /**
     * Used internally.
     */
    url?: string;
    /**
     * Any work item references associated with this pull request.
     */
    workItemRefs?: VSSInterfaces.ResourceRef[];
}

/**
 * Change made in a pull request.
 */
export interface GitPullRequestChange extends GitChange {
    /**
     * ID used to track files through multiple changes.
     */
    changeTrackingId?: number;
}

/**
 * Represents a comment thread of a pull request. A thread contains meta data about the file it was left on (if any) along with one or more comments (an initial comment and the subsequent replies).
 */
export interface GitPullRequestCommentThread extends CommentThread {
    /**
     * Extended context information unique to pull requests
     */
    pullRequestThreadContext?: GitPullRequestCommentThreadContext;
}

/**
 * Comment thread context contains details about what diffs were being viewed at the time of thread creation and whether or not the thread has been tracked from that original diff.
 */
export interface GitPullRequestCommentThreadContext {
    /**
     * Used to track a comment across iterations. This value can be found by looking at the iteration's changes list. Must be set for pull requests with iteration support. Otherwise, it's not required for 'legacy' pull requests.
     */
    changeTrackingId?: number;
    /**
     * The iteration context being viewed when the thread was created.
     */
    iterationContext?: CommentIterationContext;
    /**
     * The criteria used to track this thread. If this property is filled out when the thread is returned, then the thread has been tracked from its original location using the given criteria.
     */
    trackingCriteria?: CommentTrackingCriteria;
}

/**
 * Preferences about how the pull request should be completed.
 */
export interface GitPullRequestCompletionOptions {
    /**
     * List of any policy configuration Id's which auto-complete should not wait for. Only applies to optional policies (isBlocking == false). Auto-complete always waits for required policies (isBlocking == true).
     */
    autoCompleteIgnoreConfigIds?: number[];
    /**
     * If true, policies will be explicitly bypassed while the pull request is completed.
     */
    bypassPolicy?: boolean;
    /**
     * If policies are bypassed, this reason is stored as to why bypass was used.
     */
    bypassReason?: string;
    /**
     * If true, the source branch of the pull request will be deleted after completion.
     */
    deleteSourceBranch?: boolean;
    /**
     * If set, this will be used as the commit message of the merge commit.
     */
    mergeCommitMessage?: string;
    /**
     * Specify the strategy used to merge the pull request during completion. If MergeStrategy is not set to any value, the service selects the first merge strategy not prohibited by the target branch’s policy. If the limit merge type policy is not configured, the default is noFastForward unless the deprecated SquashMerge is true, in which case the default is squash. If an explicit value is provided for MergeStrategy, the SquashMerge property will be ignored.
     */
    mergeStrategy?: GitPullRequestMergeStrategy;
    /**
     * SquashMerge is deprecated. You should explicitly set the value of MergeStrategy. This flag is only used when MergeStrategy is not specified and the target branch has no merge-strategy policy configured. In all other cases it is ignored.
     */
    squashMerge?: boolean;
    /**
     * If true, we will attempt to transition any work items linked to the pull request into the next logical state (i.e. Active -> Resolved)
     */
    transitionWorkItems?: boolean;
    /**
     * If true, the current completion attempt was triggered via auto-complete. Used internally.
     */
    triggeredByAutoComplete?: boolean;
}

/**
 * Collection of file diffs for a pull request.
 */
export interface GitPullRequestFilesDiff {
    /**
     * File diffs for all changed files in the pull request.
     */
    fileDiffs?: FileDiffDetail[];
    /**
     * Description of the pull request.
     */
    pullRequestDescription?: string;
    /**
     * Title of the pull request.
     */
    pullRequestTitle?: string;
}

/**
 * Provides properties that describe a Git pull request iteration. Iterations are created as a result of creating and pushing updates to a pull request.
 */
export interface GitPullRequestIteration {
    /**
     * A collection of related REST reference links.
     */
    _links?: any;
    /**
     * Author of the pull request iteration.
     */
    author?: VSSInterfaces.IdentityRef;
    /**
     * Changes included with the pull request iteration.
     */
    changeList?: GitPullRequestChange[];
    /**
     * The commits included with the pull request iteration.
     */
    commits?: GitCommitRef[];
    /**
     * The first common Git commit of the source and target refs.
     */
    commonRefCommit?: GitCommitRef;
    /**
     * The creation date of the pull request iteration.
     */
    createdDate?: Date;
    /**
     * Description of the pull request iteration.
     */
    description?: string;
    /**
     * Indicates if the Commits property contains a truncated list of commits in this pull request iteration.
     */
    hasMoreCommits?: boolean;
    /**
     * ID of the pull request iteration. Iterations are created as a result of creating and pushing updates to a pull request.
     */
    id?: number;
    /**
     * If the iteration reason is Retarget, this is the refName of the new target
     */
    newTargetRefName?: string;
    /**
     * If the iteration reason is Retarget, this is the original target refName
     */
    oldTargetRefName?: string;
    /**
     * The Git push information associated with this pull request iteration.
     */
    push?: GitPushRef;
    /**
     * The reason for which the pull request iteration was created.
     */
    reason?: IterationReason;
    /**
     * The source Git commit of this iteration.
     */
    sourceRefCommit?: GitCommitRef;
    /**
     * The target Git commit of this iteration.
     */
    targetRefCommit?: GitCommitRef;
    /**
     * The updated date of the pull request iteration.
     */
    updatedDate?: Date;
}

/**
 * Collection of changes made in a pull request.
 */
export interface GitPullRequestIterationChanges {
    /**
     * Changes made in the iteration.
     */
    changeEntries?: GitPullRequestChange[];
    /**
     * Value to specify as skip to get the next page of changes.  This will be zero if there are no more changes.
     */
    nextSkip?: number;
    /**
     * Value to specify as top to get the next page of changes.  This will be zero if there are no more changes.
     */
    nextTop?: number;
}

/**
 * The options which are used when a pull request merge is created.
 */
export interface GitPullRequestMergeOptions {
    /**
     * If true, conflict resolutions applied during the merge will be put in separate commits to preserve authorship info for git blame, etc.
     */
    conflictAuthorshipCommits?: boolean;
    /**
     * If true, renames where there is more than one valid way to map the original file locations to renamed file locations will be treated as false positives and ignored.
     */
    detectRenameFalsePositives?: boolean;
    /**
     * If true, rename detection will not be performed during the merge.
     */
    disableRenames?: boolean;
}

/**
 * Enumeration of possible merge strategies which can be used to complete a pull request.
 */
export enum GitPullRequestMergeStrategy {
    /**
     * A two-parent, no-fast-forward merge. The source branch is unchanged. This is the default behavior.
     */
    NoFastForward = 1,
    /**
     * Put all changes from the pull request into a single-parent commit.
     */
    Squash = 2,
    /**
     * Rebase the source branch on top of the target branch HEAD commit, and fast-forward the target branch. The source branch is updated during the rebase operation.
     */
    Rebase = 3,
    /**
     * Rebase the source branch on top of the target branch HEAD commit, and create a two-parent, no-fast-forward merge. The source branch is updated during the rebase operation.
     */
    RebaseMerge = 4,
}

/**
 * A set of pull request queries and their results.
 */
export interface GitPullRequestQuery {
    /**
     * The queries to perform.
     */
    queries?: GitPullRequestQueryInput[];
    /**
     * The results of the queries. This matches the QueryInputs list so Results[n] are the results of QueryInputs[n]. Each entry in the list is a dictionary of commit->pull requests.
     */
    results?: { [key: string] : GitPullRequest[]; }[];
}

/**
 * Options for including additional elements in the pull request query response.
 */
export enum GitPullRequestQueryIncludeOptions {
    /**
     * No additional elements included.
     */
    NotSet = 0,
    /**
     * Enforces adding associated labels to the response.
     */
    Labels = 1,
}

/**
 * Pull request query input parameters.
 */
export interface GitPullRequestQueryInput {
    /**
     * Options for including additional PR properties in the response.
     */
    include?: GitPullRequestQueryIncludeOptions;
    /**
     * The list of commit IDs to search for.
     */
    items?: string[];
    /**
     * The type of query to perform.
     */
    type?: GitPullRequestQueryType;
}

/**
 * Accepted types of pull request queries.
 */
export enum GitPullRequestQueryType {
    /**
     * No query type set.
     */
    NotSet = 0,
    /**
     * Search for pull requests that created the supplied merge commits.
     */
    LastMergeCommit = 1,
    /**
     * Search for pull requests that merged the supplied commits.
     */
    Commit = 2,
}

export interface GitPullRequestReviewFileContentInfo {
    _links?: any;
    /**
     * The file change path.
     */
    path?: string;
    /**
     * Content hash of on-disk representation of file content. Its calculated by the client by using SHA1 hash function. Ensure that uploaded file has same encoding as in source control.
     */
    sHA1Hash?: string;
}

export enum GitPullRequestReviewFileType {
    ChangeEntry = 0,
    Attachment = 1,
}

/**
 * Pull requests can be searched for matching this criteria.
 */
export interface GitPullRequestSearchCriteria {
    /**
     * If set, search for pull requests that were created by this identity.
     */
    creatorId?: string;
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    /**
     * Retained for compatibility with existing clients and serialized payloads. This deprecated property has no effect and is ignored by the server.
     */
    labels?: string[];
    /**
     * If specified, filters pull requests that created/closed before this date based on the queryTimeRangeType specified.
     */
    maxTime?: Date;
    /**
     * If specified, filters pull requests that created/closed after this date based on the queryTimeRangeType specified.
     */
    minTime?: Date;
    /**
     * The type of time range which should be used for minTime and maxTime. Defaults to Created if unset.
     */
    queryTimeRangeType?: PullRequestTimeRangeType;
    /**
     * If set, search for pull requests whose target branch is in this repository.
     */
    repositoryId?: string;
    /**
     * If set, search for pull requests that have this identity as a reviewer.
     */
    reviewerId?: string;
    /**
     * If set, search for pull requests from this branch.
     */
    sourceRefName?: string;
    /**
     * If set, search for pull requests whose source branch is in this repository.
     */
    sourceRepositoryId?: string;
    /**
     * If set, search for pull requests that are in this state. Defaults to Active if unset.
     */
    status?: PullRequestStatus;
    /**
     * Retained for compatibility with existing clients and serialized payloads. This deprecated property has no effect and is ignored by the server.
     */
    tagsFilterOperator?: TagsFilterOperator;
    /**
     * If set, search for pull requests into this branch.
     */
    targetRefName?: string;
    /**
     * If set, filters pull requests that contain the specified text in the title.
     */
    title?: string;
}

/**
 * This class contains the metadata of a service/extension posting pull request status. Status can be associated with a pull request or an iteration.
 */
export interface GitPullRequestStatus extends GitStatus {
    /**
     * ID of the iteration to associate status with. Minimum value is 1.
     */
    iterationId?: number;
    /**
     * Custom properties of the status.
     */
    properties?: any;
}

export interface GitPush extends GitPushRef {
    commits?: GitCommitRef[];
    refUpdates?: GitRefUpdate[];
    repository?: GitRepository;
}

export interface GitPushEventData {
    afterId?: string;
    beforeId?: string;
    branch?: string;
    commits?: GitCommit[];
    repository?: GitRepository;
}

export interface GitPushRef {
    _links?: any;
    date?: Date;
    pushCorrelationId?: string;
    pushedBy?: VSSInterfaces.IdentityRef;
    pushId?: number;
    url?: string;
}

export interface GitPushSearchCriteria {
    fromDate?: Date;
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    includeRefUpdates?: boolean;
    pusherId?: string;
    refName?: string;
    toDate?: Date;
}

export interface GitQueryBranchStatsCriteria {
    baseCommit?: GitVersionDescriptor;
    targetCommits?: GitVersionDescriptor[];
}

export interface GitQueryCommitsCriteria {
    /**
     * Number of entries to skip
     */
    $skip?: number;
    /**
     * Maximum number of entries to retrieve
     */
    $top?: number;
    /**
     * Alias or display name of the author
     */
    author?: string;
    /**
     * Only applicable when ItemVersion specified. If provided, start walking history starting at this commit.
     */
    compareVersion?: GitVersionDescriptor;
    /**
     * Only applies when an itemPath is specified. This determines whether to exclude delete entries of the specified path.
     */
    excludeDeletes?: boolean;
    /**
     * If provided, a lower bound for filtering commits alphabetically
     */
    fromCommitId?: string;
    /**
     * If provided, only include history entries created after this date (string)
     */
    fromDate?: string;
    /**
     * What Git history mode should be used. This only applies to the search criteria when Ids = null and an itemPath is specified.
     */
    historyMode?: GitHistoryMode;
    /**
     * If provided, specifies the exact commit ids of the commits to fetch. May not be combined with other parameters.
     */
    ids?: string[];
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    /**
     * Whether to include the push information
     */
    includePushData?: boolean;
    /**
     * Whether to include the image Url for committers and authors
     */
    includeUserImageUrl?: boolean;
    /**
     * Whether to include linked work items
     */
    includeWorkItems?: boolean;
    /**
     * Path of item to search under
     */
    itemPath?: string;
    /**
     * If provided, identifies the commit or branch to search
     */
    itemVersion?: GitVersionDescriptor;
    /**
     * If enabled, this option will ignore the itemVersion and compareVersion parameters
     */
    showOldestCommitsFirst?: boolean;
    /**
     * If provided, an upper bound for filtering commits alphabetically
     */
    toCommitId?: string;
    /**
     * If provided, only include history entries created before this date (string)
     */
    toDate?: string;
    /**
     * Alias or display name of the committer
     */
    user?: string;
}

export interface GitQueryRefsCriteria {
    /**
     * List of commit Ids to be searched
     */
    commitIds?: string[];
    /**
     * List of complete or partial names for refs to be searched
     */
    refNames?: string[];
    /**
     * Type of search on refNames, if provided
     */
    searchType?: GitRefSearchType;
}

export interface GitRecycleBinRepositoryDetails {
    /**
     * Setting to false will undo earlier deletion and restore the repository.
     */
    deleted?: boolean;
}

export interface GitRef {
    _links?: any;
    creator?: VSSInterfaces.IdentityRef;
    isLocked?: boolean;
    isLockedBy?: VSSInterfaces.IdentityRef;
    name?: string;
    objectId?: string;
    peeledObjectId?: string;
    statuses?: GitStatus[];
    url?: string;
}

export interface GitRefFavorite {
    _links?: any;
    id?: number;
    identityId?: string;
    name?: string;
    repositoryId?: string;
    type?: RefFavoriteType;
    url?: string;
}

/**
 * Search type on ref name
 */
export enum GitRefSearchType {
    Exact = 0,
    StartsWith = 1,
    Contains = 2,
}

export interface GitRefUpdate {
    isLocked?: boolean;
    name?: string;
    newObjectId?: string;
    oldObjectId?: string;
    repositoryId?: string;
}

/**
 * Enumerates the modes under which ref updates can be written to their repositories.
 */
export enum GitRefUpdateMode {
    /**
     * Indicates the Git protocol model where any refs that can be updated will be updated, but any failures will not prevent other updates from succeeding.
     */
    BestEffort = 0,
    /**
     * Indicates that all ref updates must succeed or none will succeed. All ref updates will be atomically written. If any failure is encountered, previously successful updates will be rolled back and the entire operation will fail.
     */
    AllOrNone = 1,
}

export interface GitRefUpdateResult {
    /**
     * Custom message for the result object For instance, Reason for failing.
     */
    customMessage?: string;
    /**
     * Whether the ref is locked or not
     */
    isLocked?: boolean;
    /**
     * Ref name
     */
    name?: string;
    /**
     * New object ID
     */
    newObjectId?: string;
    /**
     * Old object ID
     */
    oldObjectId?: string;
    /**
     * Name of the plugin that rejected the updated.
     */
    rejectedBy?: string;
    /**
     * Repository ID
     */
    repositoryId?: string;
    /**
     * True if the ref update succeeded, false otherwise
     */
    success?: boolean;
    /**
     * Status of the update from the TFS server.
     */
    updateStatus?: GitRefUpdateStatus;
}

/**
 * Represents the possible outcomes from a request to update a ref in a repository.
 */
export enum GitRefUpdateStatus {
    /**
     * Indicates that the ref update request was completed successfully.
     */
    Succeeded = 0,
    /**
     * Indicates that the ref update request could not be completed because part of the graph would be disconnected by this change, and the caller does not have ForcePush permission on the repository.
     */
    ForcePushRequired = 1,
    /**
     * Indicates that the ref update request could not be completed because the old object ID presented in the request was not the object ID of the ref when the database attempted the update. The most likely scenario is that the caller lost a race to update the ref.
     */
    StaleOldObjectId = 2,
    /**
     * Indicates that the ref update request could not be completed because the ref name presented in the request was not valid.
     */
    InvalidRefName = 3,
    /**
     * The request was not processed
     */
    Unprocessed = 4,
    /**
     * The ref update request could not be completed because the new object ID for the ref could not be resolved to a commit object (potentially through any number of tags)
     */
    UnresolvableToCommit = 5,
    /**
     * The ref update request could not be completed because the user lacks write permissions required to write this ref
     */
    WritePermissionRequired = 6,
    /**
     * The ref update request could not be completed because the user lacks note creation permissions required to write this note
     */
    ManageNotePermissionRequired = 7,
    /**
     * The ref update request could not be completed because the user lacks the permission to create a branch
     */
    CreateBranchPermissionRequired = 8,
    /**
     * The ref update request could not be completed because the user lacks the permission to create a tag
     */
    CreateTagPermissionRequired = 9,
    /**
     * The ref update could not be completed because it was rejected by the plugin.
     */
    RejectedByPlugin = 10,
    /**
     * The ref update could not be completed because the ref is locked by another user.
     */
    Locked = 11,
    /**
     * The ref update could not be completed because, in case-insensitive mode, the ref name conflicts with an existing, differently-cased ref name.
     */
    RefNameConflict = 12,
    /**
     * The ref update could not be completed because it was rejected by policy.
     */
    RejectedByPolicy = 13,
    /**
     * Indicates that the ref update request was completed successfully, but the ref doesn't actually exist so no changes were made.  This should only happen during deletes.
     */
    SucceededNonExistentRef = 14,
    /**
     * Indicates that the ref update request was completed successfully, but the passed-in ref was corrupt - as in, the old object ID was bad.  This should only happen during deletes.
     */
    SucceededCorruptRef = 15,
}

export interface GitRepository {
    _links?: any;
    /**
     * The timestamp when the repository was created.
     */
    creationDate?: Date;
    defaultBranch?: string;
    id?: string;
    /**
     * True if the repository is disabled. False otherwise.
     */
    isDisabled?: boolean;
    /**
     * True if the repository was created as a fork.
     */
    isFork?: boolean;
    /**
     * True if the repository is in maintenance. False otherwise.
     */
    isInMaintenance?: boolean;
    name?: string;
    parentRepository?: GitRepositoryRef;
    project?: TfsCoreInterfaces.TeamProjectReference;
    remoteUrl?: string;
    /**
     * Compressed size (bytes) of the repository.
     */
    size?: number;
    sshUrl?: string;
    url?: string;
    validRemoteUrls?: string[];
    webUrl?: string;
}

export interface GitRepositoryCreateOptions {
    name?: string;
    parentRepository?: GitRepositoryRef;
    project?: TfsCoreInterfaces.TeamProjectReference;
}

export interface GitRepositoryRef {
    /**
     * Team Project Collection where this Fork resides
     */
    collection?: TfsCoreInterfaces.TeamProjectCollectionReference;
    id?: string;
    /**
     * True if the repository was created as a fork
     */
    isFork?: boolean;
    name?: string;
    project?: TfsCoreInterfaces.TeamProjectReference;
    remoteUrl?: string;
    sshUrl?: string;
    url?: string;
}

export interface GitRepositoryStats {
    activePullRequestsCount?: number;
    branchesCount?: number;
    commitsCount?: number;
    repositoryId?: string;
}

export interface GitResolution {
    /**
     * User who created the resolution.
     */
    author?: VSSInterfaces.IdentityRef;
}

/**
 * The type of a merge conflict.
 */
export enum GitResolutionError {
    /**
     * No error
     */
    None = 0,
    /**
     * User set a blob id for resolving a content merge, but blob was not found in repo during application
     */
    MergeContentNotFound = 1,
    /**
     * Attempted to resolve a conflict by moving a file to another path, but path was already in use
     */
    PathInUse = 2,
    /**
     * No error
     */
    InvalidPath = 3,
    /**
     * GitResolutionAction was set to an unrecognized value
     */
    UnknownAction = 4,
    /**
     * GitResolutionMergeType was set to an unrecognized value
     */
    UnknownMergeType = 5,
    /**
     * Any error for which a more specific code doesn't apply
     */
    OtherError = 255,
}

export interface GitResolutionMergeContent extends GitResolution {
    mergeType?: GitResolutionMergeType;
    userMergedBlob?: GitBlobRef;
    userMergedContent?: number[];
}

export enum GitResolutionMergeType {
    Undecided = 0,
    TakeSourceContent = 1,
    TakeTargetContent = 2,
    AutoMerged = 3,
    UserMerged = 4,
}

export interface GitResolutionPathConflict extends GitResolution {
    action?: GitResolutionPathConflictAction;
    renamePath?: string;
}

export enum GitResolutionPathConflictAction {
    Undecided = 0,
    KeepSourceRenameTarget = 1,
    KeepSourceDeleteTarget = 2,
    KeepTargetRenameSource = 3,
    KeepTargetDeleteSource = 4,
}

export interface GitResolutionPickOneAction extends GitResolution {
    action?: GitResolutionWhichAction;
}

export interface GitResolutionRename1to2 extends GitResolutionMergeContent {
    action?: GitResolutionRename1to2Action;
}

export enum GitResolutionRename1to2Action {
    Undecided = 0,
    KeepSourcePath = 1,
    KeepTargetPath = 2,
    KeepBothFiles = 3,
}

/**
 * Resolution status of a conflict.
 */
export enum GitResolutionStatus {
    Unresolved = 0,
    PartiallyResolved = 1,
    Resolved = 2,
}

export enum GitResolutionWhichAction {
    Undecided = 0,
    PickSourceAction = 1,
    PickTargetAction = 2,
}

export interface GitRevert extends GitAsyncRefOperation {
    revertId?: number;
}

/**
 * This class contains the metadata of a service/extension posting a status.
 */
export interface GitStatus {
    /**
     * Reference links.
     */
    _links?: any;
    /**
     * Context of the status.
     */
    context?: GitStatusContext;
    /**
     * Identity that created the status.
     */
    createdBy?: VSSInterfaces.IdentityRef;
    /**
     * Creation date and time of the status.
     */
    creationDate?: Date;
    /**
     * Status description. Typically describes current state of the status.
     */
    description?: string;
    /**
     * Status identifier.
     */
    id?: number;
    /**
     * State of the status.
     */
    state?: GitStatusState;
    /**
     * URL with status details.
     */
    targetUrl?: string;
    /**
     * Last update date and time of the status.
     */
    updatedDate?: Date;
}

/**
 * Status context that uniquely identifies the status.
 */
export interface GitStatusContext {
    /**
     * Genre of the status. Typically name of the service/tool generating the status, can be empty.
     */
    genre?: string;
    /**
     * Name identifier of the status, cannot be null or empty.
     */
    name?: string;
}

/**
 * State of the status.
 */
export enum GitStatusState {
    /**
     * Status state not set. Default state.
     */
    NotSet = 0,
    /**
     * Status pending.
     */
    Pending = 1,
    /**
     * Status succeeded.
     */
    Succeeded = 2,
    /**
     * Status failed.
     */
    Failed = 3,
    /**
     * Status with an error.
     */
    Error = 4,
    /**
     * Status is not applicable to the target object.
     */
    NotApplicable = 5,
    /**
     * Status Partially Succeeded, build finished with warnings.
     */
    PartiallySucceeded = 6,
}

/**
 * An object describing the git suggestion.  Git suggestions are currently limited to suggested pull requests.
 */
export interface GitSuggestion {
    /**
     * Specific properties describing the suggestion.
     */
    properties?: { [key: string] : any; };
    /**
     * The type of suggestion (e.g. pull request).
     */
    type?: string;
}

export interface GitTargetVersionDescriptor extends GitVersionDescriptor {
    /**
     * Version string identifier (name of tag/branch, SHA1 of commit)
     */
    targetVersion?: string;
    /**
     * Version options - Specify additional modifiers to version (e.g Previous)
     */
    targetVersionOptions?: GitVersionOptions;
    /**
     * Version type (branch, tag, or commit). Determines how Id is interpreted
     */
    targetVersionType?: GitVersionType;
}

export interface GitTemplate {
    /**
     * Name of the Template
     */
    name?: string;
    /**
     * Type of the Template
     */
    type?: string;
}

export interface GitTreeDiff {
    /**
     * ObjectId of the base tree of this diff.
     */
    baseTreeId?: string;
    /**
     * List of tree entries that differ between the base and target tree.  Renames and object type changes are returned as a delete for the old object and add for the new object.  If a continuation token is returned in the response header, some tree entries are yet to be processed and may yield more diff entries. If the continuation token is not returned all the diff entries have been included in this response.
     */
    diffEntries?: GitTreeDiffEntry[];
    /**
     * ObjectId of the target tree of this diff.
     */
    targetTreeId?: string;
    /**
     * REST Url to this resource.
     */
    url?: string;
}

export interface GitTreeDiffEntry {
    /**
     * SHA1 hash of the object in the base tree, if it exists. Will be null in case of adds.
     */
    baseObjectId?: string;
    /**
     * Type of change that affected this entry.
     */
    changeType?: VersionControlChangeType;
    /**
     * Object type of the tree entry. Blob, Tree or Commit("submodule")
     */
    objectType?: GitObjectType;
    /**
     * Relative path in base and target trees.
     */
    path?: string;
    /**
     * SHA1 hash of the object in the target tree, if it exists. Will be null in case of deletes.
     */
    targetObjectId?: string;
}

export interface GitTreeDiffResponse {
    /**
     * The HTTP client methods find the continuation token header in the response and populate this field.
     */
    continuationToken?: string[];
    treeDiff?: GitTreeDiff;
}

export interface GitTreeEntryRef {
    /**
     * Blob or tree
     */
    gitObjectType?: GitObjectType;
    /**
     * Mode represented as octal string
     */
    mode?: string;
    /**
     * SHA1 hash of git object
     */
    objectId?: string;
    /**
     * Path relative to parent tree object
     */
    relativePath?: string;
    /**
     * Size of content
     */
    size?: number;
    /**
     * url to retrieve tree or blob
     */
    url?: string;
}

export interface GitTreeRef {
    _links?: any;
    /**
     * SHA1 hash of git object
     */
    objectId?: string;
    /**
     * Sum of sizes of all children
     */
    size?: number;
    /**
     * Blobs and trees under this tree
     */
    treeEntries?: GitTreeEntryRef[];
    /**
     * Url to tree
     */
    url?: string;
}

/**
 * User info and date for Git operations.
 */
export interface GitUserDate {
    /**
     * Date of the Git operation.
     */
    date?: Date;
    /**
     * Email address of the user performing the Git operation.
     */
    email?: string;
    /**
     * Url for the user's avatar.
     */
    imageUrl?: string;
    /**
     * Name of the user performing the Git operation.
     */
    name?: string;
}

export interface GitVersionDescriptor {
    /**
     * Version string identifier (name of tag/branch, SHA1 of commit)
     */
    version?: string;
    /**
     * Version options - Specify additional modifiers to version (e.g Previous)
     */
    versionOptions?: GitVersionOptions;
    /**
     * Version type (branch, tag, or commit). Determines how Id is interpreted
     */
    versionType?: GitVersionType;
}

/**
 * Accepted types of version options
 */
export enum GitVersionOptions {
    /**
     * Not specified
     */
    None = 0,
    /**
     * Commit that changed item prior to the current version
     */
    PreviousChange = 1,
    /**
     * First parent of commit (HEAD^)
     */
    FirstParent = 2,
}

/**
 * Accepted types of version
 */
export enum GitVersionType {
    /**
     * Interpret the version as a branch name
     */
    Branch = 0,
    /**
     * Interpret the version as a tag name
     */
    Tag = 1,
    /**
     * Interpret the version as a commit ID (SHA1)
     */
    Commit = 2,
}

/**
 * Globally unique key for a repository.
 */
export interface GlobalGitRepositoryKey {
    /**
     * Team Project Collection ID of the collection for the repository.
     */
    collectionId?: string;
    /**
     * Team Project ID of the project for the repository.
     */
    projectId: string;
    /**
     * ID of the repository.
     */
    repositoryId: string;
}

export interface HistoryEntry<T> {
    /**
     * The Change list (changeset/commit/shelveset) for this point in history
     */
    changeList?: ChangeList<T>;
    /**
     * The change made to the item from this change list (only relevant for File history, not folders)
     */
    itemChangeType?: VersionControlChangeType;
    /**
     * The path of the item at this point in history (only relevant for File history, not folders)
     */
    serverItem?: string;
}

/**
 * Identity information including a vote on a pull request.
 */
export interface IdentityRefWithVote extends VSSInterfaces.IdentityRef {
    /**
     * Indicates if this reviewer has declined to review this pull request.
     */
    hasDeclined?: boolean;
    /**
     * Indicates if this reviewer is flagged for attention on this pull request.
     */
    isFlagged?: boolean;
    /**
     * Indicates if this approve vote should still be handled even though vote didn't change.
     */
    isReapprove?: boolean;
    /**
     * Indicates if this is a required reviewer for this pull request. <br /> Branches can have policies that require particular reviewers are required for pull requests.
     */
    isRequired?: boolean;
    /**
     * URL to retrieve information about this identity
     */
    reviewerUrl?: string;
    /**
     * Vote on a pull request:<br /> 10 - approved 5 - approved with suggestions 0 - no vote -5 - waiting for author -10 - rejected 15 - bypassed / not applicable; satisfies required reviewer requirements without counting as a generic approval
     */
    vote?: number;
    /**
     * Groups or teams that this reviewer contributed to. <br /> Groups and teams can be reviewers on pull requests but can not vote directly.  When a member of the group or team votes, that vote is rolled up into the group or team vote.  VotedFor is a list of such votes.
     */
    votedFor?: IdentityRefWithVote[];
}

export interface ImportRepositoryValidation {
    gitSource?: GitImportGitSource;
    password?: string;
    tfvcSource?: GitImportTfvcSource;
    username?: string;
}

export interface IncludedGitCommit {
    commitId?: string;
    commitTime?: Date;
    parentCommitIds?: string[];
    repositoryId?: string;
}

/**
 * Real time event (SignalR) for IsDraft update on a pull request
 */
export interface IsDraftUpdatedEvent extends RealTimePullRequestEvent {
}

export interface ItemContent {
    content?: string;
    contentType?: ItemContentType;
}

export enum ItemContentType {
    RawText = 0,
    Base64Encoded = 1,
}

/**
 * Optional details to include when returning an item model
 */
export interface ItemDetailsOptions {
    /**
     * If true, include metadata about the file type
     */
    includeContentMetadata?: boolean;
    /**
     * Specifies whether to include children (OneLevel), all descendants (Full) or None for folder items
     */
    recursionLevel?: VersionControlRecursionType;
}

export interface ItemModel {
    _links?: any;
    content?: string;
    contentMetadata?: FileContentMetadata;
    isFolder?: boolean;
    isSymLink?: boolean;
    path?: string;
    url?: string;
}

/**
 * The reason for which the pull request iteration was created.
 */
export enum IterationReason {
    Push = 0,
    ForcePush = 1,
    Create = 2,
    Rebase = 4,
    Unknown = 8,
    Retarget = 16,
    ResolveConflicts = 32,
}

/**
 * Real time event (SignalR) for updated labels on a pull request
 */
export interface LabelsUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * The class to represent the line diff block
 */
export interface LineDiffBlock {
    /**
     * Type of change that was made to the block.
     */
    changeType?: LineDiffBlockChangeType;
    /**
     * Line number where this block starts in modified file.
     */
    modifiedLineNumberStart?: number;
    /**
     * Count of lines in this block in modified file.
     */
    modifiedLinesCount?: number;
    /**
     * Line number where this block starts in original file.
     */
    originalLineNumberStart?: number;
    /**
     * Count of lines in this block in original file.
     */
    originalLinesCount?: number;
}

/**
 * Type of change for a line diff block
 */
export enum LineDiffBlockChangeType {
    /**
     * No change - both the blocks are identical
     */
    None = 0,
    /**
     * Lines were added to the block in the modified file
     */
    Add = 1,
    /**
     * Lines were deleted from the block in the original file
     */
    Delete = 2,
    /**
     * Lines were modified
     */
    Edit = 3,
}

/**
 * The class to represent a detailed line diff block with line content
 */
export interface LineDiffBlockDetail {
    /**
     * Type of change that was made to the block.
     */
    changeType?: LineDiffBlockChangeType;
    /**
     * Line number where this block starts in modified file.
     */
    modifiedLineNumberStart?: number;
    /**
     * Modified lines of content in this block.
     */
    modifiedLines?: string[];
    /**
     * Count of lines in this block in modified file.
     */
    modifiedLinesCount?: number;
    /**
     * Line number where this block starts in original file.
     */
    originalLineNumberStart?: number;
    /**
     * Original lines of content in this block.
     */
    originalLines?: string[];
    /**
     * Count of lines in this block in original file.
     */
    originalLinesCount?: number;
}

/**
 * Real time event (SignalR) for a merge completed on a pull request
 */
export interface MergeCompletedEvent extends RealTimePullRequestEvent {
}

/**
 * An Enterprise Live Migration
 */
export interface Migration {
    /**
     * The name of the agent pool used to run the migration pipeline.
     */
    agentPoolName?: string;
    /**
     * The identity that last changed this migration.
     */
    changedBy?: VSSInterfaces.IdentityRef;
    /**
     * The UTC date/time this migration was last changed.
     */
    changedDate?: Date;
    /**
     * The UTC date/time of the last successful code synchronization pass.
     */
    codeSyncDate?: Date;
    /**
     * Configuration options for the migration.
     */
    configOptions?: ElmConfigOptions;
    /**
     * The identity that created this migration.
     */
    createdBy?: VSSInterfaces.IdentityRef;
    /**
     * The UTC date/time this migration was created.
     */
    createdDate?: Date;
    /**
     * The error that caused this migration to fail.
     */
    errorMessage?: string;
    /**
     * The UTC date/time of the last successful pull request synchronization pass.
     */
    pullRequestSyncDate?: Date;
    /**
     * RepositoryId
     */
    repositoryId?: string;
    /**
     * The UTC date/time representing when the cutover is to occur.
     */
    scheduledCutoverDate?: Date;
    /**
     * The pre-migration validation policies that are being skipped.
     */
    skipValidation?: SkipValidationPolicy;
    /**
     * The current stage of the migration (Queued, Validation, Synchronization, Cutover, Migrated).
     */
    stage?: MigrationStage;
    /**
     * If the migration is 'active', 'complete', or 'failed'.
     */
    status?: MigrationStatus;
    /**
     * The ID of the user that will end up owning the migrated repository.
     */
    targetOwnerUserId: string;
    /**
     * URL identifying the destination respository of migration.
     */
    targetRepository: string;
    /**
     * True if the migration should only perform pre-migration validation.
     */
    validateOnly?: boolean;
    /**
     * A list of any issues found during pre-migration checks.
     */
    validationIssues?: string[];
}

/**
 * The current stage of an Enterprise Live Migration.
 */
export enum MigrationStage {
    /**
     * The migration has been created but pre-check validation has not started yet.
     */
    Queued = 0,
    /**
     * Pre-check validation is in progress.
     */
    Validation = 1,
    /**
     * Code and PR synchronization is in progress.
     */
    Synchronization = 2,
    /**
     * The migration is in the cutover phase.
     */
    Cutover = 3,
    /**
     * The migration has been fully migrated.
     */
    Migrated = 4,
    /**
     * Initial backfill is complete. Delta synchronization continues until cutover is scheduled.
     */
    ReadyForCutover = 5,
    /**
     * GitHub migration provisioning failed; the migration will retry synchronization on the next job run without re-running validation.
     */
    Degraded = 6,
    /**
     * Cutover is blocked because failed or blocked resources were detected. The user must review failures and approve before cutover can proceed.
     */
    ReviewForCutover = 7,
}

/**
 * The status of an Enterprise Live Migration.
 */
export enum MigrationStatus {
    /**
     * The migration is active.
     */
    Active = 0,
    /**
     * The migration has completed successfully.
     */
    Completed = 1,
    /**
     * The migration has completed with a failure. The error details can be found in the Migration.Error property.
     */
    Failed = 2,
    /**
     * The migration was paused.
     */
    Paused = 3,
}

/**
 * Classification of a pipeline being rewired.
 */
export enum PipelineClassification {
    /**
     * Classification has not been determined yet.
     */
    Unknown = 0,
    /**
     * Pipeline is in the same project, uses only self repo, no cross-repo templates.
     */
    Simple = 1,
    /**
     * Pipeline uses extends/template from the same repo (resolves via self).
     */
    SameRepoTemplates = 2,
    /**
     * Pipeline references templates from another repo via resources.repositories.
     */
    CrossRepoTemplates = 3,
    /**
     * Pipeline checks out multiple repos including the migrated one.
     */
    MultiRepoCheckout = 4,
    /**
     * Pipeline YAML lives in a different repo; the migrated repo is referenced in resources.
     */
    SeparatePipelineRepo = 5,
    /**
     * Pipeline is in a different AzDO project than the migrated repo.
     */
    CrossProject = 6,
}

/**
 * A classification finding for a pipeline. Each finding represents a characteristic that makes the pipeline complex (e.g., cross-repo references, multi-checkout). A pipeline with zero findings is Simple.
 */
export interface PipelineClassificationFinding {
    /**
     * External repositories involved in the finding, if any.
     */
    affectedRepositories?: string[];
    /**
     * User-facing description of the issue.
     */
    description?: string;
    /**
     * Short stable identifier for the rule that produced this finding.
     */
    ruleName?: string;
}

/**
 * Represents the rewiring state of a single pipeline within a migration.
 */
export interface PipelineRewireEntry {
    /**
     * True if the user has acknowledged this pipeline (e.g., confirmed a complex pipeline has been manually fixed). Acknowledged pipelines do not block cutover.
     */
    acknowledged?: boolean;
    /**
     * The classification of the pipeline.
     */
    classification?: PipelineClassification;
    /**
     * The build definition ID of the clone pipeline, if one has been created.
     */
    cloneDefinitionId?: number;
    /**
     * The YAML filename of the clone on the elm/migrations branch (for complex cases only).
     */
    cloneYamlFile?: string;
    /**
     * The build definition ID of the pipeline.
     */
    definitionId?: number;
    /**
     * Error message if the pipeline rewiring failed.
     */
    errorMessage?: string;
    /**
     * Classification findings that describe why this pipeline is complex. Empty for Simple pipelines.
     */
    findings?: PipelineClassificationFinding[];
    /**
     * The name of the pipeline definition.
     */
    name?: string;
    /**
     * The folder path of the pipeline definition.
     */
    path?: string;
    /**
     * The project ID containing this pipeline.
     */
    projectId?: string;
    /**
     * The project name containing this pipeline.
     */
    projectName?: string;
    /**
     * List of repositories referenced by this pipeline that need mappings. Populated when Status is "needsMappings".
     */
    requiredMappings?: RepositoryReference[];
    /**
     * The current rewiring status.
     */
    status?: PipelineRewireStatus;
    /**
     * The YAML filename used by the pipeline definition.
     */
    yamlFilename?: string;
}

/**
 * Response containing the pipeline rewiring configuration and status for a migration.
 */
export interface PipelineRewireResponse {
    /**
     * The list of pipelines and their rewiring status.
     */
    pipelines?: PipelineRewireEntry[];
    /**
     * The GitHub Enterprise service connection ID used for pipeline clones.
     */
    serviceConnectionId?: string;
}

/**
 * The rewiring status of a pipeline.
 */
export enum PipelineRewireStatus {
    /**
     * Pipeline has been submitted but classification has not started.
     */
    Pending = 0,
    /**
     * Pipeline is being classified.
     */
    Classifying = 1,
    /**
     * Pre-checks passed. Ready for rewiring.
     */
    PreCheckPassed = 2,
    /**
     * Pre-checks failed.
     */
    PreCheckFailed = 3,
    /**
     * Pipeline has cross-repo references that require repository mappings from the user.
     */
    NeedsMappings = 4,
    /**
     * A clone definition has been created for testing.
     */
    CloneCreated = 5,
    /**
     * Rewiring is complete — clone created and ready or original swapped at cutover.
     */
    Rewired = 8,
    /**
     * The original pipeline has been swapped to point at GitHub. Cutover complete.
     */
    SwapComplete = 9,
    /**
     * Rewiring failed.
     */
    Failed = 10,
    /**
     * Clone YAML has been written to the AzDO source repo's <c>elm/migrations</c> branch and is waiting for ELM code sync to mirror it to GitHub before the clone BuildDefinition can be created. Each sync cycle re-checks GitHub for the snapshotted commit; once visible the entry advances to CloneCreated.
     */
    AwaitingCodeSync = 11,
}

/**
 * Real time event (SignalR) for a policy evaluation update on a pull request
 */
export interface PolicyEvaluationUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * The status of a pull request merge.
 */
export enum PullRequestAsyncStatus {
    /**
     * Status is not set. Default state.
     */
    NotSet = 0,
    /**
     * Pull request merge is queued.
     */
    Queued = 1,
    /**
     * Pull request merge failed due to conflicts.
     */
    Conflicts = 2,
    /**
     * Pull request merge succeeded.
     */
    Succeeded = 3,
    /**
     * Pull request merge rejected by policy.
     */
    RejectedByPolicy = 4,
    /**
     * Pull request merge failed.
     */
    Failure = 5,
}

/**
 * Real time event (SignalR) for pull request creation
 */
export interface PullRequestCreatedEvent extends RealTimePullRequestEvent {
}

/**
 * The specific type of a pull request merge failure.
 */
export enum PullRequestMergeFailureType {
    /**
     * Type is not set. Default type.
     */
    None = 0,
    /**
     * Pull request merge failure type unknown.
     */
    Unknown = 1,
    /**
     * Pull request merge failed due to case mismatch.
     */
    CaseSensitive = 2,
    /**
     * Pull request merge failed due to an object being too large.
     */
    ObjectTooLarge = 3,
}

/**
 * Status of a pull request.
 */
export enum PullRequestStatus {
    /**
     * Status not set. Default state.
     */
    NotSet = 0,
    /**
     * Pull request is active.
     */
    Active = 1,
    /**
     * Pull request is abandoned.
     */
    Abandoned = 2,
    /**
     * Pull request is completed.
     */
    Completed = 3,
    /**
     * Used in pull request search criteria to include all statuses.
     */
    All = 4,
}

/**
 * Initial config contract sent to extensions creating tabs on the pull request page
 */
export interface PullRequestTabExtensionConfig {
    pullRequestId?: number;
    repositoryId?: string;
}

/**
 * Specifies the desired type of time range for pull requests queries.
 */
export enum PullRequestTimeRangeType {
    /**
     * The date when the pull request was created.
     */
    Created = 1,
    /**
     * The date when the pull request was closed (completed, abandoned, or merged externally).
     */
    Closed = 2,
}

/**
 * Base contract for a real time pull request event (SignalR)
 */
export interface RealTimePullRequestEvent {
    /**
     * The id of this event. Can be used to track send/receive state between client and server.
     */
    eventId?: string;
    /**
     * The id of the pull request this event was generated for.
     */
    pullRequestId?: number;
}

export enum RefFavoriteType {
    Invalid = 0,
    Folder = 1,
    Ref = 2,
}

/**
 * Maps an AzDO repository to its GitHub counterpart for cross-repo pipeline rewiring. Used when a pipeline references templates or resources from another AzDO repo that has been (or will be) migrated to GitHub.
 */
export interface RepositoryMapping {
    /**
     * The AzDO repository GUID of the source repository.
     */
    sourceRepositoryId: string;
    /**
     * The GitHub target repository in "owner/repo" format.
     */
    targetRepository: string;
}

/**
 * Describes a repository referenced by a pipeline that may need a mapping for cross-repo rewiring. Surfaced in RequiredMappings when the pipeline status is NeedsMappings.
 */
export interface RepositoryReference {
    /**
     * The AzDO repository GUID, if resolvable.
     */
    repositoryId?: string;
    /**
     * The repository name as referenced in the YAML (e.g. "MyProject/TemplatesRepo").
     */
    repositoryName: string;
    /**
     * The repository type as declared in the YAML (e.g. "git", "github").
     */
    repositoryType?: string;
}

/**
 * Real time event (SignalR) for when the target branch of a pull request is changed
 */
export interface RetargetEvent extends RealTimePullRequestEvent {
}

/**
 * Real time event (SignalR) for an update to reviewers on a pull request
 */
export interface ReviewersUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Real time event (SignalR) for reviewer votes being reset on a pull request
 */
export interface ReviewersVotesResetEvent extends RealTimePullRequestEvent {
}

/**
 * Real time event (SignalR) for a reviewer vote update on a pull request
 */
export interface ReviewerVoteUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Context used while sharing a pull request.
 */
export interface ShareNotificationContext {
    /**
     * Optional user note or message.
     */
    message?: string;
    /**
     * Identities of users who will receive a share notification.
     */
    receivers?: VSSInterfaces.IdentityRef[];
}

/**
 * Flags that identify which pre-migration validation policies to skip.
 */
export enum SkipValidationPolicy {
    /**
     * Do not skip any validation policies.
     */
    None = 0,
    /**
     * Skip the active pull request count policy.
     */
    ActivePullRequestCount = 1,
    /**
     * Skip the pull request delta size policy.
     */
    PullRequestDeltaSize = 2,
    /**
     * Skip the agent pool exists policy.
     */
    AgentPoolExists = 4,
    /**
     * Skip the max file size policy.
     */
    MaxFileSize = 8,
    /**
     * Skip the max pull request size policy.
     */
    MaxPullRequestSize = 16,
    /**
     * Skip the max push pack size policy.
     */
    MaxPushPackSize = 32,
    /**
     * Skip the max reference name length policy.
     */
    MaxReferenceNameLength = 64,
    /**
     * Skip the target repository does not exist policy.
     */
    TargetRepositoryDoesNotExist = 256,
    /**
     * Deprecated. Git LFS migration is supported, so this flag has no effect. Retained for compatibility with existing requests and persisted migrations.
     */
    SourceRepositoryContainsLfsObjects = 512,
    /**
     * Skip the source repository read-only (maintenance) check policy.
     */
    SourceRepositoryNotReadOnly = 1024,
    /**
     * Skip provisioning of Boards GitHub connection.
     */
    BoardsGitHubConnectionProvisioning = 2048,
    /**
     * Skip all validation policies.
     */
    All = 2147483647,
}

export interface SourceToTargetRef {
    /**
     * The source ref to copy. For example, refs/heads/master.
     */
    sourceRef?: string;
    /**
     * The target ref to update. For example, refs/heads/master.
     */
    targetRef?: string;
}

/**
 * Real time event (SignalR) for an added status on a pull request
 */
export interface StatusAddedEvent extends RealTimePullRequestEvent {
}

/**
 * Real time event (SignalR) for deleted statuses on a pull request
 */
export interface StatusesDeletedEvent extends RealTimePullRequestEvent {
}

/**
 * Real time event (SignalR) for a status update on a pull request
 */
export interface StatusUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Request to submit pipelines for rewiring as part of an Enterprise Live Migration.
 */
export interface SubmitPipelinesRequest {
    /**
     * The build definition IDs of the pipelines to rewire.
     */
    pipelineIds: number[];
    /**
     * Optional mappings for cross-repo references. When a pipeline's YAML references another AzDO repository (via resources.repositories), this mapping tells us which GitHub repository it corresponds to. Not required for simple pipelines.
     */
    repositoryMappings?: RepositoryMapping[];
    /**
     * The ID of the GitHub service connection to use for the rewired pipelines. This must be a project-scoped service connection with access to the target GitHub org.
     */
    serviceConnectionId: string;
}

/**
 * Represents a Supported IDE entity.
 */
export interface SupportedIde {
    /**
     * The download URL for the IDE.
     */
    downloadUrl?: string;
    /**
     * The type of the IDE.
     */
    ideType?: SupportedIdeType;
    /**
     * The name of the IDE.
     */
    name?: string;
    /**
     * The URL to open the protocol handler for the IDE.
     */
    protocolHandlerUrl?: string;
    /**
     * A list of SupportedPlatforms.
     */
    supportedPlatforms?: string[];
}

/**
 * Enumeration that represents the types of IDEs supported.
 */
export enum SupportedIdeType {
    Unknown = 0,
    AndroidStudio = 1,
    AppCode = 2,
    CLion = 3,
    DataGrip = 4,
    Eclipse = 13,
    IntelliJ = 5,
    MPS = 6,
    PhpStorm = 7,
    PyCharm = 8,
    RubyMine = 9,
    Tower = 10,
    VisualStudio = 11,
    VSCode = 14,
    WebStorm = 12,
}

/**
 * Operator used for filtering pull requests by tags/labels.
 */
export enum TagsFilterOperator {
    /**
     * Pull request must have ALL specified tags.
     */
    And = 0,
    /**
     * Pull request must have AT LEAST ONE of the specified tags.
     */
    Or = 1,
}

/**
 * Class representing a branch object.
 */
export interface TfvcBranch extends TfvcBranchRef {
    /**
     * List of children for the branch.
     */
    children?: TfvcBranch[];
    /**
     * List of branch mappings.
     */
    mappings?: TfvcBranchMapping[];
    /**
     * Path of the branch's parent.
     */
    parent?: TfvcShallowBranchRef;
    /**
     * List of paths of the related branches.
     */
    relatedBranches?: TfvcShallowBranchRef[];
}

/**
 * A branch mapping.
 */
export interface TfvcBranchMapping {
    /**
     * Depth of the branch.
     */
    depth?: string;
    /**
     * Server item for the branch.
     */
    serverItem?: string;
    /**
     * Type of the branch.
     */
    type?: string;
}

/**
 * Metadata for a branchref.
 */
export interface TfvcBranchRef extends TfvcShallowBranchRef {
    /**
     * A collection of REST reference links.
     */
    _links?: any;
    /**
     * Creation date of the branch.
     */
    createdDate?: Date;
    /**
     * Branch description.
     */
    description?: string;
    /**
     * Is the branch deleted?
     */
    isDeleted?: boolean;
    /**
     * Alias or display name of user
     */
    owner?: VSSInterfaces.IdentityRef;
    /**
     * URL to retrieve the item.
     */
    url?: string;
}

/**
 * A change.
 */
export interface TfvcChange extends Change<TfvcItem> {
    /**
     * List of merge sources in case of rename or branch creation.
     */
    mergeSources?: TfvcMergeSource[];
    /**
     * Version at which a (shelved) change was pended against
     */
    pendingVersion?: number;
}

/**
 * A collection of changes.
 */
export interface TfvcChangeset extends TfvcChangesetRef {
    /**
     * Changeset Account Id also known as Organization Id.
     */
    accountId?: string;
    /**
     * List of associated changes.
     */
    changes?: TfvcChange[];
    /**
     * List of Checkin Notes for the changeset.
     */
    checkinNotes?: CheckinNote[];
    /**
     * Changeset collection Id.
     */
    collectionId?: string;
    /**
     * True if more changes are available.
     */
    hasMoreChanges?: boolean;
    /**
     * Policy Override for the changeset.
     */
    policyOverride?: TfvcPolicyOverrideInfo;
    /**
     * Team Project Ids for the changeset.
     */
    teamProjectIds?: string[];
    /**
     * List of work items associated with the changeset.
     */
    workItems?: AssociatedWorkItem[];
}

/**
 * Metadata for a changeset.
 */
export interface TfvcChangesetRef {
    /**
     * A collection of REST reference links.
     */
    _links?: any;
    /**
     * Alias or display name of user.
     */
    author?: VSSInterfaces.IdentityRef;
    /**
     * Changeset Id.
     */
    changesetId?: number;
    /**
     * Alias or display name of user.
     */
    checkedInBy?: VSSInterfaces.IdentityRef;
    /**
     * Comment for the changeset.
     */
    comment?: string;
    /**
     * Was the Comment result truncated?
     */
    commentTruncated?: boolean;
    /**
     * Creation date of the changeset.
     */
    createdDate?: Date;
    /**
     * URL to retrieve the item.
     */
    url?: string;
}

/**
 * Criteria used in a search for change lists.
 */
export interface TfvcChangesetSearchCriteria {
    /**
     * Alias or display name of user who made the changes.
     */
    author?: string;
    /**
     * Whether or not to follow renames for the given item being queried.
     */
    followRenames?: boolean;
    /**
     * If provided, only include changesets created after this date (string).
     */
    fromDate?: string;
    /**
     * If provided, only include changesets after this changesetID.
     */
    fromId?: number;
    /**
     * Whether to include the _links field on the shallow references.
     */
    includeLinks?: boolean;
    /**
     * Path of item to search under.
     */
    itemPath?: string;
    mappings?: TfvcMappingFilter[];
    /**
     * If provided, only include changesets created before this date (string).
     */
    toDate?: string;
    /**
     * If provided, a version descriptor for the latest change list to include.
     */
    toId?: number;
}

/**
 * Request body for Get batched changesets.
 */
export interface TfvcChangesetsRequestData {
    /**
     * List of changeset Ids.
     */
    changesetIds?: number[];
    /**
     * Max length of the comment.
     */
    commentLength?: number;
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
}

export interface TfvcCheckinEventData {
    changeset?: TfvcChangeset;
    project?: TfsCoreInterfaces.TeamProjectReference;
}

export interface TfvcHistoryEntry extends HistoryEntry<TfvcItem> {
    /**
     * The encoding of the item at this point in history (only relevant for File history, not folders)
     */
    encoding?: number;
    /**
     * The file id of the item at this point in history (only relevant for File history, not folders)
     */
    fileId?: number;
}

/**
 * Metadata for an item.
 */
export interface TfvcItem extends ItemModel {
    /**
     * Item changed datetime.
     */
    changeDate?: Date;
    /**
     * Greater than 0 if item is deleted.
     */
    deletionId?: number;
    /**
     * File encoding from database, -1 represents binary.
     */
    encoding?: number;
    /**
     * MD5 hash as a base 64 string, applies to files only.
     */
    hashValue?: string;
    /**
     * True if item is a branch.
     */
    isBranch?: boolean;
    /**
     * True if there is a change pending.
     */
    isPendingChange?: boolean;
    /**
     * The size of the file, if applicable.
     */
    size?: number;
    /**
     * Changeset version Id.
     */
    version?: number;
}

/**
 * Item path and Version descriptor properties
 */
export interface TfvcItemDescriptor {
    /**
     * Item path.
     */
    path?: string;
    /**
     * Defaults to OneLevel.
     */
    recursionLevel?: VersionControlRecursionType;
    /**
     * Specify the desired version, can be null or empty string only if VersionType is latest or tip.
     */
    version?: string;
    /**
     * Defaults to None.
     */
    versionOption?: TfvcVersionOption;
    /**
     * Defaults to Latest.
     */
    versionType?: TfvcVersionType;
}

/**
 * Metadata for an item including the previous hash value for files.
 */
export interface TfvcItemPreviousHash extends TfvcItem {
    /**
     * MD5 hash as a base 64 string, applies to files only.
     */
    previousHashValue?: string;
}

/**
 * Request body used by Get Items Batch
 */
export interface TfvcItemRequestData {
    /**
     * If true, include metadata about the file type
     */
    includeContentMetadata?: boolean;
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    itemDescriptors?: TfvcItemDescriptor[];
}

/**
 * Metadata for a label.
 */
export interface TfvcLabel extends TfvcLabelRef {
    /**
     * List of items.
     */
    items?: TfvcItem[];
}

/**
 * Metadata for a Label.
 */
export interface TfvcLabelRef {
    /**
     * Collection of reference links.
     */
    _links?: any;
    /**
     * Label description.
     */
    description?: string;
    /**
     * Label Id.
     */
    id?: number;
    /**
     * Label scope.
     */
    labelScope?: string;
    /**
     * Last modified datetime for the label.
     */
    modifiedDate?: Date;
    /**
     * Label name.
     */
    name?: string;
    /**
     * Label owner.
     */
    owner?: VSSInterfaces.IdentityRef;
    /**
     * Label Url.
     */
    url?: string;
}

export interface TfvcLabelRequestData {
    /**
     * Whether to include the _links field on the shallow references
     */
    includeLinks?: boolean;
    itemLabelFilter?: string;
    labelScope?: string;
    maxItemCount?: number;
    name?: string;
    owner?: string;
}

/**
 * MappingFilter can be used to include or exclude specific paths.
 */
export interface TfvcMappingFilter {
    /**
     * True if ServerPath should be excluded.
     */
    exclude?: boolean;
    /**
     * Path to be included or excluded.
     */
    serverPath?: string;
}

export interface TfvcMergeSource {
    /**
     * Indicates if this a rename source. If false, it is a merge source.
     */
    isRename?: boolean;
    /**
     * The server item of the merge source.
     */
    serverItem?: string;
    /**
     * Start of the version range.
     */
    versionFrom?: number;
    /**
     * End of the version range.
     */
    versionTo?: number;
}

/**
 * Policy failure information.
 */
export interface TfvcPolicyFailureInfo {
    /**
     * Policy failure message.
     */
    message?: string;
    /**
     * Name of the policy that failed.
     */
    policyName?: string;
}

/**
 * Information on the policy override.
 */
export interface TfvcPolicyOverrideInfo {
    /**
     * Overidden policy comment.
     */
    comment?: string;
    /**
     * Information on the failed policy that was overridden.
     */
    policyFailures?: TfvcPolicyFailureInfo[];
}

/**
 * This is the shallow branchref class.
 */
export interface TfvcShallowBranchRef {
    /**
     * Path for the branch.
     */
    path?: string;
}

/**
 * Metadata for a shelveset.
 */
export interface TfvcShelveset extends TfvcShelvesetRef {
    /**
     * List of changes.
     */
    changes?: TfvcChange[];
    /**
     * List of checkin notes.
     */
    notes?: CheckinNote[];
    /**
     * Policy override information if applicable.
     */
    policyOverride?: TfvcPolicyOverrideInfo;
    /**
     * List of associated workitems.
     */
    workItems?: AssociatedWorkItem[];
}

/**
 * Metadata for a shallow shelveset.
 */
export interface TfvcShelvesetRef {
    /**
     * List of reference links for the shelveset.
     */
    _links?: any;
    /**
     * Shelveset comment.
     */
    comment?: string;
    /**
     * Shelveset comment truncated as applicable.
     */
    commentTruncated?: boolean;
    /**
     * Shelveset create date.
     */
    createdDate?: Date;
    /**
     * Shelveset Id.
     */
    id?: string;
    /**
     * Shelveset name.
     */
    name?: string;
    /**
     * Shelveset Owner.
     */
    owner?: VSSInterfaces.IdentityRef;
    /**
     * Shelveset Url.
     */
    url?: string;
}

export interface TfvcShelvesetRequestData {
    /**
     * Whether to include policyOverride and notes Only applies when requesting a single deep shelveset
     */
    includeDetails?: boolean;
    /**
     * Whether to include the _links field on the shallow references. Does not apply when requesting a single deep shelveset object. Links will always be included in the deep shelveset.
     */
    includeLinks?: boolean;
    /**
     * Whether to include workItems
     */
    includeWorkItems?: boolean;
    /**
     * Max number of changes to include
     */
    maxChangeCount?: number;
    /**
     * Max length of comment
     */
    maxCommentLength?: number;
    /**
     * Shelveset name
     */
    name?: string;
    /**
     * Owner's ID. Could be a name or a guid.
     */
    owner?: string;
}

export interface TfvcStatistics {
    /**
     * Id of the last changeset the stats are based on.
     */
    changesetId?: number;
    /**
     * Count of files at the requested scope.
     */
    fileCountTotal?: number;
}

/**
 * Version descriptor properties.
 */
export interface TfvcVersionDescriptor {
    /**
     * Version object.
     */
    version?: string;
    versionOption?: TfvcVersionOption;
    versionType?: TfvcVersionType;
}

/**
 * Options for Version handling.
 */
export enum TfvcVersionOption {
    /**
     * None.
     */
    None = 0,
    /**
     * Return the previous version.
     */
    Previous = 1,
    /**
     * Only usuable with versiontype MergeSource and integer versions, uses RenameSource identifier instead of Merge identifier.
     */
    UseRename = 2,
}

/**
 * Type of Version object
 */
export enum TfvcVersionType {
    /**
     * Version is treated as a ChangesetId.
     */
    None = 0,
    /**
     * Version is treated as a ChangesetId.
     */
    Changeset = 1,
    /**
     * Version is treated as a Shelveset name and owner.
     */
    Shelveset = 2,
    /**
     * Version is treated as a Change.
     */
    Change = 3,
    /**
     * Version is treated as a Date.
     */
    Date = 4,
    /**
     * If Version is defined the Latest of that Version will be used, if no version is defined the latest ChangesetId will be used.
     */
    Latest = 5,
    /**
     * Version will be treated as a Tip, if no version is defined latest will be used.
     */
    Tip = 6,
    /**
     * Version will be treated as a MergeSource.
     */
    MergeSource = 7,
}

/**
 * Real time event (SignalR) for a title/description update on a pull request
 */
export interface TitleDescriptionUpdatedEvent extends RealTimePullRequestEvent {
}

/**
 * Request to update an Enterprise Live Migration.
 */
export interface UpdateMigrationRequest {
    /**
     * The number of failed and blocked resources the user has reviewed and accepted. Required when approving cutover for a migration in the ReviewForCutover stage. Must match the current total failure count; rejected if the count has changed. Set to int.MaxValue to accept all failures (requires AllowBlanketCutoverApproval feature flag).
     */
    cutoverFailureAcceptedCount?: number;
    /**
     * Set to true to acknowledge that all rewired pipelines have been verified. Required for cutover when RequiresPipelineVerificationAcknowledgment is true. Independent of CutoverFailureAcceptedCount.
     */
    pipelinesVerified?: boolean;
    /**
     * The UTC date/time representing when the cutover is to occur.
     */
    scheduledCutoverDate?: Date;
    /**
     * The status requested for the migration. Allowed values are "Active" and "Paused".
     */
    statusRequested?: MigrationStatus;
    /**
     * True if the migration should only perform pre-migration validation.
     */
    validateOnly?: boolean;
}

/**
 * Request to update the pipeline rewiring configuration for a migration. All fields are optional — only provided fields are applied.
 */
export interface UpdatePipelinesRequest {
    /**
     * Pipeline definition IDs to acknowledge. Acknowledged pipelines (including complex or failed ones) do not block cutover.
     */
    acknowledgePipelineIds?: number[];
    /**
     * Pipeline definition IDs to add to the rewiring selection.
     */
    addPipelineIds?: number[];
    /**
     * Pipeline definition IDs to remove from the rewiring selection. If a clone exists for a removed pipeline, it will be deleted.
     */
    removePipelineIds?: number[];
    /**
     * Repository mappings to add or update. Merged by SourceRepositoryId — if a mapping for the same source repo already exists, it is replaced.
     */
    repositoryMappings?: RepositoryMapping[];
    /**
     * Pipeline definition IDs to retry. Matching entries in Failed status are reset so the next sync cycle retries them. One-shot: the reset happens immediately and the IDs are not persisted.
     */
    retryFailedPipelineIds?: number[];
    /**
     * Updated GitHub service connection ID.
     */
    serviceConnectionId?: string;
}

export interface UpdateRefsRequest {
    refUpdateRequests?: GitRefUpdate[];
    updateMode?: GitRefUpdateMode;
}

export enum VersionControlChangeType {
    None = 0,
    Add = 1,
    Edit = 2,
    Encoding = 4,
    Rename = 8,
    Delete = 16,
    Undelete = 32,
    Branch = 64,
    Merge = 128,
    Lock = 256,
    Rollback = 512,
    SourceRename = 1024,
    TargetRename = 2048,
    Property = 4096,
    All = 8191,
}

export interface VersionControlProjectInfo {
    defaultSourceControlType?: TfsCoreInterfaces.SourceControlTypes;
    project?: TfsCoreInterfaces.TeamProjectReference;
    supportsGit?: boolean;
    supportsTFVC?: boolean;
}

export enum VersionControlRecursionType {
    /**
     * Only return the specified item.
     */
    None = 0,
    /**
     * Return the specified item and its direct children.
     */
    OneLevel = 1,
    /**
     * Return the specified item and its direct children, as well as recursive chains of nested child folders that only contain a single folder.
     */
    OneLevelPlusNestedEmptyFolders = 4,
    /**
     * Return specified item and all descendants
     */
    Full = 120,
}

export var TypeInfo = {
    AdvSecEnablementStatus: <any>{
    },
    Attachment: <any>{
    },
    BillableCommitterDetail: <any>{
    },
    Change: <any>{
    },
    ChangeList: <any>{
    },
    Comment: <any>{
    },
    CommentThread: <any>{
    },
    CommentThreadStatus: {
        enumValues: {
            "unknown": 0,
            "active": 1,
            "fixed": 2,
            "wontFix": 3,
            "closed": 4,
            "byDesign": 5,
            "pending": 6
        }
    },
    CommentType: {
        enumValues: {
            "unknown": 0,
            "text": 1,
            "codeChange": 2,
            "system": 3
        }
    },
    CreateMigrationRequest: <any>{
    },
    ElmMigrationOption: {
        enumValues: {
            "none": 0,
            "enableAutoDiscoverPipelines": 1073741824
        }
    },
    FileDiff: <any>{
    },
    FileDiffDetail: <any>{
    },
    GitAnnotatedTag: <any>{
    },
    GitAsyncOperationStatus: {
        enumValues: {
            "queued": 1,
            "inProgress": 2,
            "completed": 3,
            "failed": 4,
            "abandoned": 5
        }
    },
    GitAsyncRefOperation: <any>{
    },
    GitAsyncRefOperationDetail: <any>{
    },
    GitAsyncRefOperationFailureStatus: {
        enumValues: {
            "none": 0,
            "invalidRefName": 1,
            "refNameConflict": 2,
            "createBranchPermissionRequired": 3,
            "writePermissionRequired": 4,
            "targetBranchDeleted": 5,
            "gitObjectTooLarge": 6,
            "operationIndentityNotFound": 7,
            "asyncOperationNotFound": 8,
            "other": 9,
            "emptyCommitterSignature": 10
        }
    },
    GitAsyncRefOperationParameters: <any>{
    },
    GitAsyncRefOperationSource: <any>{
    },
    GitBaseVersionDescriptor: <any>{
    },
    GitBranchStats: <any>{
    },
    GitChange: <any>{
    },
    GitCherryPick: <any>{
    },
    GitCommit: <any>{
    },
    GitCommitChanges: <any>{
    },
    GitCommitDiffs: <any>{
    },
    GitCommitRef: <any>{
    },
    GitCommitToCreate: <any>{
    },
    GitConflict: <any>{
    },
    GitConflictAddAdd: <any>{
    },
    GitConflictAddRename: <any>{
    },
    GitConflictDeleteEdit: <any>{
    },
    GitConflictDeleteRename: <any>{
    },
    GitConflictDirectoryFile: <any>{
    },
    GitConflictEditDelete: <any>{
    },
    GitConflictEditEdit: <any>{
    },
    GitConflictFileDirectory: <any>{
    },
    GitConflictRename1to2: <any>{
    },
    GitConflictRename2to1: <any>{
    },
    GitConflictRenameAdd: <any>{
    },
    GitConflictRenameDelete: <any>{
    },
    GitConflictRenameRename: <any>{
    },
    GitConflictType: {
        enumValues: {
            "none": 0,
            "addAdd": 1,
            "addRename": 2,
            "deleteEdit": 3,
            "deleteRename": 4,
            "directoryFile": 5,
            "directoryChild": 6,
            "editDelete": 7,
            "editEdit": 8,
            "fileDirectory": 9,
            "rename1to2": 10,
            "rename2to1": 11,
            "renameAdd": 12,
            "renameDelete": 13,
            "renameRename": 14
        }
    },
    GitConflictUpdateResult: <any>{
    },
    GitConflictUpdateStatus: {
        enumValues: {
            "succeeded": 0,
            "badRequest": 1,
            "invalidResolution": 2,
            "unsupportedConflictType": 3,
            "notFound": 4
        }
    },
    GitDeletedRepository: <any>{
    },
    GitForkRef: <any>{
    },
    GitForkSyncRequest: <any>{
    },
    GitForkTeamProjectReference: <any>{
    },
    GitHistoryMode: {
        enumValues: {
            "simplifiedHistory": 0,
            "firstParent": 1,
            "fullHistory": 2,
            "fullHistorySimplifyMerges": 3
        }
    },
    GitImportFailedEvent: <any>{
    },
    GitImportRequest: <any>{
    },
    GitImportSucceededEvent: <any>{
    },
    GitItem: <any>{
    },
    GitItemDescriptor: <any>{
    },
    GitItemRequestData: <any>{
    },
    GitLastChangeTreeItems: <any>{
    },
    GitMerge: <any>{
    },
    GitObject: <any>{
    },
    GitObjectType: {
        enumValues: {
            "bad": 0,
            "commit": 1,
            "tree": 2,
            "blob": 3,
            "tag": 4,
            "ext2": 5,
            "ofsDelta": 6,
            "refDelta": 7
        }
    },
    GitPathAction: <any>{
    },
    GitPathActions: {
        enumValues: {
            "none": 0,
            "edit": 1,
            "delete": 2,
            "add": 3,
            "rename": 4
        }
    },
    GitPathToItemsCollection: <any>{
    },
    GitPolicyConfigurationResponse: <any>{
    },
    GitPullRequest: <any>{
    },
    GitPullRequestChange: <any>{
    },
    GitPullRequestCommentThread: <any>{
    },
    GitPullRequestCompletionOptions: <any>{
    },
    GitPullRequestFilesDiff: <any>{
    },
    GitPullRequestIteration: <any>{
    },
    GitPullRequestIterationChanges: <any>{
    },
    GitPullRequestMergeStrategy: {
        enumValues: {
            "noFastForward": 1,
            "squash": 2,
            "rebase": 3,
            "rebaseMerge": 4
        }
    },
    GitPullRequestQuery: <any>{
    },
    GitPullRequestQueryIncludeOptions: {
        enumValues: {
            "notSet": 0,
            "labels": 1
        }
    },
    GitPullRequestQueryInput: <any>{
    },
    GitPullRequestQueryType: {
        enumValues: {
            "notSet": 0,
            "lastMergeCommit": 1,
            "commit": 2
        }
    },
    GitPullRequestReviewFileType: {
        enumValues: {
            "changeEntry": 0,
            "attachment": 1
        }
    },
    GitPullRequestSearchCriteria: <any>{
    },
    GitPullRequestStatus: <any>{
    },
    GitPush: <any>{
    },
    GitPushEventData: <any>{
    },
    GitPushRef: <any>{
    },
    GitPushSearchCriteria: <any>{
    },
    GitQueryBranchStatsCriteria: <any>{
    },
    GitQueryCommitsCriteria: <any>{
    },
    GitQueryRefsCriteria: <any>{
    },
    GitRef: <any>{
    },
    GitRefFavorite: <any>{
    },
    GitRefSearchType: {
        enumValues: {
            "exact": 0,
            "startsWith": 1,
            "contains": 2
        }
    },
    GitRefUpdateMode: {
        enumValues: {
            "bestEffort": 0,
            "allOrNone": 1
        }
    },
    GitRefUpdateResult: <any>{
    },
    GitRefUpdateStatus: {
        enumValues: {
            "succeeded": 0,
            "forcePushRequired": 1,
            "staleOldObjectId": 2,
            "invalidRefName": 3,
            "unprocessed": 4,
            "unresolvableToCommit": 5,
            "writePermissionRequired": 6,
            "manageNotePermissionRequired": 7,
            "createBranchPermissionRequired": 8,
            "createTagPermissionRequired": 9,
            "rejectedByPlugin": 10,
            "locked": 11,
            "refNameConflict": 12,
            "rejectedByPolicy": 13,
            "succeededNonExistentRef": 14,
            "succeededCorruptRef": 15
        }
    },
    GitRepository: <any>{
    },
    GitRepositoryCreateOptions: <any>{
    },
    GitRepositoryRef: <any>{
    },
    GitResolutionError: {
        enumValues: {
            "none": 0,
            "mergeContentNotFound": 1,
            "pathInUse": 2,
            "invalidPath": 3,
            "unknownAction": 4,
            "unknownMergeType": 5,
            "otherError": 255
        }
    },
    GitResolutionMergeContent: <any>{
    },
    GitResolutionMergeType: {
        enumValues: {
            "undecided": 0,
            "takeSourceContent": 1,
            "takeTargetContent": 2,
            "autoMerged": 3,
            "userMerged": 4
        }
    },
    GitResolutionPathConflict: <any>{
    },
    GitResolutionPathConflictAction: {
        enumValues: {
            "undecided": 0,
            "keepSourceRenameTarget": 1,
            "keepSourceDeleteTarget": 2,
            "keepTargetRenameSource": 3,
            "keepTargetDeleteSource": 4
        }
    },
    GitResolutionPickOneAction: <any>{
    },
    GitResolutionRename1to2: <any>{
    },
    GitResolutionRename1to2Action: {
        enumValues: {
            "undecided": 0,
            "keepSourcePath": 1,
            "keepTargetPath": 2,
            "keepBothFiles": 3
        }
    },
    GitResolutionStatus: {
        enumValues: {
            "unresolved": 0,
            "partiallyResolved": 1,
            "resolved": 2
        }
    },
    GitResolutionWhichAction: {
        enumValues: {
            "undecided": 0,
            "pickSourceAction": 1,
            "pickTargetAction": 2
        }
    },
    GitRevert: <any>{
    },
    GitStatus: <any>{
    },
    GitStatusState: {
        enumValues: {
            "notSet": 0,
            "pending": 1,
            "succeeded": 2,
            "failed": 3,
            "error": 4,
            "notApplicable": 5,
            "partiallySucceeded": 6
        }
    },
    GitTargetVersionDescriptor: <any>{
    },
    GitTreeDiff: <any>{
    },
    GitTreeDiffEntry: <any>{
    },
    GitTreeDiffResponse: <any>{
    },
    GitTreeEntryRef: <any>{
    },
    GitTreeRef: <any>{
    },
    GitUserDate: <any>{
    },
    GitVersionDescriptor: <any>{
    },
    GitVersionOptions: {
        enumValues: {
            "none": 0,
            "previousChange": 1,
            "firstParent": 2
        }
    },
    GitVersionType: {
        enumValues: {
            "branch": 0,
            "tag": 1,
            "commit": 2
        }
    },
    HistoryEntry: <any>{
    },
    IncludedGitCommit: <any>{
    },
    ItemContent: <any>{
    },
    ItemContentType: {
        enumValues: {
            "rawText": 0,
            "base64Encoded": 1
        }
    },
    ItemDetailsOptions: <any>{
    },
    IterationReason: {
        enumValues: {
            "push": 0,
            "forcePush": 1,
            "create": 2,
            "rebase": 4,
            "unknown": 8,
            "retarget": 16,
            "resolveConflicts": 32
        }
    },
    LineDiffBlock: <any>{
    },
    LineDiffBlockChangeType: {
        enumValues: {
            "none": 0,
            "add": 1,
            "delete": 2,
            "edit": 3
        }
    },
    LineDiffBlockDetail: <any>{
    },
    Migration: <any>{
    },
    MigrationStage: {
        enumValues: {
            "queued": 0,
            "validation": 1,
            "synchronization": 2,
            "cutover": 3,
            "migrated": 4,
            "readyForCutover": 5,
            "degraded": 6,
            "reviewForCutover": 7
        }
    },
    MigrationStatus: {
        enumValues: {
            "active": 0,
            "completed": 1,
            "failed": 2,
            "paused": 3
        }
    },
    PipelineClassification: {
        enumValues: {
            "unknown": 0,
            "simple": 1,
            "sameRepoTemplates": 2,
            "crossRepoTemplates": 3,
            "multiRepoCheckout": 4,
            "separatePipelineRepo": 5,
            "crossProject": 6
        }
    },
    PipelineRewireEntry: <any>{
    },
    PipelineRewireResponse: <any>{
    },
    PipelineRewireStatus: {
        enumValues: {
            "pending": 0,
            "classifying": 1,
            "preCheckPassed": 2,
            "preCheckFailed": 3,
            "needsMappings": 4,
            "cloneCreated": 5,
            "rewired": 8,
            "swapComplete": 9,
            "failed": 10,
            "awaitingCodeSync": 11
        }
    },
    PullRequestAsyncStatus: {
        enumValues: {
            "notSet": 0,
            "queued": 1,
            "conflicts": 2,
            "succeeded": 3,
            "rejectedByPolicy": 4,
            "failure": 5
        }
    },
    PullRequestMergeFailureType: {
        enumValues: {
            "none": 0,
            "unknown": 1,
            "caseSensitive": 2,
            "objectTooLarge": 3
        }
    },
    PullRequestStatus: {
        enumValues: {
            "notSet": 0,
            "active": 1,
            "abandoned": 2,
            "completed": 3,
            "all": 4
        }
    },
    PullRequestTimeRangeType: {
        enumValues: {
            "created": 1,
            "closed": 2
        }
    },
    RefFavoriteType: {
        enumValues: {
            "invalid": 0,
            "folder": 1,
            "ref": 2
        }
    },
    SkipValidationPolicy: {
        enumValues: {
            "none": 0,
            "activePullRequestCount": 1,
            "pullRequestDeltaSize": 2,
            "agentPoolExists": 4,
            "maxFileSize": 8,
            "maxPullRequestSize": 16,
            "maxPushPackSize": 32,
            "maxReferenceNameLength": 64,
            "targetRepositoryDoesNotExist": 256,
            "sourceRepositoryContainsLfsObjects": 512,
            "sourceRepositoryNotReadOnly": 1024,
            "boardsGitHubConnectionProvisioning": 2048,
            "all": 2147483647
        }
    },
    SupportedIde: <any>{
    },
    SupportedIdeType: {
        enumValues: {
            "unknown": 0,
            "androidStudio": 1,
            "appCode": 2,
            "cLion": 3,
            "dataGrip": 4,
            "eclipse": 13,
            "intelliJ": 5,
            "mps": 6,
            "phpStorm": 7,
            "pyCharm": 8,
            "rubyMine": 9,
            "tower": 10,
            "visualStudio": 11,
            "vsCode": 14,
            "webStorm": 12
        }
    },
    TagsFilterOperator: {
        enumValues: {
            "and": 0,
            "or": 1
        }
    },
    TfvcBranch: <any>{
    },
    TfvcBranchRef: <any>{
    },
    TfvcChange: <any>{
    },
    TfvcChangeset: <any>{
    },
    TfvcChangesetRef: <any>{
    },
    TfvcCheckinEventData: <any>{
    },
    TfvcHistoryEntry: <any>{
    },
    TfvcItem: <any>{
    },
    TfvcItemDescriptor: <any>{
    },
    TfvcItemPreviousHash: <any>{
    },
    TfvcItemRequestData: <any>{
    },
    TfvcLabel: <any>{
    },
    TfvcLabelRef: <any>{
    },
    TfvcShelveset: <any>{
    },
    TfvcShelvesetRef: <any>{
    },
    TfvcVersionDescriptor: <any>{
    },
    TfvcVersionOption: {
        enumValues: {
            "none": 0,
            "previous": 1,
            "useRename": 2
        }
    },
    TfvcVersionType: {
        enumValues: {
            "none": 0,
            "changeset": 1,
            "shelveset": 2,
            "change": 3,
            "date": 4,
            "latest": 5,
            "tip": 6,
            "mergeSource": 7
        }
    },
    UpdateMigrationRequest: <any>{
    },
    UpdateRefsRequest: <any>{
    },
    VersionControlChangeType: {
        enumValues: {
            "none": 0,
            "add": 1,
            "edit": 2,
            "encoding": 4,
            "rename": 8,
            "delete": 16,
            "undelete": 32,
            "branch": 64,
            "merge": 128,
            "lock": 256,
            "rollback": 512,
            "sourceRename": 1024,
            "targetRename": 2048,
            "property": 4096,
            "all": 8191
        }
    },
    VersionControlProjectInfo: <any>{
    },
    VersionControlRecursionType: {
        enumValues: {
            "none": 0,
            "oneLevel": 1,
            "oneLevelPlusNestedEmptyFolders": 4,
            "full": 120
        }
    },
};

TypeInfo.AdvSecEnablementStatus.fields = {
    changedOnDate: {
        isDate: true,
    }
};

TypeInfo.Attachment.fields = {
    createdDate: {
        isDate: true,
    }
};

TypeInfo.BillableCommitterDetail.fields = {
    commitTime: {
        isDate: true,
    },
    pushedTime: {
        isDate: true,
    }
};

TypeInfo.Change.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    newContent: {
        typeInfo: TypeInfo.ItemContent
    }
};

TypeInfo.ChangeList.fields = {
    changeCounts: {
        isDictionary: true,
        dictionaryKeyEnumType: TypeInfo.VersionControlChangeType,
    },
    creationDate: {
        isDate: true,
    },
    sortDate: {
        isDate: true,
    }
};

TypeInfo.Comment.fields = {
    commentType: {
        enumType: TypeInfo.CommentType
    },
    lastContentUpdatedDate: {
        isDate: true,
    },
    lastUpdatedDate: {
        isDate: true,
    },
    publishedDate: {
        isDate: true,
    }
};

TypeInfo.CommentThread.fields = {
    comments: {
        isArray: true,
        typeInfo: TypeInfo.Comment
    },
    lastUpdatedDate: {
        isDate: true,
    },
    publishedDate: {
        isDate: true,
    },
    status: {
        enumType: TypeInfo.CommentThreadStatus
    }
};

TypeInfo.CreateMigrationRequest.fields = {
    scheduledCutoverDate: {
        isDate: true,
    },
    skipValidation: {
        enumType: TypeInfo.SkipValidationPolicy
    }
};

TypeInfo.FileDiff.fields = {
    lineDiffBlocks: {
        isArray: true,
        typeInfo: TypeInfo.LineDiffBlock
    }
};

TypeInfo.FileDiffDetail.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    lineDiffBlocks: {
        isArray: true,
        typeInfo: TypeInfo.LineDiffBlockDetail
    }
};

TypeInfo.GitAnnotatedTag.fields = {
    taggedBy: {
        typeInfo: TypeInfo.GitUserDate
    },
    taggedObject: {
        typeInfo: TypeInfo.GitObject
    }
};

TypeInfo.GitAsyncRefOperation.fields = {
    detailedStatus: {
        typeInfo: TypeInfo.GitAsyncRefOperationDetail
    },
    parameters: {
        typeInfo: TypeInfo.GitAsyncRefOperationParameters
    },
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitAsyncRefOperationDetail.fields = {
    status: {
        enumType: TypeInfo.GitAsyncRefOperationFailureStatus
    }
};

TypeInfo.GitAsyncRefOperationParameters.fields = {
    repository: {
        typeInfo: TypeInfo.GitRepository
    },
    source: {
        typeInfo: TypeInfo.GitAsyncRefOperationSource
    }
};

TypeInfo.GitAsyncRefOperationSource.fields = {
    commitList: {
        isArray: true,
        typeInfo: TypeInfo.GitCommitRef
    }
};

TypeInfo.GitBaseVersionDescriptor.fields = {
    baseVersionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    baseVersionType: {
        enumType: TypeInfo.GitVersionType
    },
    versionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    versionType: {
        enumType: TypeInfo.GitVersionType
    }
};

TypeInfo.GitBranchStats.fields = {
    commit: {
        typeInfo: TypeInfo.GitCommitRef
    }
};

TypeInfo.GitChange.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    newContent: {
        typeInfo: TypeInfo.ItemContent
    }
};

TypeInfo.GitCherryPick.fields = {
    detailedStatus: {
        typeInfo: TypeInfo.GitAsyncRefOperationDetail
    },
    parameters: {
        typeInfo: TypeInfo.GitAsyncRefOperationParameters
    },
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitCommit.fields = {
    author: {
        typeInfo: TypeInfo.GitUserDate
    },
    changes: {
        isArray: true,
        typeInfo: TypeInfo.GitChange
    },
    committer: {
        typeInfo: TypeInfo.GitUserDate
    },
    push: {
        typeInfo: TypeInfo.GitPushRef
    },
    statuses: {
        isArray: true,
        typeInfo: TypeInfo.GitStatus
    }
};

TypeInfo.GitCommitChanges.fields = {
    changes: {
        isArray: true,
        typeInfo: TypeInfo.GitChange
    }
};

TypeInfo.GitCommitDiffs.fields = {
    changeCounts: {
        isDictionary: true,
        dictionaryKeyEnumType: TypeInfo.VersionControlChangeType,
    },
    changes: {
        isArray: true,
        typeInfo: TypeInfo.GitChange
    }
};

TypeInfo.GitCommitRef.fields = {
    author: {
        typeInfo: TypeInfo.GitUserDate
    },
    changes: {
        isArray: true,
        typeInfo: TypeInfo.GitChange
    },
    committer: {
        typeInfo: TypeInfo.GitUserDate
    },
    push: {
        typeInfo: TypeInfo.GitPushRef
    },
    statuses: {
        isArray: true,
        typeInfo: TypeInfo.GitStatus
    }
};

TypeInfo.GitCommitToCreate.fields = {
    baseRef: {
        typeInfo: TypeInfo.GitRef
    },
    pathActions: {
        isArray: true,
        typeInfo: TypeInfo.GitPathAction
    }
};

TypeInfo.GitConflict.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictAddAdd.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionMergeContent
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictAddRename.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPathConflict
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictDeleteEdit.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPickOneAction
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictDeleteRename.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPickOneAction
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictDirectoryFile.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPathConflict
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    },
    sourceTree: {
        typeInfo: TypeInfo.GitTreeRef
    }
};

TypeInfo.GitConflictEditDelete.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPickOneAction
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictEditEdit.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionMergeContent
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictFileDirectory.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPathConflict
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    },
    targetTree: {
        typeInfo: TypeInfo.GitTreeRef
    }
};

TypeInfo.GitConflictRename1to2.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionRename1to2
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictRename2to1.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPathConflict
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictRenameAdd.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPathConflict
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictRenameDelete.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionPickOneAction
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictRenameRename.fields = {
    conflictType: {
        enumType: TypeInfo.GitConflictType
    },
    mergeBaseCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    resolution: {
        typeInfo: TypeInfo.GitResolutionMergeContent
    },
    resolutionError: {
        enumType: TypeInfo.GitResolutionError
    },
    resolutionStatus: {
        enumType: TypeInfo.GitResolutionStatus
    },
    resolvedDate: {
        isDate: true,
    }
};

TypeInfo.GitConflictUpdateResult.fields = {
    updatedConflict: {
        typeInfo: TypeInfo.GitConflict
    },
    updateStatus: {
        enumType: TypeInfo.GitConflictUpdateStatus
    }
};

TypeInfo.GitDeletedRepository.fields = {
    createdDate: {
        isDate: true,
    },
    deletedDate: {
        isDate: true,
    },
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};

TypeInfo.GitForkRef.fields = {
    repository: {
        typeInfo: TypeInfo.GitRepository
    },
    statuses: {
        isArray: true,
        typeInfo: TypeInfo.GitStatus
    }
};

TypeInfo.GitForkSyncRequest.fields = {
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitForkTeamProjectReference.fields = {
    lastUpdateTime: {
        isDate: true,
    },
    visibility: {
        enumType: TfsCoreInterfaces.TypeInfo.ProjectVisibility
    }
};

TypeInfo.GitImportFailedEvent.fields = {
    targetRepository: {
        typeInfo: TypeInfo.GitRepository
    }
};

TypeInfo.GitImportRequest.fields = {
    repository: {
        typeInfo: TypeInfo.GitRepository
    },
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitImportSucceededEvent.fields = {
    targetRepository: {
        typeInfo: TypeInfo.GitRepository
    }
};

TypeInfo.GitItem.fields = {
    gitObjectType: {
        enumType: TypeInfo.GitObjectType
    },
    latestProcessedChange: {
        typeInfo: TypeInfo.GitCommitRef
    }
};

TypeInfo.GitItemDescriptor.fields = {
    recursionLevel: {
        enumType: TypeInfo.VersionControlRecursionType
    },
    versionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    versionType: {
        enumType: TypeInfo.GitVersionType
    }
};

TypeInfo.GitItemRequestData.fields = {
    itemDescriptors: {
        isArray: true,
        typeInfo: TypeInfo.GitItemDescriptor
    }
};

TypeInfo.GitLastChangeTreeItems.fields = {
    commits: {
        isArray: true,
        typeInfo: TypeInfo.GitCommitRef
    },
    lastExploredTime: {
        isDate: true,
    }
};

TypeInfo.GitMerge.fields = {
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitObject.fields = {
    objectType: {
        enumType: TypeInfo.GitObjectType
    }
};

TypeInfo.GitPathAction.fields = {
    action: {
        enumType: TypeInfo.GitPathActions
    }
};

TypeInfo.GitPathToItemsCollection.fields = {
    items: {
        isDictionary: true,
        dictionaryValueFieldInfo: {
            isArray: true,
            typeInfo: TypeInfo.GitItem
        }
    }
};

TypeInfo.GitPolicyConfigurationResponse.fields = {
    policyConfigurations: {
        isArray: true,
        typeInfo: PolicyInterfaces.TypeInfo.PolicyConfiguration
    }
};

TypeInfo.GitPullRequest.fields = {
    closedDate: {
        isDate: true,
    },
    commits: {
        isArray: true,
        typeInfo: TypeInfo.GitCommitRef
    },
    completionOptions: {
        typeInfo: TypeInfo.GitPullRequestCompletionOptions
    },
    completionQueueTime: {
        isDate: true,
    },
    creationDate: {
        isDate: true,
    },
    forkSource: {
        typeInfo: TypeInfo.GitForkRef
    },
    lastMergeCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    lastMergeSourceCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    lastMergeTargetCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    mergeFailureType: {
        enumType: TypeInfo.PullRequestMergeFailureType
    },
    mergeStatus: {
        enumType: TypeInfo.PullRequestAsyncStatus
    },
    repository: {
        typeInfo: TypeInfo.GitRepository
    },
    status: {
        enumType: TypeInfo.PullRequestStatus
    }
};

TypeInfo.GitPullRequestChange.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    newContent: {
        typeInfo: TypeInfo.ItemContent
    }
};

TypeInfo.GitPullRequestCommentThread.fields = {
    comments: {
        isArray: true,
        typeInfo: TypeInfo.Comment
    },
    lastUpdatedDate: {
        isDate: true,
    },
    publishedDate: {
        isDate: true,
    },
    status: {
        enumType: TypeInfo.CommentThreadStatus
    }
};

TypeInfo.GitPullRequestCompletionOptions.fields = {
    mergeStrategy: {
        enumType: TypeInfo.GitPullRequestMergeStrategy
    }
};

TypeInfo.GitPullRequestFilesDiff.fields = {
    fileDiffs: {
        isArray: true,
        typeInfo: TypeInfo.FileDiffDetail
    }
};

TypeInfo.GitPullRequestIteration.fields = {
    changeList: {
        isArray: true,
        typeInfo: TypeInfo.GitPullRequestChange
    },
    commits: {
        isArray: true,
        typeInfo: TypeInfo.GitCommitRef
    },
    commonRefCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    createdDate: {
        isDate: true,
    },
    push: {
        typeInfo: TypeInfo.GitPushRef
    },
    reason: {
        enumType: TypeInfo.IterationReason
    },
    sourceRefCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    targetRefCommit: {
        typeInfo: TypeInfo.GitCommitRef
    },
    updatedDate: {
        isDate: true,
    }
};

TypeInfo.GitPullRequestIterationChanges.fields = {
    changeEntries: {
        isArray: true,
        typeInfo: TypeInfo.GitPullRequestChange
    }
};

TypeInfo.GitPullRequestQuery.fields = {
    queries: {
        isArray: true,
        typeInfo: TypeInfo.GitPullRequestQueryInput
    },
};

TypeInfo.GitPullRequestQueryInput.fields = {
    include: {
        enumType: TypeInfo.GitPullRequestQueryIncludeOptions
    },
    type: {
        enumType: TypeInfo.GitPullRequestQueryType
    }
};

TypeInfo.GitPullRequestSearchCriteria.fields = {
    maxTime: {
        isDate: true,
    },
    minTime: {
        isDate: true,
    },
    queryTimeRangeType: {
        enumType: TypeInfo.PullRequestTimeRangeType
    },
    status: {
        enumType: TypeInfo.PullRequestStatus
    },
    tagsFilterOperator: {
        enumType: TypeInfo.TagsFilterOperator
    }
};

TypeInfo.GitPullRequestStatus.fields = {
    creationDate: {
        isDate: true,
    },
    state: {
        enumType: TypeInfo.GitStatusState
    },
    updatedDate: {
        isDate: true,
    }
};

TypeInfo.GitPush.fields = {
    commits: {
        isArray: true,
        typeInfo: TypeInfo.GitCommitRef
    },
    date: {
        isDate: true,
    },
    repository: {
        typeInfo: TypeInfo.GitRepository
    }
};

TypeInfo.GitPushEventData.fields = {
    commits: {
        isArray: true,
        typeInfo: TypeInfo.GitCommit
    },
    repository: {
        typeInfo: TypeInfo.GitRepository
    }
};

TypeInfo.GitPushRef.fields = {
    date: {
        isDate: true,
    }
};

TypeInfo.GitPushSearchCriteria.fields = {
    fromDate: {
        isDate: true,
    },
    toDate: {
        isDate: true,
    }
};

TypeInfo.GitQueryBranchStatsCriteria.fields = {
    baseCommit: {
        typeInfo: TypeInfo.GitVersionDescriptor
    },
    targetCommits: {
        isArray: true,
        typeInfo: TypeInfo.GitVersionDescriptor
    }
};

TypeInfo.GitQueryCommitsCriteria.fields = {
    compareVersion: {
        typeInfo: TypeInfo.GitVersionDescriptor
    },
    historyMode: {
        enumType: TypeInfo.GitHistoryMode
    },
    itemVersion: {
        typeInfo: TypeInfo.GitVersionDescriptor
    }
};

TypeInfo.GitQueryRefsCriteria.fields = {
    searchType: {
        enumType: TypeInfo.GitRefSearchType
    }
};

TypeInfo.GitRef.fields = {
    statuses: {
        isArray: true,
        typeInfo: TypeInfo.GitStatus
    }
};

TypeInfo.GitRefFavorite.fields = {
    type: {
        enumType: TypeInfo.RefFavoriteType
    }
};

TypeInfo.GitRefUpdateResult.fields = {
    updateStatus: {
        enumType: TypeInfo.GitRefUpdateStatus
    }
};

TypeInfo.GitRepository.fields = {
    creationDate: {
        isDate: true,
    },
    parentRepository: {
        typeInfo: TypeInfo.GitRepositoryRef
    },
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};

TypeInfo.GitRepositoryCreateOptions.fields = {
    parentRepository: {
        typeInfo: TypeInfo.GitRepositoryRef
    },
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};

TypeInfo.GitRepositoryRef.fields = {
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};

TypeInfo.GitResolutionMergeContent.fields = {
    mergeType: {
        enumType: TypeInfo.GitResolutionMergeType
    }
};

TypeInfo.GitResolutionPathConflict.fields = {
    action: {
        enumType: TypeInfo.GitResolutionPathConflictAction
    }
};

TypeInfo.GitResolutionPickOneAction.fields = {
    action: {
        enumType: TypeInfo.GitResolutionWhichAction
    }
};

TypeInfo.GitResolutionRename1to2.fields = {
    action: {
        enumType: TypeInfo.GitResolutionRename1to2Action
    },
    mergeType: {
        enumType: TypeInfo.GitResolutionMergeType
    }
};

TypeInfo.GitRevert.fields = {
    detailedStatus: {
        typeInfo: TypeInfo.GitAsyncRefOperationDetail
    },
    parameters: {
        typeInfo: TypeInfo.GitAsyncRefOperationParameters
    },
    status: {
        enumType: TypeInfo.GitAsyncOperationStatus
    }
};

TypeInfo.GitStatus.fields = {
    creationDate: {
        isDate: true,
    },
    state: {
        enumType: TypeInfo.GitStatusState
    },
    updatedDate: {
        isDate: true,
    }
};

TypeInfo.GitTargetVersionDescriptor.fields = {
    targetVersionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    targetVersionType: {
        enumType: TypeInfo.GitVersionType
    },
    versionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    versionType: {
        enumType: TypeInfo.GitVersionType
    }
};

TypeInfo.GitTreeDiff.fields = {
    diffEntries: {
        isArray: true,
        typeInfo: TypeInfo.GitTreeDiffEntry
    }
};

TypeInfo.GitTreeDiffEntry.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    objectType: {
        enumType: TypeInfo.GitObjectType
    }
};

TypeInfo.GitTreeDiffResponse.fields = {
    treeDiff: {
        typeInfo: TypeInfo.GitTreeDiff
    }
};

TypeInfo.GitTreeEntryRef.fields = {
    gitObjectType: {
        enumType: TypeInfo.GitObjectType
    }
};

TypeInfo.GitTreeRef.fields = {
    treeEntries: {
        isArray: true,
        typeInfo: TypeInfo.GitTreeEntryRef
    }
};

TypeInfo.GitUserDate.fields = {
    date: {
        isDate: true,
    }
};

TypeInfo.GitVersionDescriptor.fields = {
    versionOptions: {
        enumType: TypeInfo.GitVersionOptions
    },
    versionType: {
        enumType: TypeInfo.GitVersionType
    }
};

TypeInfo.HistoryEntry.fields = {
    itemChangeType: {
        enumType: TypeInfo.VersionControlChangeType
    }
};

TypeInfo.IncludedGitCommit.fields = {
    commitTime: {
        isDate: true,
    }
};

TypeInfo.ItemContent.fields = {
    contentType: {
        enumType: TypeInfo.ItemContentType
    }
};

TypeInfo.ItemDetailsOptions.fields = {
    recursionLevel: {
        enumType: TypeInfo.VersionControlRecursionType
    }
};

TypeInfo.LineDiffBlock.fields = {
    changeType: {
        enumType: TypeInfo.LineDiffBlockChangeType
    }
};

TypeInfo.LineDiffBlockDetail.fields = {
    changeType: {
        enumType: TypeInfo.LineDiffBlockChangeType
    }
};

TypeInfo.Migration.fields = {
    changedDate: {
        isDate: true,
    },
    codeSyncDate: {
        isDate: true,
    },
    createdDate: {
        isDate: true,
    },
    pullRequestSyncDate: {
        isDate: true,
    },
    scheduledCutoverDate: {
        isDate: true,
    },
    skipValidation: {
        enumType: TypeInfo.SkipValidationPolicy
    },
    stage: {
        enumType: TypeInfo.MigrationStage
    },
    status: {
        enumType: TypeInfo.MigrationStatus
    }
};

TypeInfo.PipelineRewireEntry.fields = {
    classification: {
        enumType: TypeInfo.PipelineClassification
    },
    status: {
        enumType: TypeInfo.PipelineRewireStatus
    }
};

TypeInfo.PipelineRewireResponse.fields = {
    pipelines: {
        isArray: true,
        typeInfo: TypeInfo.PipelineRewireEntry
    }
};

TypeInfo.SupportedIde.fields = {
    ideType: {
        enumType: TypeInfo.SupportedIdeType
    }
};

TypeInfo.TfvcBranch.fields = {
    children: {
        isArray: true,
        typeInfo: TypeInfo.TfvcBranch
    },
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcBranchRef.fields = {
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcChange.fields = {
    changeType: {
        enumType: TypeInfo.VersionControlChangeType
    },
    newContent: {
        typeInfo: TypeInfo.ItemContent
    }
};

TypeInfo.TfvcChangeset.fields = {
    changes: {
        isArray: true,
        typeInfo: TypeInfo.TfvcChange
    },
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcChangesetRef.fields = {
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcCheckinEventData.fields = {
    changeset: {
        typeInfo: TypeInfo.TfvcChangeset
    },
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};

TypeInfo.TfvcHistoryEntry.fields = {
    itemChangeType: {
        enumType: TypeInfo.VersionControlChangeType
    }
};

TypeInfo.TfvcItem.fields = {
    changeDate: {
        isDate: true,
    }
};

TypeInfo.TfvcItemDescriptor.fields = {
    recursionLevel: {
        enumType: TypeInfo.VersionControlRecursionType
    },
    versionOption: {
        enumType: TypeInfo.TfvcVersionOption
    },
    versionType: {
        enumType: TypeInfo.TfvcVersionType
    }
};

TypeInfo.TfvcItemPreviousHash.fields = {
    changeDate: {
        isDate: true,
    }
};

TypeInfo.TfvcItemRequestData.fields = {
    itemDescriptors: {
        isArray: true,
        typeInfo: TypeInfo.TfvcItemDescriptor
    }
};

TypeInfo.TfvcLabel.fields = {
    items: {
        isArray: true,
        typeInfo: TypeInfo.TfvcItem
    },
    modifiedDate: {
        isDate: true,
    }
};

TypeInfo.TfvcLabelRef.fields = {
    modifiedDate: {
        isDate: true,
    }
};

TypeInfo.TfvcShelveset.fields = {
    changes: {
        isArray: true,
        typeInfo: TypeInfo.TfvcChange
    },
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcShelvesetRef.fields = {
    createdDate: {
        isDate: true,
    }
};

TypeInfo.TfvcVersionDescriptor.fields = {
    versionOption: {
        enumType: TypeInfo.TfvcVersionOption
    },
    versionType: {
        enumType: TypeInfo.TfvcVersionType
    }
};

TypeInfo.UpdateMigrationRequest.fields = {
    scheduledCutoverDate: {
        isDate: true,
    },
    statusRequested: {
        enumType: TypeInfo.MigrationStatus
    }
};

TypeInfo.UpdateRefsRequest.fields = {
    updateMode: {
        enumType: TypeInfo.GitRefUpdateMode
    }
};

TypeInfo.VersionControlProjectInfo.fields = {
    defaultSourceControlType: {
        enumType: TfsCoreInterfaces.TypeInfo.SourceControlTypes
    },
    project: {
        typeInfo: TfsCoreInterfaces.TypeInfo.TeamProjectReference
    }
};
