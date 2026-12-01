/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export enum CaptchaProvider {
  None = "None",
  HashPow = "HashPow",
  CloudflareTurnstile = "CloudflareTurnstile",
}

export enum ContainerPortMappingType {
  Default = "Default",
  PlatformProxy = "PlatformProxy",
}

/** Judgement result */
export enum AnswerResult {
  FlagSubmitted = "FlagSubmitted",
  Accepted = "Accepted",
  WrongAnswer = "WrongAnswer",
  CheatDetected = "CheatDetected",
  NotFound = "NotFound",
}

/** Game event type */
export enum EventType {
  Normal = "Normal",
  ContainerStart = "ContainerStart",
  ContainerDestroy = "ContainerDestroy",
  FlagSubmit = "FlagSubmit",
  CheatDetected = "CheatDetected",
}

/** Submission type */
export enum SubmissionType {
  Unaccepted = "Unaccepted",
  FirstBlood = "FirstBlood",
  SecondBlood = "SecondBlood",
  ThirdBlood = "ThirdBlood",
  Normal = "Normal",
}

/** Container network mode */
export enum NetworkMode {
  Open = "Open",
  Isolated = "Isolated",
  Custom = "Custom",
}

/** Container status */
export enum ContainerStatus {
  Pending = "Pending",
  Running = "Running",
  Destroyed = "Destroyed",
}

export enum FileType {
  None = "None",
  Local = "Local",
  Remote = "Remote",
}

export enum ChallengeType {
  StaticAttachment = "StaticAttachment",
  StaticContainer = "StaticContainer",
  DynamicAttachment = "DynamicAttachment",
  DynamicContainer = "DynamicContainer",
  /** 外部动态 flag（共用服务器，如 Minecraft） */
  DynamicExternal = "DynamicExternal",
}

/** Game participant permission */
export enum GamePermission {
  JoinGame = 1,
  RankOverall = 2,
  RequireReview = 4,
  ViewChallenge = 256,
  SubmitFlags = 512,
  GetScore = 1024,
  GetBlood = 2048,
  AffectDynamicScore = 4096,
  All = 2147483647,
}

/** Game announcement type */
export enum NoticeType {
  Normal = "Normal",
  FirstBlood = "FirstBlood",
  SecondBlood = "SecondBlood",
  ThirdBlood = "ThirdBlood",
  NewHint = "NewHint",
  NewChallenge = "NewChallenge",
}

/** Challenge category */
export enum ChallengeCategory {
  Misc = "Misc",
  Crypto = "Crypto",
  Pwn = "Pwn",
  Web = "Web",
  Reverse = "Reverse",
  Blockchain = "Blockchain",
  Forensics = "Forensics",
  Hardware = "Hardware",
  Mobile = "Mobile",
  PPC = "PPC",
  AI = "AI",
  Pentest = "Pentest",
  OSINT = "OSINT",
}

export enum ParticipationStatus {
  Pending = "Pending",
  Accepted = "Accepted",
  Rejected = "Rejected",
  Suspended = "Suspended",
  Unsubmitted = "Unsubmitted",
}

/** Task execution status */
export enum TaskStatus {
  Success = "Success",
  Failed = "Failed",
  Duplicate = "Duplicate",
  Denied = "Denied",
  NotFound = "NotFound",
  Exit = "Exit",
  Unhealthy = "Unhealthy",
  Degraded = "Degraded",
  Pending = "Pending",
}

/** User role enumeration */
export enum Role {
  Banned = "Banned",
  User = "User",
  Monitor = "Monitor",
  Admin = "Admin",
}

/**
 * 附加职能权限位（与 Role 正交，可叠加）
 * 数值与后端 UserPermission 位标志一致
 */
export enum UserPermission {
  /** 无附加权限 */
  None = 0,
  /** 出题人：可新增题目，并可修改、删除自己创建的题目 */
  ChallengeAuthor = 1,
  /** 出题管理员：可修改、删除被授权方向下的全部题目 */
  ChallengeManager = 2,
  /** 学校负责人：可审核自己所属学校的学生学籍 */
  SchoolManager = 4,
}

/** 权限位的展示元数据：名称、说明、图标色 */
export const PERMISSION_META: { value: UserPermission; label: string; description: string }[] = [
  {
    value: UserPermission.ChallengeAuthor,
    label: '出题人',
    description: '可新增题目，并可修改、删除自己创建的题目',
  },
  {
    value: UserPermission.ChallengeManager,
    label: '出题管理员',
    description: '可修改、删除被授权方向下的全部题目',
  },
  {
    value: UserPermission.SchoolManager,
    label: '学校负责人',
    description: '可审核自己负责学校的学生学籍',
  },
]

/** 判断权限值是否包含某一位 */
export const hasPermission = (value: number | undefined | null, bit: UserPermission) =>
  ((value ?? 0) & bit) === bit

/** 位值 → 权限名称列表 */
export const permissionNames = (value: number | undefined | null) =>
  PERMISSION_META.filter((m) => hasPermission(value, m.value)).map((m) => m.label)

/**
 * 学校绑定来源
 * None = 未绑定；Sso = 快速登录自动绑定；Invite = 邀请码绑定
 */
export enum SchoolBindSource {
  None = "None",
  Sso = "Sso",
  Invite = "Invite",
  /** 平台管理员在用户管理中直接指派 */
  Manual = "Manual",
}

/**
 * 学籍信息审核状态
 */
export enum VerifyStatus {
  /** 未提交审核 */
  None = "None",
  /** 待审核 */
  Pending = "Pending",
  /** 审核通过 */
  Approved = "Approved",
  /** 审核驳回 */
  Rejected = "Rejected",
}

/** 学校选项（审核界面筛选用） */
export interface VerifySchoolOption {
  /** 学校短名 */
  slug: string;
  /** 学校名称 */
  name: string;
}

/** 待审核学生条目 */
export interface VerifyItemModel {
  /** @format guid */
  userId?: string;
  userName?: string | null;
  email?: string | null;
  /** 真实姓名 */
  realName?: string | null;
  /** 学号 */
  stdNumber?: string | null;
  /** 年级 */
  grade?: string | null;
  /** 学校短名 */
  school?: string | null;
  /** 学校名称 */
  schoolName?: string | null;
  /** 学校绑定来源 */
  schoolSource?: SchoolBindSource;
  /** 审核状态 */
  status?: VerifyStatus;
  /** 审核备注 */
  note?: string | null;
  /** @format date-time */
  registerTimeUtc?: string;
  /** @format date-time */
  verifiedAtUtc?: string | null;
}

/** 学籍审核列表 */
export interface VerifyListModel {
  total?: number;
  items?: VerifyItemModel[];
  availableSchools?: VerifySchoolOption[];
  /** 是否为系统管理员（可审核全部学校） */
  manageAll?: boolean;
}

/** 审核操作请求 */
export interface VerifyActionModel {
  /** @format guid */
  userId: string;
  /** 审核备注 / 驳回原因 */
  note?: string | null;
}

/** 批量审核请求 */
export interface VerifyBatchModel {
  /** @format guid */
  userIds?: string[];
}

/** 当前用户的审核权限 */
export interface VerifyPermissionModel {
  canVerify?: boolean;
  manageAll?: boolean;
  schools?: VerifySchoolOption[];
}

/** 学校选项（注册 / 报名时选择学校用） */
export interface SchoolOptionModel {
  /** 学校名称 */
  name: string;
  /** 学校短名 */
  slug: string;
  /** 认证模式：cas / email */
  mode: string;
  /** 允许的邮箱后缀 */
  emailSuffixes: string[];
  /** 该校绑定是否需要邀请码 */
  inviteCodeRequired?: boolean;
  /** 学校图标地址（可为内联 data URI） */
  icon?: string | null;
}

/** 使用邀请码绑定学校的请求 */
export interface SchoolBindModel {
  /** 目标学校短名 */
  schoolSlug: string;
  /** 学校邀请码 */
  inviteCode?: string | null;
  /** 学号 */
  stdNumber?: string | null;
}

/** 发送邮箱验证码请求 */
export interface SchoolCodeSendModel {
  /** 学校短名 */
  schoolSlug: string;
  /** 学校邮箱 */
  email: string;
}

/** 验证码校验 / 一键登录请求 */
export interface SchoolCodeLoginModel {
  /** 学校短名 */
  schoolSlug: string;
  /** 学校邮箱 */
  email: string;
  /** 6 位数字验证码 */
  code: string;
  /** 用户名（首次注册时可选，留空则自动取学号） */
  userName?: string | null;
  /** 真实姓名（首次注册时必填） */
  realName?: string | null;
  /** 学号（首次注册时必填） */
  stdNumber?: string | null;
  /** 年级 */
  grade?: string | null;
}

/** 验证码校验结果 */
export interface SchoolCodeCheckResult {
  /** 该邮箱是否已注册 */
  registered?: boolean;
  /** 是否仍需补充学籍信息（姓名 / 学号） */
  needProfile?: boolean;
  userName?: string | null;
  realName?: string | null;
  stdNumber?: string | null;
  grade?: string | null;
}

/** 一键注册 / 登录结果 */
export interface SchoolCodeLoginResult {
  /** 本次是否新创建账号 */
  created?: boolean;
  userName?: string | null;
  school?: string | null;
  schoolName?: string | null;
  verifyStatus?: VerifyStatus;
}

/** Login response status */
export enum RegisterStatus {
  LoggedIn = "LoggedIn",
  AdminConfirmationRequired = "AdminConfirmationRequired",
  EmailConfirmationRequired = "EmailConfirmationRequired",
}

/** Request response */
export interface RequestResponseOfRegisterStatus {
  /** Response message */
  title?: string;
  /** Data */
  data?: RegisterStatus;
  /**
   * Status code
   * @format int32
   */
  status?: number;
}

/** Request response */
export interface RequestResponse {
  /** Response message */
  title?: string;
  /**
   * Status code
   * @format int32
   */
  status?: number;
}

/** Account registration */
export type RegisterModel = ModelWithCaptcha & {
  /**
   * Username
   * @minLength 3
   * @maxLength 15
   */
  userName: string;
  /**
   * Password
   * @minLength 1
   */
  password: string;
  /**
   * Email
   * @format email
   * @minLength 1
   */
  email: string;
  /**
   * 学校短名（可选）。来自学校邮箱认证入口，
   * 注册时直接绑定该学校，无需邀请码。
   */
  schoolSlug?: string | null;
  /**
   * 学校报名邀请码（可选）。填写后自动匹配对应学校并绑定归属；
   * 留空或匹配不到时，学校归属记为「社会」。
   */
  inviteCode?: string | null;
  /** 真实姓名 */
  realName?: string | null;
  /** 学号 */
  stdNumber?: string | null;
  /** 年级 */
  grade?: string | null;
};

export interface ModelWithCaptcha {
  /** Captcha Challenge */
  challenge?: string | null;
}

/** Account recovery */
export type RecoveryModel = ModelWithCaptcha & {
  /**
   * User email
   * @format email
   * @minLength 1
   */
  email: string;
};

/** Account password reset */
export interface PasswordResetModel {
  /**
   * Password
   * @minLength 1
   */
  password: string;
  /**
   * Email
   * @minLength 1
   */
  email: string;
  /**
   * Base64 formatted token received via email
   * @minLength 1
   */
  rToken: string;
}

/** Account verification */
export interface AccountVerifyModel {
  /**
   * Base64 formatted token received via email
   * @minLength 1
   */
  token: string;
  /**
   * Base64 formatted user email
   * @minLength 1
   */
  email: string;
}

/** Login */
export type LoginModel = ModelWithCaptcha & {
  /**
   * Username or email
   * @minLength 1
   */
  userName: string;
  /**
   * Password
   * @minLength 1
   */
  password: string;
  /**
   * 学校短名（可选）。来自学校邮箱认证入口，
   * 登录成功后平台据此自动为该账号绑定学校。
   */
  schoolSlug?: string | null;
};

/** Basic account information update */
export interface ProfileUpdateModel {
  /**
   * Username
   * @minLength 3
   * @maxLength 15
   */
  userName?: string | null;
  /**
   * Description
   * @maxLength 128
   */
  bio?: string | null;
  /**
   * Phone number
   * @format phone
   */
  phone?: string | null;
  /**
   * Real name
   * @maxLength 128
   */
  realName?: string | null;
  /**
   * Student ID
   * @maxLength 64
   */
  stdNumber?: string | null;
  /**
   * 年级
   * @maxLength 128
   */
  grade?: string | null;
}

/** Password change */
export interface PasswordChangeModel {
  /**
   * Old password
   * @minLength 6
   */
  old: string;
  /**
   * New password
   * @minLength 6
   */
  new: string;
}

/** Request response */
export interface RequestResponseOfBoolean {
  /** Response message */
  title?: string;
  /** Data */
  data?: boolean;
  /**
   * Status code
   * @format int32
   */
  status?: number;
}

/** Email change */
export interface MailChangeModel {
  /**
   * New email
   * @format email
   * @minLength 1
   */
  newMail: string;
}

/** Basic account information */
export interface ProfileUserInfoModel {
  /**
   * User ID
   * @format guid
   */
  userId?: string;
  /** User role */
  role?: Role;
  /** Username */
  userName?: string | null;
  /** Email */
  email?: string | null;
  /** Bio */
  bio?: string | null;
  /** Phone number */
  phone?: string | null;
  /** Real name */
  realName?: string | null;
  /** Student ID */
  stdNumber?: string | null;
  /** 已绑定的学校短名（未绑定时为空） */
  school?: string | null;
  /** 学校绑定来源 */
  schoolSource?: SchoolBindSource;
  /** 年级 */
  grade?: string | null;
  /** 学籍审核状态 */
  verifyStatus?: VerifyStatus;
  /** 审核备注（驳回原因） */
  verifyNote?: string | null;
  /** 是否为学校管理员（负责至少一所学校） */
  isSchoolAdmin?: boolean;
  /** 负责审核的学校短名列表 */
  managedSchools?: string[];
  /** 附加职能权限位（出题人 / 出题管理员 / 学校负责人） */
  permissions?: UserPermission;
  /** 是否为出题人 */
  isChallengeAuthor?: boolean;
  /** 是否为出题管理员 */
  isChallengeManager?: boolean;
  /** 是否可进入题目编辑功能 */
  canEditChallenge?: boolean;
  /** 被指定可出题的方向（逗号分隔），空表示不限制 */
  managedCategories?: string | null;
  /** Avatar URL */
  avatar?: string | null;
}

/** Global configuration update */
export interface ConfigEditModel {
  /** User policy */
  accountPolicy?: AccountPolicy | null;
  /** Global configuration */
  globalConfig?: GlobalConfig | null;
  /** Game policy */
  containerPolicy?: ContainerPolicy | null;
  /** 学校统一身份认证配置（手动补充，swagger 生成文件） */
  ssoConfig?: SsoConfigEditModel | null;
  /** 首页赛道入口绑定配置 */
  trackConfig?: TrackConfigEditModel | null;
}

/** 首页赛道入口绑定配置（管理端编辑态） */
export interface TrackConfigEditModel {
  /** 主办赛道绑定的赛事 Id，0 表示未绑定 */
  officialGameId?: number;
  /** 公开赛道绑定的赛事 Id，0 表示未绑定 */
  publicGameId?: number;
}

/** 学校统一身份认证配置（管理端编辑态） */
export interface SsoConfigEditModel {
  /** 是否在登录页展示外部登录区 */
  enabled?: boolean;
  /** 是否允许用户名 / 邮箱 + 密码登录 */
  localLoginEnabled?: boolean;
  /** 右侧区域标题 */
  title?: string;
  /** 右侧区域副标题说明 */
  description?: string | null;
  /**
   * 学校列表，每行字段以 | 分隔：
   * 学校名称|短名|认证模式(cas/email)|登录地址|校验地址|图标URL|邮箱后缀(逗号分隔)|启用(1/0)
   */
  schools?: string;
  /** 是否允许新用户首次 SSO 登录时自动创建账号 */
  allowAutoRegister?: boolean;
  /** SSO 登录成功后跳转路径 */
  redirectPath?: string;
  /**
   * 各学校的报名邀请码，用于非快速登录用户手动绑定学校。
   * CSV 格式：`学校短名:邀请码`，多项逗号分隔，如 cppu:PCTF2026CPPU,demo:PCTF2026DEMO
   * 未列出的学校不校验邀请码。
   */
  schoolInviteCodes?: string;
}

/** Account policy */
export interface AccountPolicy {
  /** Allow user registration */
  allowRegister?: boolean;
  /** Activate account upon registration */
  activeOnRegister?: boolean;
  /** Use captcha verification */
  useCaptcha?: boolean;
  /** Email confirmation required for registration, email change, and password recovery */
  emailConfirmationRequired?: boolean;
  /** Email domain list, separated by commas */
  emailDomainList?: string;
  /** 允许无邀请码注册（归入「社会」组） */
  allowSocialRegister?: boolean;
}

/** Global settings */
export interface GlobalConfig {
  /** Platform prefix name */
  title?: string;
  /** Platform slogan */
  slogan?: string;
  /** Site description information */
  description?: string | null;
  /** Footer information */
  footerInfo?: string | null;
  /** Custom theme color */
  customTheme?: string | null;
  /** Use asymmetric encryption for API requests */
  apiEncryption?: boolean;
  /** Platform logo hash */
  logoHash?: string | null;
  /** Platform favicon hash */
  faviconHash?: string | null;
}

/** Container policy */
export interface ContainerPolicy {
  /** Automatically destroy the oldest container when the limit is reached */
  autoDestroyOnLimitReached?: boolean;
  /**
   * User container limit, used to limit the number of exercise containers
   * @format int32
   */
  maxExerciseContainerCountPerUser?: number;
  /**
   * Default container lifetime in minutes
   * @format int32
   * @min 1
   * @max 7200
   */
  defaultLifetime?: number;
  /**
   * Extension duration for each renewal in minutes
   * @format int32
   * @min 1
   * @max 7200
   */
  extensionDuration?: number;
  /**
   * Renewal window before container stops in minutes
   * @format int32
   * @min 1
   * @max 360
   */
  renewalWindow?: number;
}

/** List response */
export interface ArrayResponseOfUserInfoModel {
  /** Data */
  data: UserInfoModel[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

/** User information (Admin) */
export interface UserInfoModel {
  /**
   * User ID
   * @format guid
   */
  id?: string | null;
  /** Username */
  userName?: string | null;
  /** Real name */
  realName?: string | null;
  /** Student number */
  stdNumber?: string | null;
  /** Contact phone number */
  phone?: string | null;
  /** Bio */
  bio?: string | null;
  /**
   * Registration time
   * @format uint64
   */
  registerTimeUtc?: number;
  /**
   * Last visit time
   * @format uint64
   */
  lastVisitedUtc?: number;
  /** Last visit IP */
  ip?: string;
  /** Email */
  email?: string | null;
  /** Avatar URL */
  avatar?: string | null;
  /** User role */
  role?: Role | null;
  /** Is email confirmed (can log in) */
  emailConfirmed?: boolean | null;
  /** 所属学校短名 */
  school?: string | null;
  /** 学校绑定来源 */
  schoolSource?: SchoolBindSource;
  /** 年级 */
  grade?: string | null;
  /** 学籍审核状态 */
  verifyStatus?: VerifyStatus;
  /** 审核备注（驳回原因） */
  verifyNote?: string | null;
  /** 负责审核的学校短名（逗号分隔） */
  managedSchools?: string | null;
  /** 附加职能权限位 */
  permissions?: UserPermission | null;
  /** 作为出题管理员被授权管理的方向（逗号分隔） */
  managedCategories?: string | null;
}

/** Batch user creation (Admin) */
export interface UserCreateModel {
  /**
   * Username
   * @minLength 3
   * @maxLength 15
   */
  userName: string;
  /**
   * Password
   * @minLength 1
   */
  password: string;
  /**
   * Email
   * @format email
   * @minLength 1
   */
  email: string;
  /**
   * Real name
   * @maxLength 128
   */
  realName?: string | null;
  /**
   * Student number
   * @maxLength 64
   */
  stdNumber?: string | null;
  /**
   * Contact phone number
   * @format phone
   */
  phone?: string | null;
  /**
   * Team the user joins
   * @maxLength 20
   */
  teamName?: string | null;
}

/** List response */
export interface ArrayResponseOfTeamInfoModel {
  /** Data */
  data: TeamInfoModel[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

/** Team information */
export interface TeamInfoModel {
  /**
   * Team ID
   * @format int32
   */
  id?: number;
  /** Team name */
  name?: string | null;
  /** Team bio */
  bio?: string | null;
  /** Avatar URL */
  avatar?: string | null;
  /** Is locked */
  locked?: boolean;
  /** Team members */
  members?: TeamUserInfoModel[] | null;
}

/** Team member information */
export interface TeamUserInfoModel {
  /**
   * User ID
   * @format guid
   */
  id?: string | null;
  /** Username */
  userName?: string | null;
  /** Bio */
  bio?: string | null;
  /** Avatar URL */
  avatar?: string | null;
  /** Is Captain */
  captain?: boolean;
}

/** Team information modification (Admin) */
export interface AdminTeamModel {
  /**
   * Team name
   * @maxLength 20
   */
  name?: string | null;
  /**
   * Team bio
   * @maxLength 72
   */
  bio?: string | null;
  /** Is locked */
  locked?: boolean | null;
}

/** User information modification (Admin) */
/** 素材库文件条目 */
export interface FileItemModel {
  /** 文件哈希（内链标识） */
  hash: string;
  /** 文件名 */
  name: string;
  /** 文件大小（字节） */
  size: number;
  /** 上传时间（后端 DateTimeOffset 序列化为毫秒时间戳） */
  uploadTimeUtc: number;
  /** 引用计数 */
  referenceCount: number;
  /** 可直接用于 Markdown / HTML 的内链地址 */
  url: string;
}

/** 素材库文件列表 */
export interface FileListModel {
  /** 文件总数 */
  total: number;
  /** 当前页文件 */
  files: FileItemModel[];
}

/** 管理端：学校完整信息 */
export interface SchoolDetailModel {
  id: number;
  name: string;
  slug: string;
  /** 认证模式：cas / email */
  authType: string;
  casLoginUrl?: string | null;
  casValidateUrl?: string | null;
  /** 允许的邮箱后缀，逗号分隔 */
  emailDomains: string;
  iconUrl?: string | null;
  /** 报名邀请码，留空表示免邀请码绑定 */
  inviteCode?: string | null;
  enabled: boolean;
  order: number;
  /** 新生组年级列表，逗号分隔 */
  freshmanGrades: string;
  /** 老生组年级列表，逗号分隔 */
  seniorGrades: string;
  /** 新生组绑定赛区 */
  freshmanDivisionId?: number | null;
  /** 老生组绑定赛区 */
  seniorDivisionId?: number | null;
  /** 已绑定本校的学生数 */
  userCount: number;
  /** 是否已配置报名邀请码 */
  hasInviteCode: boolean;
}

/** 管理端：新增 / 编辑学校 */
export interface SchoolEditModel {
  name: string;
  authType?: string | null;
  casLoginUrl?: string | null;
  casValidateUrl?: string | null;
  emailDomains?: string | null;
  iconUrl?: string | null;
  inviteCode?: string | null;
  enabled?: boolean;
  order?: number;
  freshmanGrades?: string | null;
  seniorGrades?: string | null;
  freshmanDivisionId?: number | null;
  seniorDivisionId?: number | null;
}

/** 赛区选项（含所属赛事） */
export interface SchoolDivisionOptionModel {
  id: number;
  name: string;
  gameId: number;
  gameTitle: string;
}

/** 学校设置页聚合数据 */

/** 可调整组别的比赛 */
export interface TeamDivisionGameModel {
  id: number;
  title: string;
}

/** 队伍组别管理：列表（含可选组别） */
export interface TeamDivisionListModel {
  /** 该比赛可选的组别 */
  divisions: TeamDivisionOptionModel[];
  /** 队伍列表（学校负责人仅能看到本校本队） */
  items: TeamDivisionItemModel[];
}

/** 组别选项 */
export interface TeamDivisionOptionModel {
  id: number;
  name: string;
}

/** 单支队伍及其成员 */
export interface TeamDivisionItemModel {
  participationId: number;
  teamName: string;
  /** 报名审核状态 */
  status: string;
  divisionId?: number | null;
  divisionName?: string | null;
  /** 队伍成员 */
  members: TeamDivisionMemberModel[];
}

/** 队伍成员（用于确认是否属于本校） */
export interface TeamDivisionMemberModel {
  userName: string;
  realName?: string | null;
  school?: string | null;
  grade?: string | null;
}

/** 修改队伍组别 */
export interface TeamDivisionUpdateModel {
  /** 目标组别，传 null 表示不分组 */
  divisionId?: number | null;
}


/** 挑战题 WP：队伍视角 */
export interface ChallengeWriteupListModel {
  items: ChallengeWriteupItemModel[];
  /** 可提交的周次 */
  weeks?: number[];
}

export interface ChallengeWriteupItemModel {
  /** 提交 Id（未提交为空） */
  id?: number | null;
  /** 所属周次 */
  week?: number;
  /** 历史按题提交的题目 Id */
  challengeId?: number | null;
  /** 是否历史按题提交 */
  legacy?: boolean;
  /** 是否挑战题（逐题提交） */
  isChallengeBucket?: boolean;
  title?: string;
  category: string;
  /** 是否挑战题 */
  isChallengeBucket?: boolean;
  solved?: boolean;
  submitted?: boolean;
  submitTimeUtc?: string | null;
  /** 已获得加分 */
  awardedScore?: number;
  reviewNote?: string | null;
  fileName?: string | null;
}

/** 挑战题 WP：审核视角 */
export interface ChallengeWriteupReviewListModel {
  items: ChallengeWriteupReviewItemModel[];
}

export interface ChallengeWriteupReviewItemModel {
  /** 所属周次 */
  week?: number;
  /** 是否挑战题（逐题提交） */
  isChallengeBucket?: boolean;
  /** 队伍所属学校 */
  school?: string | null;
  /** 队伍组别 */
  division?: string | null;
  id: number;
  teamId?: number;
  teamName: string;
  challengeId?: number;
  challengeTitle: string;
  category: string;
  submitTimeUtc?: string;
  awardedScore?: number;
  awardedAtUtc?: string | null;
  reviewNote?: string | null;
  fileName?: string | null;
}

/** 加分请求 */
export interface ChallengeWriteupAwardModel {
  /** 加分数值 */
  score: number;
  /** 审核备注 */
  note?: string | null;
}

/** 排行榜队员真实姓名（仅出题/学籍管理权限可见） */
export interface ScoreboardMemberModel {
  teamId: number;
  userName: string;
  realName?: string | null;
  /** 学号 */
  stdNumber?: string | null;
}

export interface ScoreboardMemberListModel {
  items: ScoreboardMemberModel[];
}

/** 靶机流量监控 */
export interface TrafficMonitorItemModel {
  id: string;
  pod: string;
  challengeId: number;
  title: string;
  team: string;
  users: string;
  node?: string | null;
  sizeMB?: number;
  solved?: boolean;
  frozen?: boolean;
  keepFiles?: string[];
  logFiles?: string[];
  pendingLogs?: number;
  state?: 'waiting' | 'capturing' | 'stopping' | 'stopped' | 'uploading' | 'archived' | 'error';
  error?: string | null;
  ip?: string | null;
  startedAt?: string;
}

export interface TrafficMonitorStatusModel {
  enabled: boolean;
  updatedAt?: string | null;
  items: TrafficMonitorItemModel[];
}

/** 对象存储配置（密钥不回传） */
export interface StorageSettingsModel {
  endpoint?: string | null;
  bucket?: string | null;
  accessKeyId?: string | null;
  region?: string | null;
  forcePathStyle?: boolean;
  /** 是否已配置密钥（不返回明文） */
  hasSecret?: boolean;
}

export interface StorageSettingsUpdateModel {
  endpoint?: string | null;
  bucket?: string | null;
  accessKeyId?: string | null;
  region?: string | null;
  forcePathStyle?: boolean;
  /** 留空或 ****** 表示不修改 */
  accessKeySecret?: string | null;
}

export interface SchoolStatsModel {
  /** 报名总人数 */
  total?: number;
  /** 学籍审核通过总人数 */
  approvedTotal?: number;
  /** 数据生成时间 */
  generatedAtUtc?: string;
  /** 各校明细（按报名人数降序） */
  schools?: SchoolStatItemModel[];
}

export interface SchoolStatItemModel {
  name: string;
  slug: string;
  /** 报名人数 */
  userCount?: number;
  /** 审核通过人数 */
  approvedCount?: number;
  /** 待审核人数 */
  pendingCount?: number;
  enabled?: boolean;
  /** 所属省份（短名，如「江苏」），无法识别时为「其他」 */
  province?: string;
}

export interface SchoolSettingsModel {
  schools: SchoolDetailModel[];
  divisions: SchoolDivisionOptionModel[];
  grades: string[];
}

/** 学校分组解析结果（用于按学校 + 年级匹配赛区） */
export interface SchoolResolveResult {
  resolved: boolean;
  schoolName?: string | null;
  /** 新生组 / 老生组 */
  groupName?: string | null;
  grade?: string | null;
  /**
   * 命中的赛区 ID
   * @format int32
   */
  divisionId?: number | null;
  /** 未命中时的原因说明 */
  reason?: string | null;
}

/** 批量设置报名邀请码 */
export interface SchoolInviteBatchModel {
  slug: string;
  inviteCode?: string | null;
}

export interface AdminUserInfoModel {
  /**
   * Username
   * @minLength 3
   * @maxLength 15
   */
  userName?: string | null;
  /**
   * Email
   * @format email
   */
  email?: string | null;
  /**
   * Signature
   * @maxLength 128
   */
  bio?: string | null;
  /**
   * Phone number
   * @format phone
   */
  phone?: string | null;
  /**
   * Real name
   * @maxLength 128
   */
  realName?: string | null;
  /**
   * Student number
   * @maxLength 64
   */
  stdNumber?: string | null;
  /** Is email confirmed (can log in) */
  emailConfirmed?: boolean | null;
  /** User role */
  role?: Role | null;
  /** 年级 */
  grade?: string | null;
  /** 所属学校短名。传空串表示清除归属，传 null 表示不修改 */
  school?: string | null;
  /** 负责审核的学校短名（逗号分隔） */
  managedSchools?: string | null;
  /** 附加职能权限位（出题人 / 出题管理员 / 学校负责人），可同时赋予多个 */
  permissions?: UserPermission | null;
  /** 作为出题管理员被授权管理的方向（ChallengeCategory 名称，逗号分隔） */
  managedCategories?: string | null;
}

/** Log information (Admin) */
export interface LogMessageModel {
  /**
   * Log time
   * @format uint64
   */
  time?: number;
  /** Username */
  name?: string | null;
  level?: string | null;
  /** IP address */
  ip?: string | null;
  /** Log message */
  msg?: string | null;
  /** Task status */
  status?: TaskStatus | null;
}

/** Modify the participation information */
export interface ParticipationEditModel {
  /** Participation Status */
  status?: ParticipationStatus | null;
  /**
   * The division of the participated team
   * @format int32
   */
  divisionId?: number | null;
}

/** Game writeup information */
export interface WriteupInfoModel {
  /** Division ID to Division Name mapping */
  divisions?: Record<string, string>;
  /** Writeups list */
  writeups?: WriteupInfo[];
}

export interface WriteupInfo {
  /**
   * Participation ID
   * @format int32
   */
  id?: number;
  /** Team information */
  team?: TeamInfoModel;
  /** File URL */
  url?: string;
  /**
   * File upload time
   * @format uint64
   */
  uploadTimeUtc?: number;
  /**
   * The division the team belongs to
   * @format int32
   */
  divisionId?: number | null;
}

/** List response */
export interface ArrayResponseOfContainerInstanceModel {
  /** Data */
  data: ContainerInstanceModel[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

/** Container instance information (Admin) */
export interface ContainerInstanceModel {
  /** Team */
  team?: TeamModel | null;
  /** Challenge */
  challenge?: ChallengeModel | null;
  /** Container image */
  image?: string;
  /**
   * Container database ID
   * @format guid
   */
  containerGuid?: string;
  /** Container ID */
  containerId?: string;
  /**
   * Container creation time
   * @format uint64
   */
  startedAt?: number;
  /**
   * Expected container stop time
   * @format uint64
   */
  expectStopAt?: number;
  /** Access IP */
  ip?: string;
  /**
   * Access port
   * @format int32
   */
  port?: number;
}

/** Team information */
export interface TeamModel {
  /**
   * Team ID
   * @format int32
   */
  id?: number;
  /** Team name */
  name?: string;
  /** Team avatar */
  avatar?: string | null;
}

/** Challenge information */
export interface ChallengeModel {
  /**
   * Challenge ID
   * @format int32
   */
  id?: number;
  /** Challenge title */
  title?: string;
  /** Challenge category */
  category?: ChallengeCategory;
}

/** List response */
export interface ArrayResponseOfLocalFile {
  /** Data */
  data: LocalFile[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

export interface LocalFile {
  /**
   * File hash
   * @maxLength 64
   */
  hash?: string;
  /**
   * File name
   * @minLength 1
   */
  name: string;
}

/** This record represents the response for an API token request. */
export interface ApiTokenResponse {
  token?: string;
  /** Represents an API token for programmatic access. */
  info?: ApiToken;
}

/** Represents an API token for programmatic access. */
export interface ApiToken {
  /**
   * The unique identifier for the token, also used as the JWT ID (jti).
   * @format guid
   */
  id?: string;
  /**
   * A user-friendly name for the token to identify its purpose.
   * @minLength 1
   * @maxLength 128
   */
  name: string;
  /**
   * The ID of the user who created the token.
   * @format guid
   * @minLength 1
   */
  creatorId: string;
  /**
   * The timestamp when the token was created.
   * @format uint64
   */
  createdAt: number;
  /**
   * The timestamp when the token expires. A null value means it never expires.
   * @format uint64
   */
  expiresAt?: number | null;
  /**
   * The timestamp when the token was last used.
   * @format uint64
   */
  lastUsedAt?: number | null;
  /** Indicates whether the token has been revoked. */
  isRevoked: boolean;
  /** The name of the user who created the token. */
  creator?: string | null;
}

/** API token creation model. */
export interface ApiTokenCreateModel {
  /**
   * The user-friendly name for the token to identify its purpose.
   * @minLength 1
   * @maxLength 128
   */
  name: string;
  /** The duration for which the token will be valid, in days. */
  expiresIn?: number | null;
}

export interface ProblemDetails {
  type?: string | null;
  title?: string | null;
  /** @format int32 */
  status?: number | null;
  detail?: string | null;
  instance?: string | null;
  [key: string]: any;
}

/** Post item (Edit) */
export interface PostEditModel {
  /**
   * Post title
   * @maxLength 50
   */
  title?: string | null;
  /** Post summary */
  summary?: string | null;
  /** Post content */
  content?: string | null;
  /** Post tags */
  tags?: string[] | null;
  /** Is pinned */
  isPinned?: boolean | null;
}

/** Post details */
export interface PostDetailModel {
  /**
   * Post ID
   * @minLength 1
   */
  id: string;
  /**
   * Post title
   * @minLength 1
   */
  title: string;
  /**
   * Post summary
   * @minLength 1
   */
  summary: string;
  /**
   * Post content
   * @minLength 1
   */
  content: string;
  /** Is pinned */
  isPinned: boolean;
  /** Post tags */
  tags?: string[] | null;
  /** Author avatar */
  authorAvatar?: string | null;
  /** Author name */
  authorName?: string | null;
  /**
   * Publish time
   * @format uint64
   */
  time: number;
}

/** Game information (Edit) */
export interface GameInfoModel {
  /**
   * Game ID
   * @format int32
   */
  id?: number;
  /**
   * Game title
   * @minLength 1
   */
  title: string;
  /** Is hidden */
  hidden?: boolean;
  /** Game summary */
  summary?: string;
  /** Game detailed description */
  content?: string;
  /** Accept teams without review */
  acceptWithoutReview?: boolean;
  /** Is writeup required */
  writeupRequired?: boolean;
  /**
   * Game invitation code
   * @maxLength 32
   */
  inviteCode?: string | null;
  /**
   * Team member count limit, 0 means no limit
   * @format int32
   */
  teamMemberCountLimit?: number;
  /**
   * Container count limit per team
   * @format int32
   */
  containerCountLimit?: number;
  /** Game poster URL */
  poster?: string | null;
  /** Game public key */
  publicKey?: string;
  /** Is the game in practice mode (accessible even after the game ends) */
  practiceMode?: boolean;
  /**
   * Start time
   * @format uint64
   */
  start: number;
  /**
   * End time
   * @format uint64
   */
  end: number;
  /**
   * Writeup submission deadline
   * @format uint64
   */
  writeupDeadline?: number;
  /** Writeup additional notes */
  writeupNote?: string;
  /**
   * Blood bonus points
   * @format int64
   */
  bloodBonus?: number;
  /** Whether challenges are organized and displayed by week */
  weekModeEnabled?: boolean;
  /** 第 N 周开始时间（UTC），null 表示不限制 */
  week1StartUtc?: string | null;
  /** 第 N 周结束时间（UTC） */
  week1EndUtc?: string | null;
  week2StartUtc?: string | null;
  week2EndUtc?: string | null;
  week3StartUtc?: string | null;
  week3EndUtc?: string | null;
  week4StartUtc?: string | null;
  week4EndUtc?: string | null;
  week5StartUtc?: string | null;
  week5EndUtc?: string | null;
  /** 第 N 周自定义名称，留空显示「第 N 周」 */
  week1Name?: string | null;
  week2Name?: string | null;
  week3Name?: string | null;
  week4Name?: string | null;
  week5Name?: string | null;
  /** 挑战题分组名称 */
  challengeBucketName?: string | null;
  /** 其他题分组名称 */
  miscBucketName?: string | null;
  /** 题目归属分桶：1-5 周 / 6 挑战题 / 7 其他题，null 未归类 */
  week?: number | null;
}

/** List response */
export interface ArrayResponseOfGameInfoModel {
  /** Data */
  data: GameInfoModel[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

/**
 * Game notice, which will be sent to the client.
 * Information includes first, second, and third blood notifications, hint release notifications, challenging opening notifications, etc.
 */
export type GameNotice = FormattableDataOfNoticeType & {
  /** @format int32 */
  id: number;
  /**
   * Publish time
   * @format uint64
   */
  time: number;
};

/** Formattable data */
export interface FormattableDataOfNoticeType {
  /** Data type */
  type: NoticeType;
  /** List of formatted values */
  values: string[];
}

/** Game notice (Edit) */
export interface GameNoticeModel {
  /**
   * Notice content
   * @minLength 1
   */
  content: string;
}

export interface Division {
  /** @format int32 */
  id: number;
  /**
   * The name of the division.
   * @minLength 1
   * @maxLength 31
   */
  name: string;
  /**
   * Invitation code for joining the division.
   * @maxLength 32
   */
  inviteCode?: string | null;
  /** Permissions associated with the division. */
  defaultPermissions?: GamePermission;
  /** Challenge configs for this division. */
  challengeConfigs?: DivisionChallengeConfig[];
}

export interface DivisionChallengeConfig {
  /** @format int32 */
  challengeId: number;
  /** Challenge Specific Permissions */
  permissions?: GamePermission;
}

export interface DivisionCreateModel {
  /**
   * The name of the division.
   * @minLength 1
   * @maxLength 31
   */
  name: string;
  /**
   * Invitation code for joining the division.
   * @maxLength 32
   */
  inviteCode?: string | null;
  /** Permissions associated with the division. */
  defaultPermissions?: GamePermission | null;
  /** Challenge configs for this division. */
  challengeConfigs?: DivisionChallengeConfigModel[] | null;
}

export interface DivisionChallengeConfigModel {
  /**
   * Challenge ID
   * @format int32
   */
  challengeId: number;
  /** Challenge Specific Permissions */
  permissions?: GamePermission;
}

export interface DivisionEditModel {
  /**
   * The name of the division.
   * @maxLength 31
   */
  name?: string | null;
  /**
   * Invitation code for joining the division.
   * @maxLength 32
   */
  inviteCode?: string | null;
  /** Permissions associated with the division. */
  defaultPermissions?: GamePermission | null;
  /** Challenge configs for this division. */
  challengeConfigs?: DivisionChallengeConfigModel[] | null;
}

/** Challenge detailed information (Edit) */
export interface ChallengeEditDetailModel {
  /**
   * Challenge ID
   * @format int32
   */
  id?: number;
  /**
   * Challenge title
   * @minLength 1
   */
  title: string;
  /** Challenge content */
  content?: string;
  /** Challenge category */
  category: ChallengeCategory;
  /** Challenge type */
  type: ChallengeType;
  /** Challenge hints */
  hints?: string[];
  /**
   * Flag template, used to generate Flag based on Token and challenge, game information
   * @maxLength 120
   */
  flagTemplate?: string | null;
  /** Is the challenge enabled */
  isEnabled: boolean;
  /**
   * Number of people who passed
   * @format int32
   */
  acceptedCount: number;
  /** Unified file name (only for dynamic attachments) */
  fileName?: string | null;
  /** Challenge attachment (dynamic attachments are stored in FlagInfoModel) */
  attachment?: Attachment | null;
  /** Test container */
  testContainer?: ContainerInfoModel | null;
  /** 当前登录用户是否可编辑该题目 */
  canEdit?: boolean;
  /** 当前登录用户是否可查看并测题 */
  canTest?: boolean;
  /** 题目创建者用户名，便于交叉查看时辨认归属 */
  authorName?: string | null;
  /** Challenge Flag information */
  flags: FlagInfoModel[];
  /**
   * Image name and tag
   * @minLength 1
   */
  containerImage: string;
  /** 附加靶机镜像（单题多靶机） */
  extraContainerImages: ExtraContainerImage[];
  /** 靶机拓扑节点 */
  topologyNodes: TopologyNode[];
  /** 靶机拓扑连线 */
  topologyEdges: TopologyEdge[];
  /**
   * Memory limit (MB)
   * @format int32
   */
  memoryLimit?: number | null;
  /**
   * CPU limit (0.1 CPUs)
   * @format int32
   */
  cpuCount?: number | null;
  /**
   * Storage limit (MB)
   * @format int32
   */
  storageLimit?: number | null;
  /**
   * Container exposed port
   * @format int32
   */
  exposePort?: number | null;
  /** Container network mode */
  networkMode?: NetworkMode | null;
  /** Whether to record traffic */
  enableTrafficCapture?: boolean | null;
  /** Whether to disable blood bonus */
  disableBloodBonus?: boolean | null;
  /**
   * The deadline of the challenge, null means no deadline
   * @format uint64
   */
  deadlineUtc?: number | null;
  /**
   * Maximum number of submissions allowed per team (0 = no limit)
   * @format int32
   */
  submissionLimit: number;
  /**
   * Initial score
   * @format int32
   */
  originalScore: number;
  /**
   * Minimum score rate
   * @format double
   * @min 0
   * @max 1
   */
  minScoreRate: number;
  /**
   * Difficulty coefficient
   * @format double
   */
  difficulty: number;
  /** Recruitment week (1-5 for weeks, 6 for extension, null if not assigned) */
  week?: number | null;
}

export interface Attachment {
  /** @format int32 */
  id: number;
  /** Attachment type */
  type: FileType;
  /** Default file URL */
  url?: string | null;
  /**
   * Get attachment size
   * @format int64
   */
  fileSize?: number | null;
}

export interface ContainerInfoModel {
  /** Container status */
  status?: ContainerStatus;
  /**
   * Container creation time
   * @format uint64
   */
  startedAt?: number;
  /**
   * Expected container stop time
   * @format uint64
   */
  expectStopAt?: number;
  /** Challenge entry point */
  entry?: string;
}

/** Flag information (Edit) */
export interface FlagInfoModel {
  /**
   * Flag Id
   * @format int32
   */
  id?: number;
  /** Flag text */
  flag?: string;
  /** Attachment corresponding to the Flag */
  attachment?: Attachment | null;
}

/** Basic challenge information (Edit) */
export interface ChallengeInfoModel {
  /**
   * Challenge ID
   * @format int32
   */
  id?: number;
  /**
   * Challenge title
   * @minLength 1
   */
  title: string;
  /** Challenge category */
  category?: ChallengeCategory;
  /** Challenge type */
  type?: ChallengeType;
  /** Is the challenge enabled */
  isEnabled?: boolean;
  /**
   * Challenge score
   * @format int32
   */
  score?: number;
  /**
   * Minimum score
   * @format int32
   */
  minScore?: number;
  /**
   * Original score
   * @format int32
   */
  originalScore?: number;
  /**
   * The deadline of the challenge, null means no deadline
   * @format uint64
   */
  deadlineUtc?: number | null;
  /** Recruitment week (1-5 for weeks, 6 for extension, null if not assigned) */
  week?: number | null;
  /** 当前登录用户是否可编辑该题目（出题人可见全部题目，但只能改自己的） */
  canEdit?: boolean;
  /** 当前登录用户是否可查看并测题（同方向交叉查看，不可修改） */
  canTest?: boolean;
  /** 题目创建者用户名 */
  authorName?: string | null;
}

/** Challenge update information (Edit) */
export interface ChallengeUpdateModel {
  /**
   * Challenge title
   * @minLength 1
   */
  title?: string | null;
  /** Challenge content */
  content?: string | null;
  /**
   * Flag template, used to generate Flag based on Token and challenge/game information
   * @maxLength 120
   */
  flagTemplate?: string | null;
  /** Challenge category */
  category?: ChallengeCategory | null;
  /** Challenge hints */
  hints?: string[] | null;
  /** Is the challenge enabled */
  isEnabled?: boolean | null;
  /** Unified file name */
  fileName?: string | null;
  /**
   * The deadline of the challenge, null means no deadline
   * @format uint64
   */
  deadlineUtc?: number | null;
  /**
   * Maximum number of flag submissions allowed per team for this challenge (0 = no limit)
   * @format int32
   * @min 0
   * @max 10000
   */
  submissionLimit?: number | null;
  /** Container image name and tag */
  containerImage?: string | null;
  /** 附加靶机镜像（单题多靶机）；传空数组清空，null 保持原值 */
  extraContainerImages?: ExtraContainerImage[] | null;
  /** 靶机拓扑节点，传空数组表示清空 */
  topologyNodes?: TopologyNode[] | null;
  /** 靶机拓扑连线，传空数组表示清空 */
  topologyEdges?: TopologyEdge[] | null;
  /**
   * Memory limit (MB)
   * @format int32
   * @min 32
   * @max 1048576
   */
  memoryLimit?: number | null;
  /**
   * CPU limit (0.1 CPUs)
   * @format int32
   * @min 1
   * @max 1024
   */
  cpuCount?: number | null;
  /**
   * Storage limit (MB)
   * @format int32
   * @min 0
   * @max 1048576
   */
  storageLimit?: number | null;
  /**
   * Container exposed port
   * @format int32
   */
  exposePort?: number | null;
  /** Container network mode */
  networkMode?: NetworkMode | null;
  /** Is traffic capture enabled (disabled by default) */
  enableTrafficCapture?: boolean | null;
  /** Is blood bonus disabled (enable by default) */
  disableBloodBonus?: boolean | null;
  /**
   * Initial score
   * @format int32
   */
  originalScore?: number | null;
  /**
   * Minimum score rate
   * @format double
   * @min 0
   * @max 1
   */
  minScoreRate?: number | null;
  /**
   * Difficulty coefficient
   * @format double
   */
  difficulty?: number | null;
  /** Recruitment week (1-5 for weeks, 6 for extension, null to keep unchanged) */
  week?: number | null;
}

/** New attachment information (Edit) */
export interface AttachmentCreateModel {
  /** Attachment type */
  attachmentType?: FileType;
  /** File hash (local file) */
  fileHash?: string | null;
  /** File URL (remote file) */
  remoteUrl?: string | null;
}

/** New Flag information (Edit) */
export interface FlagCreateModel {
  /**
   * Flag text
   * @minLength 1
   * @maxLength 127
   */
  flag: string;
  /** Attachment type */
  attachmentType?: FileType;
  /** File hash (local file) */
  fileHash?: string | null;
  /** File URL (remote file) */
  remoteUrl?: string | null;
}

/** Basic game information, excluding detailed description and current team registration status */
export interface BasicGameInfoModel {
  /** @format int32 */
  id: number;
  /** Game title */
  title?: string;
  /** Game summary */
  summary?: string;
  /** Poster image URL */
  poster?: string | null;
  /**
   * Team member limit
   * @format int32
   */
  limit?: number;
  /**
   * Start time
   * @format uint64
   */
  start: number;
  /**
   * End time
   * @format uint64
   */
  end: number;
}

/** List response */
export interface ArrayResponseOfBasicGameInfoModel {
  /** Data */
  data: BasicGameInfoModel[];
  /**
   * Data length
   * @format int32
   */
  length: number;
  /**
   * Total length
   * @format int32
   */
  total?: number;
}

/** Detailed game information, including detailed introduction and current team registration status */
export interface DetailedGameInfoModel {
  /** 已启用题目数量（0 表示该赛事未举办任何题目） */
  challengeCount?: number;
  /** @format int32 */
  id?: number;
  /** Game title */
  title?: string;
  /** Game description */
  summary?: string;
  /** Detailed introduction of the game */
  content?: string;
  /** Whether the game is hidden */
  hidden?: boolean;
  /** List of participation divisions */
  divisions?: DivisionInfo[] | null;
  /** Whether an invitation code is required */
  inviteCodeRequired?: boolean;
  /** Whether writeup submission is required */
  writeupRequired?: boolean;
  /** Game poster URL */
  poster?: string | null;
  /**
   * Team member count limit.
   * 为 1 时表示个人赛，报名无需手动建队。
   */
  limit?: number;
  /**
   * Team member count limit
   * @format int32
   */
  limit?: number;
  /**
   * Number of teams registered for participation
   * @format int32
   */
  teamCount?: number;
  /**
   * Current registered division
   * @format int32
   */
  division?: number | null;
  /** Team name for participation */
  teamName?: string | null;
  /** Whether the game is in practice mode (can still be accessed after the game ends) */
  practiceMode?: boolean;
  /** Team participation status */
  status?: ParticipationStatus;
  /**
   * Start time
   * @format uint64
   */
  start?: number;
  /**
   * End time
   * @format uint64
   */
  end?: number;
  /** Whether challenges are organized and displayed by week */
  weekModeEnabled?: boolean;
  /** 周次与分组配置（含时间窗口与名称） */
  weekBuckets?: WeekBucketInfo[];
}

export interface DivisionInfo {
  /**
   * Division ID
   * @format int32
   */
  id?: number;
  /** Division name */
  name?: string;
  /** Is the division invite code required */
  inviteCodeRequired?: boolean;
}

export interface GameJoinCheckInfoModel {
  /** The teams that the current user has joined and participated in the game */
  joinedTeams?: JoinedTeam[];
  /** IDs of divisions that can be joined */
  joinableDivisions?: number[];
}

export interface JoinedTeam {
  /**
   * Team ID
   * @format int32
   */
  id: number;
  /**
   * The division ID the team has joined
   * @format int32
   */
  division: number;
}

export interface GameJoinModel {
  /**
   * Team ID for participation.
   * 个人赛可留空，后端会自动创建个人队。
   * @format int32
   */
  teamId?: number | null;
  /**
   * Division for participation
   * @format int32
   */
  divisionId?: number | null;
  /** Invitation code for participation */
  inviteCode?: string | null;
}

/** Scoreboard */
export interface ScoreboardModel {
  /**
   * Update time
   * @format uint64
   */
  updateTimeUtc: number;
  /**
   * Blood bonus coefficient
   * @format int64
   */
  bloodBonus: number;
  /** List of top ten timelines */
  timelines: TimeLineItem[];
  /** List of team information */
  items: ScoreboardItem[];
  /** List of division information */
  divisions: DivisionItem[];
  /** Challenge information */
  challenges: Record<string, ChallengeInfo[]>;
  /**
   * Number of challenges
   * @format int32
   */
  challengeCount: number;
}

export interface TimeLineItem {
  /** @format int32 */
  divisionId?: number;
  teams?: TopTimeLine[];
}

export interface TopTimeLine {
  /**
   * Team ID
   * @format int32
   */
  id: number;
  /**
   * Team name
   * @minLength 1
   */
  name: string;
  /** Timeline */
  items: TimeLine[];
}

export interface TimeLine {
  /**
   * Time
   * @format uint64
   */
  time: number;
  /**
   * Score
   * @format int32
   */
  score: number;
}

export interface ScoreboardItem {
  /**
   * Team ID
   * @format int32
   */
  id: number;
  /**
   * Team name
   * @minLength 1
   */
  name: string;
  /** Team Bio */
  bio?: string | null;
  /**
   * Division of participation
   * @format int32
   */
  divisionId?: number | null;
  /** Team avatar */
  avatar?: string | null;
  /**
   * Score
   * @format int32
   */
  score: number;
  /** 人工加分（挑战题 WP 审核），已计入 score */
  bonusScore?: number;
  /**
   * Rank
   * @format int32
   */
  rank: number;
  /**
   * Division rank
   * @format int32
   */
  divisionRank?: number | null;
  /**
   * Last submission time
   * @format uint64
   */
  lastSubmissionTime: number;
  /** List of solved challenges */
  solvedChallenges: ChallengeItem[];
  /**
   * Number of solved challenges
   * @format int32
   */
  solvedCount: number;
}

export interface ChallengeItem {
  /**
   * Challenge ID
   * @format int32
   */
  id: number;
  /**
   * Challenge score
   * @format int32
   */
  score: number;
  /** Submission type (unsolved, first blood, second blood, third blood, or others) */
  type: SubmissionType;
  /** Username of the solver */
  userName?: string | null;
  /**
   * Submission time for the challenge, used to calculate the timeline
   * @format uint64
   */
  time: number;
}

export interface DivisionItem {
  /**
   * Division ID
   * @format int32
   */
  id: number;
  /**
   * The name of the division.
   * @minLength 1
   */
  name: string;
  /** Permissions associated with the division. */
  defaultPermissions: GamePermission;
  /** Challenge configs for this division. */
  challengeConfigs: Record<string, DivisionChallengeItem>;
}

export interface DivisionChallengeItem {
  /**
   * Challenge ID
   * @format int32
   */
  challengeId: number;
  /** Permissions for a specific challenge. */
  permissions: GamePermission;
}

export interface ChallengeInfo {
  /**
   * Challenge ID
   * @format int32
   */
  id: number;
  /**
   * Challenge title
   * @minLength 1
   */
  title: string;
  /** Challenge category */
  category: ChallengeCategory;
  /**
   * Challenge score
   * @format int32
   */
  score: number;
  /** 所属周次（1-5 周，6 挑战题，7 其他题） */
  week?: number | null;
  /**
   * Number of teams that solved the challenge
   * @format int32
   */
  solved: number;
  /**
   * The deadline of the challenge, null means no deadline
   * @format uint64
   */
  deadline?: number | null;
  /** Bloods for the challenge */
  bloods: Blood[];
  /** Whether to disable blood bonus */
  disableBloodBonus: boolean;
  /** Recruitment week (1-5 for weeks, 6 for extension, null if not assigned) */
  week?: number | null;
}

export interface Blood {
  /**
   * Team ID
   * @format int32
   */
  id: number;
  /**
   * Team name
   * @minLength 1
   */
  name: string;
  /** Team avatar */
  avatar?: string | null;
  /**
   * Time when the blood was obtained
   * @format uint64
   */
  submitTimeUtc?: number | null;
}

/**
 * Game event, recorded but not sent to the client.
 * Information includes flag submission, container start/stop, cheating, and score changes.
 */
export type GameEvent = FormattableDataOfEventType & {
  /**
   * Publish time
   * @format uint64
   */
  time: number;
  /** Related username */
  user?: string;
  /** Related team name */
  team?: string;
};

/** Formattable data */
export interface FormattableDataOfEventType {
  /** Data type */
  type: EventType;
  /** List of formatted values */
  values: string[];
}

export interface Submission {
  /**
   * Submitted answer string
   * @maxLength 127
   */
  answer?: string;
  /** Status of the submitted answer */
  status?: AnswerResult;
  /**
   * Time the answer was submitted
   * @format uint64
   */
  time?: number;
  /** User who submitted */
  user?: string;
  /** Team that submitted */
  team?: string;
  /** Challenge that was submitted */
  challenge?: string;
}

/** Cheat behavior information */
export interface CheatInfoModel {
  /** 异常行为类型：FlagShared 共享 flag / MassSubmission 短时间大量提交 */
  behavior?: string | null;
  /** 提交者真实姓名 */
  realName?: string | null;
  /** 提交者学号 */
  stdNumber?: string | null;
  /** 提供 flag 一方的队员（姓名(学号)），用于溯源 */
  sourceMembers?: string | null;
  /** Team owning the flag */
  ownedTeam?: ParticipationModel;
  /** Team submitting the flag */
  submitTeam?: ParticipationModel;
  /** Submission corresponding to this cheating behavior */
  submission?: Submission;
}

/** Team participation information */
export interface ParticipationModel {
  /**
   * Participation ID
   * @format int32
   */
  id?: number;
  /** Team information */
  team?: TeamModel;
  /** Team participation status */
  status?: ParticipationStatus;
  /** Team division */
  division?: string | null;
  /**
   * Team division ID
   * @format int32
   */
  divisionId?: number | null;
}

export interface ChallengeTrafficModel {
  /**
   * Challenge ID
   * @format int32
   */
  id?: number;
  /**
   * Challenge title
   * @minLength 1
   */
  title: string;
  /** Challenge category */
  category?: ChallengeCategory;
  /** Challenge type */
  type?: ChallengeType;
  /** Is the challenge enabled */
  isEnabled?: boolean;
  /**
   * Number of team traffic captured by the challenge
   * @format int32
   */
  count?: number;
}

/** Team traffic information */
export interface TeamTrafficModel {
  /**
   * Participation ID
   * @format int32
   */
  id?: number;
  /**
   * Team Id
   * @format int32
   */
  teamId?: number;
  /** Team name */
  name?: string | null;
  /** Division of participation */
  division?: string | null;
  /** Avatar URL */
  avatar?: string | null;
  /**
   * Number of traffic captured by the challenge
   * @format int32
   */
  count?: number;
}

/** File record */
export interface FileRecord {
  /** File name */
  fileName?: string;
  /**
   * File size
   * @format int64
   */
  size?: number;
  /**
   * File modification date
   * @format uint64
   */
  updateTime?: number;
}

export interface GameDetailModel {
  /** Challenge information */
  challenges?: Record<string, ChallengeInfo[]>;
  /**
   * Number of challenges
   * @format int32
   */
  challengeCount?: number;
  /** Scoreboard information */
  rank?: ScoreboardItem | null;
  /**
   * Team token
   * @minLength 1
   */
  teamToken: string;
  /** Whether writeup submission is required */
  writeupRequired: boolean;
  /**
   * Writeup submission deadline
   * @format uint64
   */
  writeupDeadline: number;
}

/** Participation for review (Admin) */
export interface ParticipationInfoModel {
  /**
   * Participation ID
   * @format int32
   */
  id: number;
  /** Participating team */
  team: TeamWithDetailedUserInfo;
  /** Registered members */
  registeredMembers: string[];
  /**
   * Division of the game
   * @format int32
   */
  divisionId?: number | null;
  /** Participation status */
  status: ParticipationStatus;
}

/** Detailed team information for review (Admin) */
export interface TeamWithDetailedUserInfo {
  /**
   * Team ID
   * @format int32
   */
  id?: number;
  /** Is locked */
  locked?: boolean;
  /**
   * Captain ID
   * @format guid
   */
  captainId?: string;
  /** Team name */
  name?: string | null;
  /** Team bio */
  bio?: string | null;
  /** Avatar URL */
  avatar?: string | null;
  /** Team members */
  members?: ProfileUserInfoModel[];
}

/** Challenge detailed information */
export interface ChallengeDetailModel {
  /**
   * Challenge ID
   * @format int32
   */
  id?: number;
  /** Challenge title */
  title?: string;
  /** Challenge content */
  content?: string;
  /** Challenge category */
  category?: ChallengeCategory;
  /** Challenge hints */
  hints?: string[] | null;
  /**
   * Current score of the challenge
   * @format int32
   */
  score?: number;
  /** Challenge type */
  type?: ChallengeType;
  /** Flag context */
  context?: ClientFlagContext;
  /**
   * Maximum number of attempts allowed (0 = no limit)
   * @format int32
   */
  limit?: number;
  /**
   * Current attempt count
   * @format int32
   */
  attempts?: number;
  /**
   * Deadline of the challenge, null means no deadline
   * @format uint64
   */
  deadline?: number | null;
  /** Recruitment week (1-5 for weeks, 6 for extension, null if not assigned) */
  week?: number | null;
}

/** 单题多靶机模式下的单个靶机入口 */
export interface ContainerEntryModel {
  /** 靶机名称（如 Web、数据库）；未命名时按序号展示 */
  name?: string | null;
  /** 靶机连接地址 */
  entry?: string | null;
  /**
   * 该靶机的关闭时间
   * @format uint64
   */
  closeTime?: number | null;
  /** 靶机状态 */
  status: ContainerStatus;
}

/** 附加靶机镜像配置（出题人编辑） */
export interface ExtraContainerImage {
  /** 靶机名称，用于区分各入口 */
  name?: string | null;
  /** 镜像名与 tag */
  image: string;
  /**
   * 容器暴露端口
   * @format int32
   */
  exposePort: number;
  /** 是否启用流量捕获 */
  enableTrafficCapture: boolean;
}

/** 靶机拓扑节点（出题人编辑） */
export interface TopologyNode {
  /** 节点标识，由前端生成，连线两端引用此值 */
  id: string;
  /** 靶机名称 */
  name?: string | null;
  /** 镜像名与 tag */
  image: string;
  /**
   * 容器暴露端口
   * @format int32
   */
  exposePort: number;
  /** 是否把入口地址下发给选手 */
  isEntry: boolean;
  /** 是否启用流量捕获 */
  enableTrafficCapture: boolean;
  /** 画布横坐标 */
  x: number;
  /** 画布纵坐标 */
  y: number;
}

/** 靶机拓扑连线（出题人编辑） */
export interface TopologyEdge {
  /** 连线标识 */
  id: string;
  /** 起点节点 id */
  from: string;
  /** 终点节点 id */
  to: string;
  /** 连线说明（协议或访问方式） */
  label?: string | null;
}

/** 拓扑节点（下发给选手的只读视图） */
export interface TopologyNodeModel {
  id: string;
  name?: string | null;
  /** @format int32 */
  exposePort: number;
  /** 是否为入口靶机 */
  isEntry: boolean;
  /**
   * 与实例列表对齐的序号，-1 表示未创建
   * @format int32
   */
  instanceIndex: number;
  /** @format double */
  x: number;
  /** @format double */
  y: number;
}

/** 拓扑连线（下发给选手的只读视图） */
export interface TopologyLinkModel {
  id: string;
  from: string;
  to: string;
  label?: string | null;
}

/** 题目靶机拓扑（只读展示） */
export interface TopologyGraphModel {
  nodes: TopologyNodeModel[];
  links: TopologyLinkModel[];
}

export interface ClientFlagContext {
  /**
   * Close time of the challenge instance
   * @format uint64
   */
  closeTime?: number | null;
  /** Connection method of the challenge instance */
  instanceEntry?: string | null;
  /** 单题多靶机模式下各靶机的独立入口；单靶机题目为空 */
  instanceEntries?: ContainerEntryModel[] | null;
  /** 靶机拓扑（只读图形，仅用于题面展示） */
  instanceTopology?: TopologyGraphModel | null;
  /** Attachment URL */
  url?: string | null;
  /**
   * Attachment file size
   * @format int64
   */
  fileSize?: number | null;
}

/** Flag submission */
export interface FlagSubmitModel {
  /**
   * Flag content
   * @minLength 1
   */
  flag: string;
}

/** Game writeup submission information */
export interface BasicWriteupInfoModel {
  /** Whether it has been submitted */
  submitted?: boolean;
  /** File name */
  name?: string;
  /**
   * File size
   * @format int64
   */
  fileSize?: number;
  /** Writeup additional notes */
  note?: string;
}

/** Post information */
export interface PostInfoModel {
  /**
   * Post ID
   * @minLength 1
   */
  id: string;
  /**
   * Post title
   * @minLength 1
   */
  title: string;
  /**
   * Post summary
   * @minLength 1
   */
  summary: string;
  /** Is pinned */
  isPinned: boolean;
  /** Post tags */
  tags?: string[] | null;
  /** Author avatar */
  authorAvatar?: string | null;
  /** Author name */
  authorName?: string | null;
  /**
   * Update time
   * @format uint64
   */
  time: number;
}

/** Client configuration */
export interface ClientConfig {
  /** Platform prefix name */
  title?: string;
  /** Platform slogan */
  slogan?: string;
  /** Footer information */
  footerInfo?: string | null;
  /** Custom theme color */
  customTheme?: string | null;
  /** The public key used for API requests */
  apiPublicKey?: string | null;
  /** Platform logo URL */
  logoUrl?: string | null;
  /** 首页赛道入口绑定的赛事 */
  tracks?: ClientTrackConfig | null;
  /** Container port mapping type */
  portMapping?: ContainerPortMappingType;
  /**
   * Default container lifetime in minutes
   * @format int32
   */
  defaultLifetime?: number;
  /**
   * Extension duration for each renewal in minutes
   * @format int32
   */
  extensionDuration?: number;
  /**
   * Renewal window before container stops in minutes
   * @format int32
   */
  renewalWindow?: number;
  /** 登录页外部登录（SSO）区配置，未启用时为 null */
  sso?: ClientSsoConfig | null;
  /** 镜像地址固定前缀；出题人填写镜像时只需填后缀。为空表示未配置 */
  containerImagePrefix?: string | null;
}

/** 学校统一身份认证（SSO）区配置 */
/** 首页赛道入口绑定的赛事 */
/** 单个分桶（某周 / 挑战题 / 其他题） */
export interface WeekBucketInfo {
  /** 1-5 为周次，6 为挑战题，7 为其他题 */
  key?: number;
  /** 显示名称 */
  name?: string;
  /** 开始时间（UTC），仅周次桶有值 */
  startUtc?: string | null;
  /** 结束时间（UTC），仅周次桶有值 */
  endUtc?: string | null;
  /** 当前时刻是否可提交 */
  isOpen?: boolean;
}

export interface ClientTrackConfig {
  /** 主办赛道绑定的赛事 Id，0 表示未绑定 */
  officialGameId?: number;
  /** 公开赛道绑定的赛事 Id，0 表示未绑定 */
  publicGameId?: number;
}

export interface ClientSsoConfig {
  /** 区域标题 */
  title?: string;
  /** 区域说明 */
  description?: string | null;
  /** 学校列表 */
  schools?: ClientSsoSchool[];
  /** 是否允许用户名 / 邮箱 + 密码登录 */
  localLoginEnabled?: boolean;
}

/** 学校认证模式 */
export enum SsoAuthMode {
  Cas = 'Cas',
  Email = 'Email',
  /** 仅邀请码绑定：登录页不显示该校专属入口 */
  Invite = 'Invite',
}

/** 单所学校 */
export interface ClientSsoSchool {
  /** 学校名称 */
  name?: string;
  /** 路由短名 */
  slug?: string;
  /** 认证模式 */
  mode?: SsoAuthMode;
  /** CAS 登录页地址 */
  loginUrl?: string;
  /** 校徽 / 图标 URL */
  icon?: string | null;
  /** 允许的邮箱后缀 */
  emailSuffixes?: string[];
}


/** Client CAPTCHA information */
export interface ClientCaptchaInfoModel {
  /** Captcha Provider Type */
  type?: CaptchaProvider;
  /** Site Key */
  siteKey?: string;
}

/** Hash Pow verification */
export interface HashPowChallenge {
  /** Challenge ID */
  id?: string;
  /** Verification challenge */
  challenge?: string;
  /**
   * Difficulty coefficient
   * @format int32
   */
  difficulty?: number;
}

/** Team information update */
export interface TeamUpdateModel {
  /**
   * Team name
   * @maxLength 20
   */
  name?: string | null;
  /**
   * Team bio
   * @maxLength 72
   */
  bio?: string | null;
}

export interface TeamTransferModel {
  /**
   * New captain ID
   * @format guid
   * @minLength 1
   */
  newCaptainId: string;
}

/** Signature verification */
export interface SignatureVerifyModel {
  /**
   * Team token
   * @minLength 1
   */
  teamToken: string;
  /**
   * Game public key, Base64 encoded
   * @minLength 1
   */
  publicKey: string;
}

import { apiLanguage } from "@Utils/I18n";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...params2,
      headers: {
        ...(method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]),
        ...params1.headers,
        ...(params2 && params2.headers),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...requestParams.headers,
        ...(type && type !== ContentType.FormData
          ? { "Content-Type": type }
          : {}),
        "Accept-Language": apiLanguage,
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

import useSWR, { MutatorOptions, SWRConfiguration, mutate } from "swr";

/**
 * @title GZCTF Server API
 * @version v1
 *
 * GZCTF Server API Document
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  account = {
    /**
     * @description Use this API to update user's avatar. User permissions required.
     *
     * @tags Account
     * @name AccountAvatar
     * @summary Update user avatar
     * @request PUT:/api/account/avatar
     */
    accountAvatar: (
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<string, RequestResponse>({
        path: `/api/account/avatar`,
        method: "PUT",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to change user's email. User permissions required. Email URL: /confirm
     *
     * @tags Account
     * @name AccountChangeEmail
     * @summary User email change
     * @request PUT:/api/account/changeemail
     */
    accountChangeEmail: (data: MailChangeModel, params: RequestParams = {}) =>
      this.request<RequestResponseOfBoolean, RequestResponse>({
        path: `/api/account/changeemail`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to change user's password. User permissions required.
     *
     * @tags Account
     * @name AccountChangePassword
     * @summary User password change
     * @request PUT:/api/account/changepassword
     */
    accountChangePassword: (
      data: PasswordChangeModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/account/changepassword`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to log in to the account.
     *
     * @tags Account
     * @name AccountLogIn
     * @summary User login
     * @request POST:/api/account/login
     */
    accountLogIn: (data: LoginModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/account/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to log out of the account. User permissions required.
     *
     * @tags Account
     * @name AccountLogOut
     * @summary User logout
     * @request POST:/api/account/logout
     */
    accountLogOut: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/account/logout`,
        method: "POST",
        ...params,
      }),

    /**
     * @description Use this API to confirm email change. Email verification code required. User permissions required.
     *
     * @tags Account
     * @name AccountMailChangeConfirm
     * @summary User email change confirmation
     * @request POST:/api/account/mailchangeconfirm
     */
    accountMailChangeConfirm: (
      data: AccountVerifyModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/account/mailchangeconfirm`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to reset the password. Email verification code is required.
     *
     * @tags Account
     * @name AccountPasswordReset
     * @summary User password reset
     * @request POST:/api/account/passwordreset
     */
    accountPasswordReset: (
      data: PasswordResetModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/account/passwordreset`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to get user information. User permissions required.
     *
     * @tags Account
     * @name AccountProfile
     * @summary Get user information
     * @request GET:/api/account/profile
     */
    accountProfile: (params: RequestParams = {}) =>
      this.request<ProfileUserInfoModel, RequestResponse>({
        path: `/api/account/profile`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useAccountProfile: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ProfileUserInfoModel, RequestResponse>(
        doFetch ? `/api/account/profile` : null,
        options,
      ),

    /**
     * @description 获取可选学校列表（注册 / 报名时选择学校）
     * @tags Sso
     * @name useSsoSchools
     * @request GET:/api/account/sso/schools
     */
    useSsoSchools: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<SchoolOptionModel[], RequestResponse>(
        doFetch ? `/api/account/sso/schools` : null,
        options,
      ),

    mutateAccountProfile: (
      data?: ProfileUserInfoModel | Promise<ProfileUserInfoModel>,
      options?: MutatorOptions,
    ) => mutate<ProfileUserInfoModel>(`/api/account/profile`, data, options),

    /**
     * @description Use this API to request password recovery. Sends an email to the user. Email URL: /reset
     *
     * @tags Account
     * @name AccountRecovery
     * @summary User password recovery request
     * @request POST:/api/account/recovery
     */
    accountRecovery: (data: RecoveryModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/account/recovery`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to register a new user. In development environment, no verification. Email URL: /verify
     *
     * @tags Account
     * @name AccountRegister
     * @summary User registration
     * @request POST:/api/account/register
     */
    accountRegister: (data: RegisterModel, params: RequestParams = {}) =>
      this.request<RequestResponseOfRegisterStatus, RequestResponse>({
        path: `/api/account/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to update username and description. User permissions required.
     *
     * @tags Account
     * @name AccountUpdate
     * @summary User data update
     * @request PUT:/api/account/update
     */
    accountUpdate: (data: ProfileUpdateModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/account/update`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to confirm email using the verification code.
     *
     * @tags Account
     * @name AccountVerify
     * @summary User email confirmation
     * @request POST:/api/account/verify
     */
    accountVerify: (data: AccountVerifyModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/account/verify`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 获取可选学校列表（注册 / 报名时选择学校）
     *
     * @tags Sso
     * @name SsoSchools
     * @summary 学校列表
     * @request GET:/api/account/sso/schools
     */
    ssoSchools: (params: RequestParams = {}) =>
      this.request<SchoolOptionModel[], any>({
        path: `/api/account/sso/schools`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description 未使用快速登录的用户，可用邀请码绑定学校
     *
     * @tags Sso
     * @name SsoBind
     * @summary 邀请码绑定学校
     * @request POST:/api/account/sso/bind
     */
    ssoBind: (data: SchoolBindModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/account/sso/bind`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 校验邮箱后缀属于该校后，发送 6 位数字验证码
     *
     * @tags Sso
     * @name SsoSendCode
     * @summary 发送邮箱验证码
     * @request POST:/api/account/sso/sendCode
     */
    ssoSendCode: (data: SchoolCodeSendModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/account/sso/sendCode`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 校验验证码并判断该邮箱是否已注册
     *
     * @tags Sso
     * @name SsoCheckCode
     * @summary 校验验证码
     * @request POST:/api/account/sso/checkCode
     */
    ssoCheckCode: (data: SchoolCodeLoginModel, params: RequestParams = {}) =>
      this.request<SchoolCodeCheckResult, RequestResponse>({
        path: `/api/account/sso/checkCode`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 未注册则自动创建账号并绑定学校，已注册则直接登录
     *
     * @tags Sso
     * @name SsoLoginWithCode
     * @summary 验证码一键注册 / 登录
     * @request POST:/api/account/sso/loginWithCode
     */
    ssoLoginWithCode: (data: SchoolCodeLoginModel, params: RequestParams = {}) =>
      this.request<SchoolCodeLoginResult, RequestResponse>({
        path: `/api/account/sso/loginWithCode`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  verify = {
    /**
     * @description 待审核学籍列表。学校管理员只能看到自己负责学校的学生，
     * 系统管理员可通过 school 参数筛选任意学校。
     *
     * @tags Verify
     * @name VerifyList
     * @summary 待审核学籍列表
     * @request GET:/api/verify/list
     */
    verifyList: (
      query?: {
        /** 按学校短名筛选 */
        school?: string;
        /** 按审核状态筛选 */
        status?: VerifyStatus;
        /** 分页数量 */
        count?: number;
        /** 跳过条数 */
        skip?: number;
        /** 按用户名 / 姓名 / 学号模糊搜索 */
        hint?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<VerifyListModel, any>({
        path: `/api/verify/list`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description 审核通过
     * @tags Verify
     * @name VerifyApprove
     * @request POST:/api/verify/approve
     */
    verifyApprove: (data: VerifyActionModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/verify/approve`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 审核驳回
     * @tags Verify
     * @name VerifyReject
     * @request POST:/api/verify/reject
     */
    verifyReject: (data: VerifyActionModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/verify/reject`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 批量审核通过
     * @tags Verify
     * @name VerifyBatchApprove
     * @request POST:/api/verify/batchApprove
     */
    verifyBatchApprove: (data: VerifyBatchModel, params: RequestParams = {}) =>
      this.request<RequestResponse, RequestResponse>({
        path: `/api/verify/batchApprove`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 当前用户的审核权限信息
     * @tags Verify
     * @name VerifyPermission
     * @request GET:/api/verify/permission
     */
    verifyPermission: (params: RequestParams = {}) =>
      this.request<VerifyPermissionModel, any>({
        path: `/api/verify/permission`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description 待审核学籍列表
     * @tags Verify
     * @name useVerifyList
     * @request GET:/api/verify/list
     */
    useVerifyList: (
      query?: {
        school?: string;
        status?: VerifyStatus;
        count?: number;
        skip?: number;
        hint?: string;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<VerifyListModel, RequestResponse>(
        doFetch ? `/api/verify/list` : null,
        options,
      ),

    /**
     * @description 当前用户的审核权限
     * @tags Verify
     * @name useVerifyPermission
     * @request GET:/api/verify/permission
     */
    useVerifyPermission: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<VerifyPermissionModel, RequestResponse>(
        doFetch ? `/api/verify/permission` : null,
        options,
      ),
  };
  teamDivision = {
    /**
     * @description 某场比赛的队伍与组别列表（学校负责人仅本校本队）
     *
     * @tags TeamDivision
     * @name TeamDivisionList
     * @request GET:/api/teamdivision/Games/{gameId}
     */
    teamDivisionGames: (params: RequestParams = {}) =>
      this.request<TeamDivisionGameModel[], any>({
        path: `/api/teamdivision/Games`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useTeamDivisionGames: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<TeamDivisionGameModel[], RequestResponse>(
        doFetch ? `/api/teamdivision/Games` : null,
        options,
      ),

    teamDivisionList: (gameId: number, params: RequestParams = {}) =>
      this.request<TeamDivisionListModel, any>({
        path: `/api/teamdivision/Games/${gameId}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description 修改队伍组别
     *
     * @tags TeamDivision
     * @name TeamDivisionUpdate
     * @request PUT:/api/teamdivision/Participation/{id}
     */
    teamDivisionUpdate: (id: number, data: TeamDivisionUpdateModel, params: RequestParams = {}) =>
      this.request<any, RequestResponse>({
        path: `/api/teamdivision/Participation/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 某场比赛的队伍与组别列表
     * @tags TeamDivision
     * @name useTeamDivisionList
     * @request GET:/api/teamdivision/Games/{gameId}
     */
    useTeamDivisionList: (gameId: number, options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<TeamDivisionListModel, RequestResponse>(
        doFetch && gameId > 0 ? `/api/teamdivision/Games/${gameId}` : null,
        options,
      ),
  }

  school = {
    /**
     * @description 报名数据大屏：各校报名人数统计
     *
     * @tags School
     * @name SchoolStats
     * @summary 各校报名人数统计
     * @request GET:/api/school/Stats
     */
    schoolStats: (params: RequestParams = {}) =>
      this.request<SchoolStatsModel, any>({
        path: `/api/school/Stats`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description 学校设置页聚合数据（学校列表 + 可选赛区 + 年级选项）
     *
     * @tags School
     * @name SchoolSettings
     * @summary 学校设置页聚合数据
     * @request GET:/api/school/settings
     */
    schoolSettings: (params: RequestParams = {}) =>
      this.request<SchoolSettingsModel, any>({
        path: `/api/school/settings`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description 新增学校
     *
     * @tags School
     * @name SchoolCreate
     * @summary 新增学校
     * @request POST:/api/school
     */
    schoolCreate: (data: SchoolEditModel, params: RequestParams = {}) =>
      this.request<any, RequestResponse>({
        path: `/api/school`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 编辑学校
     *
     * @tags School
     * @name SchoolUpdate
     * @summary 编辑学校
     * @request PUT:/api/school/{id}
     */
    schoolUpdate: (id: number, data: SchoolEditModel, params: RequestParams = {}) =>
      this.request<any, RequestResponse>({
        path: `/api/school/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 删除学校（已有学生绑定时拒绝）
     *
     * @tags School
     * @name SchoolDelete
     * @summary 删除学校
     * @request DELETE:/api/school/{id}
     */
    schoolDelete: (id: number, params: RequestParams = {}) =>
      this.request<any, RequestResponse>({
        path: `/api/school/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description 批量设置各校报名邀请码
     *
     * @tags School
     * @name SchoolInviteCodes
     * @summary 批量设置报名邀请码
     * @request POST:/api/school/inviteCodes
     */
    schoolInviteCodes: (data: SchoolInviteBatchModel[], params: RequestParams = {}) =>
      this.request<any, RequestResponse>({
        path: `/api/school/inviteCodes`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description 学校设置页聚合数据
     * @tags School
     * @name useSchoolSettings
     * @request GET:/api/school/settings
     */
    useSchoolSettings: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<SchoolSettingsModel, RequestResponse>(
        doFetch ? `/api/school/settings` : null,
        options,
      ),

    /**
     * @description 报名数据大屏：各校报名人数统计
     * @tags School
     * @name useSchoolStats
     * @request GET:/api/school/Stats
     */
    useSchoolStats: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<SchoolStatsModel, RequestResponse>(
        doFetch ? `/api/school/Stats` : null,
        options,
      ),

    /**
     * @description 解析学校分组：普通学员查自己，管理员可传 slug / userId 预览
     * @tags School
     * @name SchoolResolve
     * @request GET:/api/school/resolve
     */
    schoolResolve: (query?: { slug?: string; userId?: string }, params: RequestParams = {}) =>
      this.request<SchoolResolveResult, any>({
        path: `/api/school/resolve`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description 解析学校分组：普通学员查自己，管理员可传 slug / userId 预览
     * @tags School
     * @name useSchoolResolve
     * @request GET:/api/school/resolve
     */
    useSchoolResolve: (
      query?: { slug?: string; userId?: string },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<SchoolResolveResult, RequestResponse>(
        doFetch
          ? `/api/school/resolve${
              query && Object.keys(query).length ? "?" + Object.entries(query).filter(([,v])=>v!=null).map(([k,v])=>`${k}=${encodeURIComponent(String(v))}`).join("&") : ""
            }`
          : null,
        options,
      ),
  };
  admin = {
    /**
     * @description Use this API to add users in batch, requires Admin permission
     *
     * @tags Admin
     * @name AdminAddUsers
     * @summary Add users in batch
     * @request POST:/api/admin/users
     */
    adminAddUsers: (data: UserCreateModel[], params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/users`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to delete team, requires Admin permission
     *
     * @tags Admin
     * @name AdminDeleteTeam
     * @summary Delete team
     * @request DELETE:/api/admin/teams/{id}
     */
    adminDeleteTeam: (id: number, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/admin/teams/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to delete user, requires Admin permission
     *
     * @tags Admin
     * @name AdminDeleteUser
     * @summary Delete user
     * @request DELETE:/api/admin/users/{userid}
     */
    adminDeleteUser: (userid: string, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/admin/users/${userid}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to forcibly delete container instance, requires Admin permission
     *
     * @tags Admin
     * @name AdminDestroyInstance
     * @summary Delete container instance
     * @request DELETE:/api/admin/instances/{id}
     */
    adminDestroyInstance: (id: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/instances/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Use this API to download all Writeups, requires Admin permission
     *
     * @tags Admin
     * @name AdminDownloadAllWriteups
     * @summary Download all Writeups
     * @request GET:/api/admin/writeups/{id}/all
     */
    adminDownloadAllWriteups: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/writeups/${id}/all`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Use this API to get all files, requires Admin permission
     *
     * @tags Admin
     * @name AdminFiles
     * @summary Get all files
     * @request GET:/api/admin/files
     */
    adminFiles: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfLocalFile, RequestResponse>({
        path: `/api/admin/files`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useAdminFiles: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ArrayResponseOfLocalFile, RequestResponse>(
        doFetch ? [`/api/admin/files`, query] : null,
        options,
      ),

    mutateAdminFiles: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?: ArrayResponseOfLocalFile | Promise<ArrayResponseOfLocalFile>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfLocalFile>(
        [`/api/admin/files`, query],
        data,
        options,
      ),

    /**
     * @description Use this API to get global settings, requires Admin permission
     *
     * @tags Admin
     * @name AdminGetConfigs
     * @summary Get configuration
     * @request GET:/api/admin/config
     */
    adminGetConfigs: (params: RequestParams = {}) =>
      this.request<ConfigEditModel, RequestResponse>({
        path: `/api/admin/config`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useAdminGetConfigs: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ConfigEditModel, RequestResponse>(
        doFetch ? `/api/admin/config` : null,
        options,
      ),

    mutateAdminGetConfigs: (
      data?: ConfigEditModel | Promise<ConfigEditModel>,
      options?: MutatorOptions,
    ) => mutate<ConfigEditModel>(`/api/admin/config`, data, options),

    /**
     * @description Use this API to get all container instances, requires Admin permission
     *
     * @tags Admin
     * @name AdminInstances
     * @summary Get all container instances
     * @request GET:/api/admin/instances
     */
    adminInstances: (params: RequestParams = {}) =>
      this.request<ArrayResponseOfContainerInstanceModel, RequestResponse>({
        path: `/api/admin/instances`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useAdminInstances: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ArrayResponseOfContainerInstanceModel, RequestResponse>(
        doFetch ? `/api/admin/instances` : null,
        options,
      ),

    mutateAdminInstances: (
      data?:
        | ArrayResponseOfContainerInstanceModel
        | Promise<ArrayResponseOfContainerInstanceModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfContainerInstanceModel>(
        `/api/admin/instances`,
        data,
        options,
      ),

    /**
     * @description Use this API to get all logs, requires Admin permission
     *
     * @tags Admin
     * @name AdminLogs
     * @summary Get all logs
     * @request GET:/api/admin/logs
     */
    adminLogs: (
      query?: {
        /** @default "All" */
        level?: string | null;
        /**
         * @format int32
         * @min 0
         * @max 1000
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<LogMessageModel[], RequestResponse>({
        path: `/api/admin/logs`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useAdminLogs: (
      query?: {
        /** @default "All" */
        level?: string | null;
        /**
         * @format int32
         * @min 0
         * @max 1000
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<LogMessageModel[], RequestResponse>(
        doFetch ? [`/api/admin/logs`, query] : null,
        options,
      ),

    mutateAdminLogs: (
      query?: {
        /** @default "All" */
        level?: string | null;
        /**
         * @format int32
         * @min 0
         * @max 1000
         * @default 50
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?: LogMessageModel[] | Promise<LogMessageModel[]>,
      options?: MutatorOptions,
    ) => mutate<LogMessageModel[]>([`/api/admin/logs`, query], data, options),

    /**
     * @description Use this API to update team participation status, review application, requires Admin permission
     *
     * @tags Admin
     * @name AdminParticipation
     * @summary Update participation status
     * @request PUT:/api/admin/participation/{id}
     */
    adminParticipation: (
      id: number,
      data: ParticipationEditModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/participation/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to reset the platform Logo, requires Admin permission
     *
     * @tags Admin
     * @name AdminResetLogo
     * @summary Reset platform Logo
     * @request DELETE:/api/admin/config/logo
     */
    adminResetLogo: (params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/config/logo`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Use this API to reset user password, requires Admin permission
     *
     * @tags Admin
     * @name AdminResetPassword
     * @summary Reset user password
     * @request DELETE:/api/admin/users/{userid}/password
     */
    adminResetPassword: (userid: string, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/admin/users/${userid}/password`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to search teams, requires Admin permission
     *
     * @tags Admin
     * @name AdminSearchTeams
     * @summary Search teams
     * @request POST:/api/admin/teams/search
     */
    adminSearchTeams: (
      query?: {
        hint?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfTeamInfoModel, RequestResponse>({
        path: `/api/admin/teams/search`,
        method: "POST",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to search users, requires Admin permission
     *
     * @tags Admin
     * @name AdminSearchUsers
     * @summary Search users
     * @request POST:/api/admin/users/search
     */
    adminSearchUsers: (
      query?: {
        hint?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfUserInfoModel, RequestResponse>({
        path: `/api/admin/users/search`,
        method: "POST",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this API to get all teams, requires Admin permission
     *
     * @tags Admin
     * @name AdminTeams
     * @summary Get all team information
     * @request GET:/api/admin/teams
     */
    adminTeams: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfTeamInfoModel, RequestResponse>({
        path: `/api/admin/teams`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useAdminTeams: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ArrayResponseOfTeamInfoModel, RequestResponse>(
        doFetch ? [`/api/admin/teams`, query] : null,
        options,
      ),

    mutateAdminTeams: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?:
        | ArrayResponseOfTeamInfoModel
        | Promise<ArrayResponseOfTeamInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfTeamInfoModel>(
        [`/api/admin/teams`, query],
        data,
        options,
      ),

    /**
     * @description Use this API to change global settings, requires Admin permission
     *
     * @tags Admin
     * @name AdminUpdateConfigs
     * @summary Change configuration
     * @request PUT:/api/admin/config
     */
    adminUpdateConfigs: (data: ConfigEditModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/config`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to change the platform Logo, requires Admin permission
     *
     * @tags Admin
     * @name AdminUpdateLogo
     * @summary Change platform Logo
     * @request POST:/api/admin/config/logo
     */
    adminUpdateLogo: (
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/config/logo`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * @description Use this API to modify team information, requires Admin permission
     *
     * @tags Admin
     * @name AdminUpdateTeam
     * @summary Modify team information
     * @request PUT:/api/admin/teams/{id}
     */
    adminUpdateTeam: (
      id: number,
      data: AdminTeamModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/teams/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to modify user information, requires Admin permission
     *
     * @tags Admin
     * @name AdminUpdateUserInfo
     * @summary Modify user information
     * @request PUT:/api/admin/users/{userid}
     */
    adminUpdateUserInfo: (
      userid: string,
      data: AdminUserInfoModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/admin/users/${userid}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to get user information, requires Admin permission
     *
     * @tags Admin
     * @name AdminUserInfo
     * @summary Get user information
     * @request GET:/api/admin/users/{userid}
     */
    adminUserInfo: (userid: string, params: RequestParams = {}) =>
      this.request<ProfileUserInfoModel, RequestResponse>({
        path: `/api/admin/users/${userid}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useAdminUserInfo: (
      userid: string,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ProfileUserInfoModel, RequestResponse>(
        doFetch ? `/api/admin/users/${userid}` : null,
        options,
      ),

    mutateAdminUserInfo: (
      userid: string,
      data?: ProfileUserInfoModel | Promise<ProfileUserInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ProfileUserInfoModel>(`/api/admin/users/${userid}`, data, options),

    /**
     * @description Use this API to get all users, requires Admin permission
     *
     * @tags Admin
     * @name AdminUsers
     * @summary Get all users
     * @request GET:/api/admin/users
     */
    adminUsers: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
        /** 按学校短名筛选 */
        school?: string;
        /** 按学籍审核状态筛选 */
        verifyStatus?: VerifyStatus;
        /** 按用户名 / 姓名 / 学号 / 邮箱模糊搜索 */
        hint?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfUserInfoModel, RequestResponse>({
        path: `/api/admin/users`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useAdminUsers: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ArrayResponseOfUserInfoModel, RequestResponse>(
        doFetch ? [`/api/admin/users`, query] : null,
        options,
      ),

    mutateAdminUsers: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 500
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?:
        | ArrayResponseOfUserInfoModel
        | Promise<ArrayResponseOfUserInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfUserInfoModel>(
        [`/api/admin/users`, query],
        data,
        options,
      ),

    /**
     * @description Use this API to get Writeup basic information, requires Admin permission
     *
     * @tags Admin
     * @name AdminWriteups
     * @summary Get all Writeup basic information
     * @request GET:/api/admin/writeups/{id}
     */
    adminWriteups: (id: number, params: RequestParams = {}) =>
      this.request<WriteupInfoModel, RequestResponse>({
        path: `/api/admin/writeups/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useAdminWriteups: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<WriteupInfoModel, RequestResponse>(
        doFetch ? `/api/admin/writeups/${id}` : null,
        options,
      ),

    mutateAdminWriteups: (
      id: number,
      data?: WriteupInfoModel | Promise<WriteupInfoModel>,
      options?: MutatorOptions,
    ) => mutate<WriteupInfoModel>(`/api/admin/writeups/${id}`, data, options),
  };
  apiToken = {
    /**
     * No description
     *
     * @tags ApiToken
     * @name ApiTokenGenerateToken
     * @summary Generates a new API token.
     * @request POST:/api/tokens
     */
    apiTokenGenerateToken: (
      data: ApiTokenCreateModel,
      params: RequestParams = {},
    ) =>
      this.request<ApiTokenResponse, RequestResponse>({
        path: `/api/tokens`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags ApiToken
     * @name ApiTokenListTokens
     * @summary Lists all API tokens.
     * @request GET:/api/tokens
     */
    apiTokenListTokens: (params: RequestParams = {}) =>
      this.request<ApiToken[], RequestResponse>({
        path: `/api/tokens`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useApiTokenListTokens: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ApiToken[], RequestResponse>(
        doFetch ? `/api/tokens` : null,
        options,
      ),

    mutateApiTokenListTokens: (
      data?: ApiToken[] | Promise<ApiToken[]>,
      options?: MutatorOptions,
    ) => mutate<ApiToken[]>(`/api/tokens`, data, options),

    /**
     * No description
     *
     * @tags ApiToken
     * @name ApiTokenRestoreToken
     * @summary Restores an API token.
     * @request POST:/api/tokens/{id}/restore
     */
    apiTokenRestoreToken: (id: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse | ProblemDetails>({
        path: `/api/tokens/${id}/restore`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags ApiToken
     * @name ApiTokenRevokeToken
     * @summary Revokes an API token.
     * @request DELETE:/api/tokens/{id}
     */
    apiTokenRevokeToken: (
      id: string,
      query?: {
        /**
         * If true, the token will be deleted instead of just revoked.
         * @default false
         */
        delete?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse | ProblemDetails>({
        path: `/api/tokens/${id}`,
        method: "DELETE",
        query: query,
        ...params,
      }),
  };
  assets = {
    /**
     * @description Delete a file by hash
     *
     * @tags Assets
     * @name AssetsDelete
     * @summary File deletion interface
     * @request DELETE:/api/assets/{hash}
     */
    assetsDelete: (hash: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse | ProblemDetails>({
        path: `/api/assets/${hash}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Retrieve a file by hash, filename is not matched
     *
     * @tags Assets
     * @name AssetsGetFile
     * @summary File retrieval interface
     * @request GET:/assets/{hash}/{filename}
     */
    assetsGetFile: (
      hash: string,
      filename: string,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/assets/${hash}/${filename}`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Upload one or more files
     *
     * @tags Assets
     * @name AssetsUpload
     * @summary File upload interface
     * @request POST:/api/assets
     */
    assetsUpload: (
      data: {
        files?: File[] | null;
      },
      query?: {
        /** Unified filename */
        filename?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<LocalFile[], RequestResponse>({
        path: `/api/assets`,
        method: "POST",
        query: query,
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description 分页返回已上传文件，供管理端插入内链图片
     *
     * @tags Assets
     * @name AssetsList
     * @summary 文件列表接口
     * @request GET:/api/assets/list
     */
    assetsList: (
      query?: {
        /** 每页数量 */
        count?: number;
        /** 跳过数量 */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<FileListModel, RequestResponse>({
        path: `/api/assets/list`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };

  edit = {
    /**
     * @description Adding a game challenge flag requires administrator privileges
     *
     * @tags Edit
     * @name EditAddFlags
     * @summary Add Game Challenge Flag
     * @request POST:/api/edit/games/{id}/challenges/{cId}/flags
     */
    editAddFlags: (
      id: number,
      cId: number,
      data: FlagCreateModel[],
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}/flags`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Adding a game requires administrator privileges
     *
     * @tags Edit
     * @name EditAddGame
     * @summary Add Game
     * @request POST:/api/edit/games
     */
    editAddGame: (data: GameInfoModel, params: RequestParams = {}) =>
      this.request<GameInfoModel, RequestResponse>({
        path: `/api/edit/games`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Adding a game challenge requires administrator privileges
     *
     * @tags Edit
     * @name EditAddGameChallenge
     * @summary Add Game Challenge
     * @request POST:/api/edit/games/{id}/challenges
     */
    editAddGameChallenge: (
      id: number,
      data: ChallengeInfoModel,
      params: RequestParams = {},
    ) =>
      this.request<ChallengeEditDetailModel, RequestResponse>({
        path: `/api/edit/games/${id}/challenges`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Adding a game notice requires administrator privileges
     *
     * @tags Edit
     * @name EditAddGameNotice
     * @summary Add Game Notice
     * @request POST:/api/edit/games/{id}/notices
     */
    editAddGameNotice: (
      id: number,
      data: GameNoticeModel,
      params: RequestParams = {},
    ) =>
      this.request<GameNotice, RequestResponse>({
        path: `/api/edit/games/${id}/notices`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Adding a post requires administrator privileges
     *
     * @tags Edit
     * @name EditAddPost
     * @summary Add Post
     * @request POST:/api/edit/posts
     */
    editAddPost: (data: PostEditModel, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/edit/posts`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Add a new division for a game; requires administrator privileges
     *
     * @tags Edit
     * @name EditCreateDivision
     * @summary Create Division
     * @request POST:/api/edit/games/{id}/divisions
     */
    editCreateDivision: (
      id: number,
      data: DivisionCreateModel,
      params: RequestParams = {},
    ) =>
      this.request<Division, RequestResponse>({
        path: `/api/edit/games/${id}/divisions`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Testing a game challenge container requires administrator privileges
     *
     * @tags Edit
     * @name EditCreateTestContainer
     * @summary Test Game Challenge Container
     * @request POST:/api/edit/games/{id}/challenges/{cId}/container
     */
    editCreateTestContainer: (
      id: number,
      cId: number,
      params: RequestParams = {},
    ) =>
      this.request<ContainerInfoModel, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}/container`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a division for a game; requires administrator privileges
     *
     * @tags Edit
     * @name EditDeleteDivision
     * @summary Delete Division
     * @request DELETE:/api/edit/games/{id}/divisions/{divisionId}
     */
    editDeleteDivision: (
      id: number,
      divisionId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/divisions/${divisionId}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Deleting a game requires administrator privileges
     *
     * @tags Edit
     * @name EditDeleteGame
     * @summary Delete Game
     * @request DELETE:/api/edit/games/{id}
     */
    editDeleteGame: (id: number, params: RequestParams = {}) =>
      this.request<GameInfoModel, RequestResponse>({
        path: `/api/edit/games/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Deleting a game notice requires administrator privileges
     *
     * @tags Edit
     * @name EditDeleteGameNotice
     * @summary Delete Game Notice
     * @request DELETE:/api/edit/games/{id}/notices/{noticeId}
     */
    editDeleteGameNotice: (
      id: number,
      noticeId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/notices/${noticeId}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Deleting all WriteUps for a game requires administrator privileges
     *
     * @tags Edit
     * @name EditDeleteGameWriteUps
     * @summary Delete All WriteUps
     * @request DELETE:/api/edit/games/{id}/writeups
     */
    editDeleteGameWriteUps: (id: number, params: RequestParams = {}) =>
      this.request<GameInfoModel, RequestResponse>({
        path: `/api/edit/games/${id}/writeups`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Deleting a post requires administrator privileges
     *
     * @tags Edit
     * @name EditDeletePost
     * @summary Delete Post
     * @request DELETE:/api/edit/posts/{id}
     */
    editDeletePost: (id: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/posts/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Destroying a test game challenge container requires administrator privileges
     *
     * @tags Edit
     * @name EditDestroyTestContainer
     * @summary Destroy Test Game Challenge Container
     * @request DELETE:/api/edit/games/{id}/challenges/{cId}/container
     */
    editDestroyTestContainer: (
      id: number,
      cId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}/container`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Export game with all challenges, divisions, and attachments as a ZIP file; requires Admin permission
     *
     * @tags Edit
     * @name EditExportGame
     * @summary Export game package
     * @request POST:/api/edit/games/{id}/export
     */
    editExportGame: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/export`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Edit
     * @name EditFlushScoreboardCache
     * @summary Flush Scoreboard Cache
     * @request POST:/api/edit/games/{id}/scoreboard/flush
     */
    editFlushScoreboardCache: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/scoreboard/flush`,
        method: "POST",
        ...params,
      }),

    /**
     * @description Retrieve all divisions for a game; requires administrator privileges
     *
     * @tags Edit
     * @name EditGetDivisions
     * @summary Get Divisions
     * @request GET:/api/edit/games/{id}/divisions
     */
    editGetDivisions: (id: number, params: RequestParams = {}) =>
      this.request<Division[], RequestResponse>({
        path: `/api/edit/games/${id}/divisions`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useEditGetDivisions: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<Division[], RequestResponse>(
        doFetch ? `/api/edit/games/${id}/divisions` : null,
        options,
      ),

    mutateEditGetDivisions: (
      id: number,
      data?: Division[] | Promise<Division[]>,
      options?: MutatorOptions,
    ) => mutate<Division[]>(`/api/edit/games/${id}/divisions`, data, options),

    /**
     * @description Retrieving a game requires administrator privileges
     *
     * @tags Edit
     * @name EditGetGame
     * @summary Get Game
     * @request GET:/api/edit/games/{id}
     */
    editGetGame: (id: number, params: RequestParams = {}) =>
      this.request<GameInfoModel, RequestResponse>({
        path: `/api/edit/games/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useEditGetGame: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameInfoModel, RequestResponse>(
        doFetch ? `/api/edit/games/${id}` : null,
        options,
      ),

    mutateEditGetGame: (
      id: number,
      data?: GameInfoModel | Promise<GameInfoModel>,
      options?: MutatorOptions,
    ) => mutate<GameInfoModel>(`/api/edit/games/${id}`, data, options),

    /**
     * @description Retrieving a game challenge requires administrator privileges
     *
     * @tags Edit
     * @name EditGetGameChallenge
     * @summary Get Game Challenge
     * @request GET:/api/edit/games/{id}/challenges/{cId}
     */
    editGetGameChallenge: (
      id: number,
      cId: number,
      params: RequestParams = {},
    ) =>
      this.request<ChallengeEditDetailModel, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useEditGetGameChallenge: (
      id: number,
      cId: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ChallengeEditDetailModel, RequestResponse>(
        doFetch ? `/api/edit/games/${id}/challenges/${cId}` : null,
        options,
      ),

    mutateEditGetGameChallenge: (
      id: number,
      cId: number,
      data?: ChallengeEditDetailModel | Promise<ChallengeEditDetailModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ChallengeEditDetailModel>(
        `/api/edit/games/${id}/challenges/${cId}`,
        data,
        options,
      ),

    /**
     * @description Retrieving all game challenges requires administrator privileges
     *
     * @tags Edit
     * @name EditGetGameChallenges
     * @summary Get All Game Challenges
     * @request GET:/api/edit/games/{id}/challenges
     */
    editGetGameChallenges: (id: number, params: RequestParams = {}) =>
      this.request<ChallengeInfoModel[], RequestResponse>({
        path: `/api/edit/games/${id}/challenges`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useEditGetGameChallenges: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ChallengeInfoModel[], RequestResponse>(
        doFetch ? `/api/edit/games/${id}/challenges` : null,
        options,
      ),

    mutateEditGetGameChallenges: (
      id: number,
      data?: ChallengeInfoModel[] | Promise<ChallengeInfoModel[]>,
      options?: MutatorOptions,
    ) =>
      mutate<ChallengeInfoModel[]>(
        `/api/edit/games/${id}/challenges`,
        data,
        options,
      ),

    /**
     * @description Retrieving game notices requires administrator privileges
     *
     * @tags Edit
     * @name EditGetGameNotices
     * @summary Get Game Notices
     * @request GET:/api/edit/games/{id}/notices
     */
    editGetGameNotices: (id: number, params: RequestParams = {}) =>
      this.request<GameNotice[], RequestResponse>({
        path: `/api/edit/games/${id}/notices`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useEditGetGameNotices: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameNotice[], RequestResponse>(
        doFetch ? `/api/edit/games/${id}/notices` : null,
        options,
      ),

    mutateEditGetGameNotices: (
      id: number,
      data?: GameNotice[] | Promise<GameNotice[]>,
      options?: MutatorOptions,
    ) => mutate<GameNotice[]>(`/api/edit/games/${id}/notices`, data, options),

    /**
     * @description Retrieving the game list requires administrator privileges
     *
     * @tags Edit
     * @name EditGetGames
     * @summary Get Game List
     * @request GET:/api/edit/games
     */
    editGetGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         */
        count?: number;
        /** @format int32 */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfGameInfoModel, RequestResponse>({
        path: `/api/edit/games`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useEditGetGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         */
        count?: number;
        /** @format int32 */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ArrayResponseOfGameInfoModel, RequestResponse>(
        doFetch ? [`/api/edit/games`, query] : null,
        options,
      ),

    mutateEditGetGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         */
        count?: number;
        /** @format int32 */
        skip?: number;
      },
      data?:
        | ArrayResponseOfGameInfoModel
        | Promise<ArrayResponseOfGameInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfGameInfoModel>(
        [`/api/edit/games`, query],
        data,
        options,
      ),

    /**
     * @description Import game from a ZIP package; requires Admin permission
     *
     * @tags Edit
     * @name EditImportGame
     * @summary Import game package
     * @request POST:/api/edit/games/import
     */
    editImportGame: (
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<number, RequestResponse>({
        path: `/api/edit/games/import`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Deleting a game challenge flag requires administrator privileges
     *
     * @tags Edit
     * @name EditRemoveFlag
     * @summary Delete Game Challenge Flag
     * @request DELETE:/api/edit/games/{id}/challenges/{cId}/flags/{fId}
     */
    editRemoveFlag: (
      id: number,
      cId: number,
      fId: number,
      params: RequestParams = {},
    ) =>
      this.request<TaskStatus, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}/flags/${fId}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Deleting a game challenge requires administrator privileges
     *
     * @tags Edit
     * @name EditRemoveGameChallenge
     * @summary Delete Game Challenge
     * @request DELETE:/api/edit/games/{id}/challenges/{cId}
     */
    editRemoveGameChallenge: (
      id: number,
      cId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Updating a game challenge attachment requires administrator privileges; only for non-dynamic attachment challenges
     *
     * @tags Edit
     * @name EditUpdateAttachment
     * @summary Update Game Challenge Attachment
     * @request POST:/api/edit/games/{id}/challenges/{cId}/attachment
     */
    editUpdateAttachment: (
      id: number,
      cId: number,
      data: AttachmentCreateModel,
      params: RequestParams = {},
    ) =>
      this.request<number, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}/attachment`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a division for a game; requires administrator privileges
     *
     * @tags Edit
     * @name EditUpdateDivision
     * @summary Update Division
     * @request PUT:/api/edit/games/{id}/divisions/{divisionId}
     */
    editUpdateDivision: (
      id: number,
      divisionId: number,
      data: DivisionEditModel,
      params: RequestParams = {},
    ) =>
      this.request<Division, RequestResponse>({
        path: `/api/edit/games/${id}/divisions/${divisionId}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updating a game requires administrator privileges
     *
     * @tags Edit
     * @name EditUpdateGame
     * @summary Update Game
     * @request PUT:/api/edit/games/{id}
     */
    editUpdateGame: (
      id: number,
      data: GameInfoModel,
      params: RequestParams = {},
    ) =>
      this.request<GameInfoModel, RequestResponse>({
        path: `/api/edit/games/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updating a game challenge, requires administrator privileges. Flags are not affected; use Flag-related APIs to modify
     *
     * @tags Edit
     * @name EditUpdateGameChallenge
     * @summary Update Game Challenge Information
     * @request PUT:/api/edit/games/{id}/challenges/{cId}
     */
    editUpdateGameChallenge: (
      id: number,
      cId: number,
      data: ChallengeUpdateModel,
      params: RequestParams = {},
    ) =>
      this.request<ChallengeEditDetailModel, RequestResponse>({
        path: `/api/edit/games/${id}/challenges/${cId}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updating a game notice requires administrator privileges
     *
     * @tags Edit
     * @name EditUpdateGameNotice
     * @summary Update Game Notice
     * @request PUT:/api/edit/games/{id}/notices/{noticeId}
     */
    editUpdateGameNotice: (
      id: number,
      noticeId: number,
      data: GameNoticeModel,
      params: RequestParams = {},
    ) =>
      this.request<GameNotice, RequestResponse>({
        path: `/api/edit/games/${id}/notices/${noticeId}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Use this endpoint to update the game poster; administrator privileges required
     *
     * @tags Edit
     * @name EditUpdateGamePoster
     * @summary Update Game Poster
     * @request PUT:/api/edit/games/{id}/poster
     */
    editUpdateGamePoster: (
      id: number,
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<string, RequestResponse>({
        path: `/api/edit/games/${id}/poster`,
        method: "PUT",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Updating a post requires administrator privileges
     *
     * @tags Edit
     * @name EditUpdatePost
     * @summary Update Post
     * @request PUT:/api/edit/posts/{id}
     */
    editUpdatePost: (
      id: string,
      data: PostEditModel,
      params: RequestParams = {},
    ) =>
      this.request<PostDetailModel, RequestResponse>({
        path: `/api/edit/posts/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  scoreboardMembers = {
    /**
     * @description 排行榜队员真实姓名（仅出题 / 学籍管理权限可见）
     * @name ScoreboardMembers
     * @request GET:/api/game/{id}/Scoreboard/Members
     */
    scoreboardMembers: (id: number, params: RequestParams = {}) =>
      this.request<ScoreboardMemberListModel, RequestResponse>({
        path: `/api/game/${id}/Scoreboard/Members`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useScoreboardMembers: (id: number, options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ScoreboardMemberListModel, RequestResponse>(
        doFetch && id > 0 ? `/api/game/${id}/Scoreboard/Members` : null,
        options,
      ),
  }

  storageSettings = {
    /**
     * @description 读取对象存储配置
     * @name StorageSettingsGet
     * @request GET:/api/storagesettings
     */
    storageSettingsGet: (params: RequestParams = {}) =>
      this.request<StorageSettingsModel, RequestResponse>({
        path: `/api/storagesettings`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useStorageSettings: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<StorageSettingsModel, RequestResponse>(doFetch ? `/api/storagesettings` : null, options),

    /**
     * @description 保存对象存储配置
     * @name StorageSettingsUpdate
     * @request PUT:/api/storagesettings
     */
    storageSettingsUpdate: (data: StorageSettingsUpdateModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/storagesettings`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 测试对象存储连通性
     * @name StorageSettingsTest
     * @request POST:/api/storagesettings/Test
     */
    storageSettingsTest: (params: RequestParams = {}) =>
      this.request<{ ok?: boolean; message?: string }, RequestResponse>({
        path: `/api/storagesettings/Test`,
        method: "POST",
        format: "json",
        ...params,
      }),
  }

  trafficMonitor = {
    trafficMonitorSettings: (enabled: boolean, params: RequestParams = {}) =>
      this.request<{ enabled: boolean; epoch: string }, RequestResponse>({
        path: `/api/trafficmonitor/Settings`,
        method: "PUT",
        body: { enabled },
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * @description 当前抓包状态
     * @name TrafficMonitorStatus
     * @request GET:/api/trafficmonitor/Status
     */
    trafficMonitorStatus: (params: RequestParams = {}) =>
      this.request<TrafficMonitorStatusModel, RequestResponse>({
        path: `/api/trafficmonitor/Status`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useTrafficMonitorStatus: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<TrafficMonitorStatusModel, RequestResponse>(
        doFetch ? `/api/trafficmonitor/Status` : null,
        options,
      ),

    /** 已保留 pcap 下载地址 */
    trafficMonitorDownloadUrl: (file: string) =>
      `/api/trafficmonitor/Download?file=${encodeURIComponent(file)}`,
  }

  llmHoneypot = {
    /**
     * @description 某场比赛的 AI/Agent 使用嫌疑列表
     * @name LlmHoneypotList
     * @request GET:/api/llmhoneypot/Games/{gameId}
     */
    llmHoneypotList: (gameId: number, params: RequestParams = {}) =>
      this.request<LlmDetectionListModel, RequestResponse>({
        path: `/api/llmhoneypot/Games/${gameId}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useLlmHoneypotList: (gameId: number, options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<LlmDetectionListModel, RequestResponse>(
        doFetch && gameId > 0 ? `/api/llmhoneypot/Games/${gameId}` : null,
        options,
      ),
  }

  challengeWriteup = {
    /**
     * @description 队伍视角：已解出题目与 WP 提交状态
     * @name ChallengeWriteupList
     * @request GET:/api/challengewriteup/Games/{gameId}
     */
    challengeWriteupList: (gameId: number, params: RequestParams = {}) =>
      this.request<ChallengeWriteupListModel, RequestResponse>({
        path: `/api/challengewriteup/Games/${gameId}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useChallengeWriteupList: (gameId: number, options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ChallengeWriteupListModel, RequestResponse>(
        doFetch && gameId > 0 ? `/api/challengewriteup/Games/${gameId}` : null,
        options,
      ),

    /**
     * @description 按周上传解题思路（PDF），同一周重复提交会覆盖
     * @name ChallengeWriteupUploadWeek
     * @request POST:/api/challengewriteup/Games/{gameId}/Weeks/{week}
     */
    challengeWriteupUploadWeek: (
      gameId: number,
      week: number,
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/challengewriteup/Games/${gameId}/Weeks/${week}`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * @description 上传某道题的解题思路（PDF）
     * @name ChallengeWriteupUpload
     * @request POST:/api/challengewriteup/Games/{gameId}/Challenges/{challengeId}
     */
    challengeWriteupUpload: (
      gameId: number,
      challengeId: number,
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/challengewriteup/Games/${gameId}/Challenges/${challengeId}`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * @description 审核视角：某场比赛的全部 WP 提交
     * @name ChallengeWriteupReview
     * @request GET:/api/challengewriteup/Games/{gameId}/Review
     */
    challengeWriteupReview: (gameId: number, params: RequestParams = {}) =>
      this.request<ChallengeWriteupReviewListModel, RequestResponse>({
        path: `/api/challengewriteup/Games/${gameId}/Review`,
        method: "GET",
        format: "json",
        ...params,
      }),

    useChallengeWriteupReview: (gameId: number, options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<ChallengeWriteupReviewListModel, RequestResponse>(
        doFetch && gameId > 0 ? `/api/challengewriteup/Games/${gameId}/Review` : null,
        options,
      ),

    /**
     * @description 审核加分
     * @name ChallengeWriteupAward
     * @request POST:/api/challengewriteup/{id}/Award
     */
    challengeWriteupAward: (id: number, data: ChallengeWriteupAwardModel, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/challengewriteup/${id}/Award`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /** 下载 WP 文件地址 */
    challengeWriteupFileUrl: (id: number) => `/api/challengewriteup/${id}/File`,
  }

  game = {
    /**
     * @description Retrieves all challenges of the game; requires User permission and active team participation
     *
     * @tags Game
     * @name GameChallengesWithTeamInfo
     * @summary Get team details in a game
     * @request GET:/api/game/{id}/details
     */
    gameChallengesWithTeamInfo: (id: number, params: RequestParams = {}) =>
      this.request<GameDetailModel, RequestResponse>({
        path: `/api/game/${id}/details`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameChallengesWithTeamInfo: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameDetailModel, RequestResponse>(
        doFetch ? `/api/game/${id}/details` : null,
        options,
      ),

    mutateGameChallengesWithTeamInfo: (
      id: number,
      data?: GameDetailModel | Promise<GameDetailModel>,
      options?: MutatorOptions,
    ) => mutate<GameDetailModel>(`/api/game/${id}/details`, data, options),

    /**
     * @description Retrieves game cheat data; requires Monitor permission
     *
     * @tags Game
     * @name GameCheatInfo
     * @summary Get game cheat information
     * @request GET:/api/game/{id}/cheatinfo
     */
    gameCheatInfo: (id: number, params: RequestParams = {}) =>
      this.request<CheatInfoModel[], RequestResponse>({
        path: `/api/game/${id}/cheatinfo`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameCheatInfo: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<CheatInfoModel[], RequestResponse>(
        doFetch ? `/api/game/${id}/cheatinfo` : null,
        options,
      ),

    mutateGameCheatInfo: (
      id: number,
      data?: CheatInfoModel[] | Promise<CheatInfoModel[]>,
      options?: MutatorOptions,
    ) => mutate<CheatInfoModel[]>(`/api/game/${id}/cheatinfo`, data, options),

    /**
     * @description Creates a container; requires User permission
     *
     * @tags Game
     * @name GameCreateContainer
     * @summary Creates a container
     * @request POST:/api/game/{id}/container/{challengeId}
     */
    gameCreateContainer: (
      id: number,
      challengeId: number,
      params: RequestParams = {},
    ) =>
      this.request<ContainerInfoModel, RequestResponse>({
        path: `/api/game/${id}/container/${challengeId}`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a team's traffic packet files for a challenge; requires Monitor permission
     *
     * @tags Game
     * @name GameDeleteAllTeamTraffic
     * @summary Deletes all traffic files
     * @request DELETE:/api/game/captures/{challengeId}/{partId}/all
     */
    gameDeleteAllTeamTraffic: (
      challengeId: number,
      partId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/captures/${challengeId}/${partId}/all`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Deletes a container; requires User permission
     *
     * @tags Game
     * @name GameDeleteContainer
     * @summary Deletes a container
     * @request DELETE:/api/game/{id}/container/{challengeId}
     */
    gameDeleteContainer: (
      id: number,
      challengeId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}/container/${challengeId}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Deletes a traffic packet file; requires Monitor permission
     *
     * @tags Game
     * @name GameDeleteTeamTraffic
     * @summary Deletes a traffic file
     * @request DELETE:/api/game/captures/{challengeId}/{partId}/{filename}
     */
    gameDeleteTeamTraffic: (
      challengeId: number,
      partId: number,
      filename: string,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/captures/${challengeId}/${partId}/${filename}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Retrieves game event data; requires Monitor permission
     *
     * @tags Game
     * @name GameEvents
     * @summary Get game events
     * @request GET:/api/game/{id}/events
     */
    gameEvents: (
      id: number,
      query?: {
        /**
         * Hide container events
         * @default false
         */
        hideContainer?: boolean;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<GameEvent[], RequestResponse>({
        path: `/api/game/${id}/events`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useGameEvents: (
      id: number,
      query?: {
        /**
         * Hide container events
         * @default false
         */
        hideContainer?: boolean;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameEvent[], RequestResponse>(
        doFetch ? [`/api/game/${id}/events`, query] : null,
        options,
      ),

    mutateGameEvents: (
      id: number,
      query?: {
        /**
         * Hide container events
         * @default false
         */
        hideContainer?: boolean;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?: GameEvent[] | Promise<GameEvent[]>,
      options?: MutatorOptions,
    ) => mutate<GameEvent[]>([`/api/game/${id}/events`, query], data, options),

    /**
     * @description Extends container lifetime; requires User permission and can only be extended two hours within ten minutes before expiration
     *
     * @tags Game
     * @name GameExtendContainerLifetime
     * @summary Extends container lifetime
     * @request POST:/api/game/{id}/container/{challengeId}/extend
     */
    gameExtendContainerLifetime: (
      id: number,
      challengeId: number,
      params: RequestParams = {},
    ) =>
      this.request<ContainerInfoModel, RequestResponse>({
        path: `/api/game/${id}/container/${challengeId}/extend`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves detailed information about the game
     *
     * @tags Game
     * @name GameGame
     * @summary Get detailed game information
     * @request GET:/api/game/{id}
     */
    gameGame: (id: number, params: RequestParams = {}) =>
      this.request<DetailedGameInfoModel, RequestResponse>({
        path: `/api/game/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGame: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<DetailedGameInfoModel, RequestResponse>(
        doFetch ? `/api/game/${id}` : null,
        options,
      ),

    mutateGameGame: (
      id: number,
      data?: DetailedGameInfoModel | Promise<DetailedGameInfoModel>,
      options?: MutatorOptions,
    ) => mutate<DetailedGameInfoModel>(`/api/game/${id}`, data, options),

    /**
     * @description Retrieves game information in specified range
     *
     * @tags Game
     * @name GameGames
     * @summary Get games
     * @request GET:/api/game
     */
    gameGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 50
         * @default 10
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<ArrayResponseOfBasicGameInfoModel, RequestResponse>({
        path: `/api/game`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useGameGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 50
         * @default 10
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ArrayResponseOfBasicGameInfoModel, RequestResponse>(
        doFetch ? [`/api/game`, query] : null,
        options,
      ),

    mutateGameGames: (
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 50
         * @default 10
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?:
        | ArrayResponseOfBasicGameInfoModel
        | Promise<ArrayResponseOfBasicGameInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ArrayResponseOfBasicGameInfoModel>(
        [`/api/game`, query],
        data,
        options,
      ),

    /**
     * @description Downloads all traffic packet files for a team and challenge; requires Monitor permission
     *
     * @tags Game
     * @name GameGetAllTeamTraffic
     * @summary Download all traffic files
     * @request GET:/api/game/captures/{challengeId}/{partId}/all
     */
    gameGetAllTeamTraffic: (
      challengeId: number,
      partId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/captures/${challengeId}/${partId}/all`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Retrieves challenge information; requires User permission and active team participation
     *
     * @tags Game
     * @name GameGetChallenge
     * @summary Get challenge information
     * @request GET:/api/game/{id}/challenges/{challengeId}
     */
    gameGetChallenge: (
      id: number,
      challengeId: number,
      params: RequestParams = {},
    ) =>
      this.request<ChallengeDetailModel, RequestResponse>({
        path: `/api/game/${id}/challenges/${challengeId}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetChallenge: (
      id: number,
      challengeId: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ChallengeDetailModel, RequestResponse>(
        doFetch ? `/api/game/${id}/challenges/${challengeId}` : null,
        options,
      ),

    mutateGameGetChallenge: (
      id: number,
      challengeId: number,
      data?: ChallengeDetailModel | Promise<ChallengeDetailModel>,
      options?: MutatorOptions,
    ) =>
      mutate<ChallengeDetailModel>(
        `/api/game/${id}/challenges/${challengeId}`,
        data,
        options,
      ),

    /**
     * @description Retrieves challenges with traffic capturing enabled; requires Monitor permission
     *
     * @tags Game
     * @name GameGetChallengesWithTrafficCapturing
     * @summary Get challenges with traffic capturing enabled
     * @request GET:/api/game/games/{id}/captures
     */
    gameGetChallengesWithTrafficCapturing: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<ChallengeTrafficModel[], RequestResponse>({
        path: `/api/game/games/${id}/captures`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetChallengesWithTrafficCapturing: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ChallengeTrafficModel[], RequestResponse>(
        doFetch ? `/api/game/games/${id}/captures` : null,
        options,
      ),

    mutateGameGetChallengesWithTrafficCapturing: (
      id: number,
      data?: ChallengeTrafficModel[] | Promise<ChallengeTrafficModel[]>,
      options?: MutatorOptions,
    ) =>
      mutate<ChallengeTrafficModel[]>(
        `/api/game/games/${id}/captures`,
        data,
        options,
      ),

    /**
     * @description Retrieves the list of captured teams for a game challenge; requires Monitor permission
     *
     * @tags Game
     * @name GameGetChallengeTraffic
     * @summary Get team captures in a challenge
     * @request GET:/api/game/captures/{challengeId}
     */
    gameGetChallengeTraffic: (
      challengeId: number,
      params: RequestParams = {},
    ) =>
      this.request<TeamTrafficModel[], RequestResponse>({
        path: `/api/game/captures/${challengeId}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetChallengeTraffic: (
      challengeId: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<TeamTrafficModel[], RequestResponse>(
        doFetch ? `/api/game/captures/${challengeId}` : null,
        options,
      ),

    mutateGameGetChallengeTraffic: (
      challengeId: number,
      data?: TeamTrafficModel[] | Promise<TeamTrafficModel[]>,
      options?: MutatorOptions,
    ) =>
      mutate<TeamTrafficModel[]>(
        `/api/game/captures/${challengeId}`,
        data,
        options,
      ),

    /**
     * No description
     *
     * @tags Game
     * @name GameGetGameJoinCheckInfo
     * @summary Get check info for joining a game
     * @request GET:/api/game/{id}/check
     */
    gameGetGameJoinCheckInfo: (id: number, params: RequestParams = {}) =>
      this.request<GameJoinCheckInfoModel, RequestResponse>({
        path: `/api/game/${id}/check`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetGameJoinCheckInfo: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameJoinCheckInfoModel, RequestResponse>(
        doFetch ? `/api/game/${id}/check` : null,
        options,
      ),

    mutateGameGetGameJoinCheckInfo: (
      id: number,
      data?: GameJoinCheckInfoModel | Promise<GameJoinCheckInfoModel>,
      options?: MutatorOptions,
    ) => mutate<GameJoinCheckInfoModel>(`/api/game/${id}/check`, data, options),

    /**
     * @description Retrieves a traffic packet file; requires Monitor permission
     *
     * @tags Game
     * @name GameGetTeamTraffic
     * @summary Get a traffic file
     * @request GET:/api/game/captures/{challengeId}/{partId}/{filename}
     */
    gameGetTeamTraffic: (
      challengeId: number,
      partId: number,
      filename: string,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/captures/${challengeId}/${partId}/${filename}`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Retrieves traffic packet files for a team and challenge; requires Monitor permission
     *
     * @tags Game
     * @name GameGetTeamTrafficAll
     * @summary Get traffic files
     * @request GET:/api/game/captures/{challengeId}/{partId}
     */
    gameGetTeamTrafficAll: (
      challengeId: number,
      partId: number,
      params: RequestParams = {},
    ) =>
      this.request<FileRecord[], RequestResponse>({
        path: `/api/game/captures/${challengeId}/${partId}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetTeamTrafficAll: (
      challengeId: number,
      partId: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<FileRecord[], RequestResponse>(
        doFetch ? `/api/game/captures/${challengeId}/${partId}` : null,
        options,
      ),

    mutateGameGetTeamTrafficAll: (
      challengeId: number,
      partId: number,
      data?: FileRecord[] | Promise<FileRecord[]>,
      options?: MutatorOptions,
    ) =>
      mutate<FileRecord[]>(
        `/api/game/captures/${challengeId}/${partId}`,
        data,
        options,
      ),

    /**
     * @description Retrieves post-game writeup submission information; requires User permission
     *
     * @tags Game
     * @name GameGetWriteup
     * @summary Get writeup information
     * @request GET:/api/game/{id}/writeup
     */
    gameGetWriteup: (id: number, params: RequestParams = {}) =>
      this.request<BasicWriteupInfoModel, RequestResponse>({
        path: `/api/game/${id}/writeup`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameGetWriteup: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<BasicWriteupInfoModel, RequestResponse>(
        doFetch ? `/api/game/${id}/writeup` : null,
        options,
      ),

    mutateGameGetWriteup: (
      id: number,
      data?: BasicWriteupInfoModel | Promise<BasicWriteupInfoModel>,
      options?: MutatorOptions,
    ) =>
      mutate<BasicWriteupInfoModel>(`/api/game/${id}/writeup`, data, options),

    /**
     * @description Join a game; requires User permission
     *
     * @tags Game
     * @name GameJoinGame
     * @summary Join a game
     * @request POST:/api/game/{id}
     */
    gameJoinGame: (
      id: number,
      data: GameJoinModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Leave a game; requires User permission
     *
     * @tags Game
     * @name GameLeaveGame
     * @summary Leave a game
     * @request DELETE:/api/game/{id}
     */
    gameLeaveGame: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Retrieves game notice data
     *
     * @tags Game
     * @name GameNotices
     * @summary Get game notices
     * @request GET:/api/game/{id}/notices
     */
    gameNotices: (
      id: number,
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @min 0
         * @max 300
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<GameNotice[], RequestResponse>({
        path: `/api/game/${id}/notices`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useGameNotices: (
      id: number,
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @min 0
         * @max 300
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<GameNotice[], RequestResponse>(
        doFetch ? [`/api/game/${id}/notices`, query] : null,
        options,
      ),

    mutateGameNotices: (
      id: number,
      query?: {
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @min 0
         * @max 300
         * @default 0
         */
        skip?: number;
      },
      data?: GameNotice[] | Promise<GameNotice[]>,
      options?: MutatorOptions,
    ) =>
      mutate<GameNotice[]>([`/api/game/${id}/notices`, query], data, options),

    /**
     * @description Retrieves all participation information of the game; requires Admin permission
     *
     * @tags Game
     * @name GameParticipations
     * @summary Get all game participations
     * @request GET:/api/game/{id}/participations
     */
    gameParticipations: (id: number, params: RequestParams = {}) =>
      this.request<ParticipationInfoModel[], RequestResponse>({
        path: `/api/game/${id}/participations`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameParticipations: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ParticipationInfoModel[], RequestResponse>(
        doFetch ? `/api/game/${id}/participations` : null,
        options,
      ),

    mutateGameParticipations: (
      id: number,
      data?: ParticipationInfoModel[] | Promise<ParticipationInfoModel[]>,
      options?: MutatorOptions,
    ) =>
      mutate<ParticipationInfoModel[]>(
        `/api/game/${id}/participations`,
        data,
        options,
      ),

    /**
     * @description Retrieves recent game in three weeks
     *
     * @tags Game
     * @name GameRecentGames
     * @summary Get the recent games
     * @request GET:/api/game/recent
     */
    gameRecentGames: (
      query?: {
        /**
         * Limit of the number of games
         * @format int32
         * @min 0
         * @max 50
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<BasicGameInfoModel[], RequestResponse>({
        path: `/api/game/recent`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useGameRecentGames: (
      query?: {
        /**
         * Limit of the number of games
         * @format int32
         * @min 0
         * @max 50
         */
        limit?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<BasicGameInfoModel[], RequestResponse>(
        doFetch ? [`/api/game/recent`, query] : null,
        options,
      ),

    mutateGameRecentGames: (
      query?: {
        /**
         * Limit of the number of games
         * @format int32
         * @min 0
         * @max 50
         */
        limit?: number;
      },
      data?: BasicGameInfoModel[] | Promise<BasicGameInfoModel[]>,
      options?: MutatorOptions,
    ) =>
      mutate<BasicGameInfoModel[]>([`/api/game/recent`, query], data, options),

    /**
     * @description Retrieves the scoreboard data
     *
     * @tags Game
     * @name GameScoreboard
     * @summary Get the scoreboard
     * @request GET:/api/game/{id}/scoreboard
     */
    gameScoreboard: (id: number, params: RequestParams = {}) =>
      this.request<ScoreboardModel, RequestResponse>({
        path: `/api/game/${id}/scoreboard`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameScoreboard: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ScoreboardModel, RequestResponse>(
        doFetch ? `/api/game/${id}/scoreboard` : null,
        options,
      ),

    mutateGameScoreboard: (
      id: number,
      data?: ScoreboardModel | Promise<ScoreboardModel>,
      options?: MutatorOptions,
    ) => mutate<ScoreboardModel>(`/api/game/${id}/scoreboard`, data, options),

    /**
     * @description Downloads the game scoreboard; requires Monitor permission
     *
     * @tags Game
     * @name GameScoreboardSheet
     * @summary Downloads the scoreboard
     * @request GET:/api/game/{id}/scoreboardsheet
     */
    gameScoreboardSheet: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}/scoreboardsheet`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Queries flag status; requires User permission
     *
     * @tags Game
     * @name GameStatus
     * @summary Queries flag status
     * @request GET:/api/game/{id}/challenges/{challengeId}/status/{submitId}
     */
    gameStatus: (
      id: number,
      challengeId: number,
      submitId: number,
      params: RequestParams = {},
    ) =>
      this.request<AnswerResult, RequestResponse>({
        path: `/api/game/${id}/challenges/${challengeId}/status/${submitId}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useGameStatus: (
      id: number,
      challengeId: number,
      submitId: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<AnswerResult, RequestResponse>(
        doFetch
          ? `/api/game/${id}/challenges/${challengeId}/status/${submitId}`
          : null,
        options,
      ),

    mutateGameStatus: (
      id: number,
      challengeId: number,
      submitId: number,
      data?: AnswerResult | Promise<AnswerResult>,
      options?: MutatorOptions,
    ) =>
      mutate<AnswerResult>(
        `/api/game/${id}/challenges/${challengeId}/status/${submitId}`,
        data,
        options,
      ),

    /**
     * @description Retrieves game submission data; requires Monitor permission
     *
     * @tags Game
     * @name GameSubmissions
     * @summary Get game submissions
     * @request GET:/api/game/{id}/submissions
     */
    gameSubmissions: (
      id: number,
      query?: {
        /** Submission type */
        type?: AnswerResult | null;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<Submission[], RequestResponse>({
        path: `/api/game/${id}/submissions`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
    useGameSubmissions: (
      id: number,
      query?: {
        /** Submission type */
        type?: AnswerResult | null;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<Submission[], RequestResponse>(
        doFetch ? [`/api/game/${id}/submissions`, query] : null,
        options,
      ),

    mutateGameSubmissions: (
      id: number,
      query?: {
        /** Submission type */
        type?: AnswerResult | null;
        /**
         * @format int32
         * @min 0
         * @max 100
         * @default 100
         */
        count?: number;
        /**
         * @format int32
         * @default 0
         */
        skip?: number;
      },
      data?: Submission[] | Promise<Submission[]>,
      options?: MutatorOptions,
    ) =>
      mutate<Submission[]>(
        [`/api/game/${id}/submissions`, query],
        data,
        options,
      ),

    /**
     * @description Downloads all submissions of the game; requires Monitor permission
     *
     * @tags Game
     * @name GameSubmissionSheet
     * @summary Downloads all submissions
     * @request GET:/api/game/{id}/submissionsheet
     */
    gameSubmissionSheet: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}/submissionsheet`,
        method: "GET",
        ...params,
      }),

    /**
     * @description Submits a flag; requires User permission and active team participation
     *
     * @tags Game
     * @name GameSubmit
     * @summary Submits a flag
     * @request POST:/api/game/{id}/challenges/{challengeId}
     */
    gameSubmit: (
      id: number,
      challengeId: number,
      data: FlagSubmitModel,
      params: RequestParams = {},
    ) =>
      this.request<number, RequestResponse>({
        path: `/api/game/${id}/challenges/${challengeId}`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Submits a post-game writeup; requires User permission
     *
     * @tags Game
     * @name GameSubmitWriteup
     * @summary Submits a writeup
     * @request POST:/api/game/{id}/writeup
     */
    gameSubmitWriteup: (
      id: number,
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/game/${id}/writeup`,
        method: "POST",
        body: data,
        type: ContentType.FormData,
        ...params,
      }),
  };
  info = {
    /**
     * @description Get Captcha configuration
     *
     * @tags Info
     * @name InfoGetClientCaptchaInfo
     * @summary Get Captcha configuration
     * @request GET:/api/captcha
     */
    infoGetClientCaptchaInfo: (params: RequestParams = {}) =>
      this.request<ClientCaptchaInfoModel, any>({
        path: `/api/captcha`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoGetClientCaptchaInfo: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<ClientCaptchaInfoModel, any>(
        doFetch ? `/api/captcha` : null,
        options,
      ),

    mutateInfoGetClientCaptchaInfo: (
      data?: ClientCaptchaInfoModel | Promise<ClientCaptchaInfoModel>,
      options?: MutatorOptions,
    ) => mutate<ClientCaptchaInfoModel>(`/api/captcha`, data, options),

    /**
     * @description Get client configuration
     *
     * @tags Info
     * @name InfoGetClientConfig
     * @summary Get client configuration
     * @request GET:/api/config
     */
    infoGetClientConfig: (params: RequestParams = {}) =>
      this.request<ClientConfig, any>({
        path: `/api/config`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoGetClientConfig: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) => useSWR<ClientConfig, any>(doFetch ? `/api/config` : null, options),

    mutateInfoGetClientConfig: (
      data?: ClientConfig | Promise<ClientConfig>,
      options?: MutatorOptions,
    ) => mutate<ClientConfig>(`/api/config`, data, options),

    /**
     * @description Get the latest posts
     *
     * @tags Info
     * @name InfoGetLatestPosts
     * @summary Get the latest posts
     * @request GET:/api/posts/latest
     */
    infoGetLatestPosts: (params: RequestParams = {}) =>
      this.request<PostInfoModel[], any>({
        path: `/api/posts/latest`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoGetLatestPosts: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<PostInfoModel[], any>(
        doFetch ? `/api/posts/latest` : null,
        options,
      ),

    mutateInfoGetLatestPosts: (
      data?: PostInfoModel[] | Promise<PostInfoModel[]>,
      options?: MutatorOptions,
    ) => mutate<PostInfoModel[]>(`/api/posts/latest`, data, options),

    /**
     * @description Get post details
     *
     * @tags Info
     * @name InfoGetPost
     * @summary Get post details
     * @request GET:/api/posts/{id}
     */
    infoGetPost: (id: string, params: RequestParams = {}) =>
      this.request<PostDetailModel, RequestResponse>({
        path: `/api/posts/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoGetPost: (
      id: string,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<PostDetailModel, RequestResponse>(
        doFetch ? `/api/posts/${id}` : null,
        options,
      ),

    mutateInfoGetPost: (
      id: string,
      data?: PostDetailModel | Promise<PostDetailModel>,
      options?: MutatorOptions,
    ) => mutate<PostDetailModel>(`/api/posts/${id}`, data, options),

    /**
     * @description Get all posts
     *
     * @tags Info
     * @name InfoGetPosts
     * @summary Get all posts
     * @request GET:/api/posts
     */
    infoGetPosts: (params: RequestParams = {}) =>
      this.request<PostInfoModel[], any>({
        path: `/api/posts`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoGetPosts: (options?: SWRConfiguration, doFetch: boolean = true) =>
      useSWR<PostInfoModel[], any>(doFetch ? `/api/posts` : null, options),

    mutateInfoGetPosts: (
      data?: PostInfoModel[] | Promise<PostInfoModel[]>,
      options?: MutatorOptions,
    ) => mutate<PostInfoModel[]>(`/api/posts`, data, options),

    /**
     * @description Create Pow Captcha, valid for 5 minutes
     *
     * @tags Info
     * @name InfoPowChallenge
     * @summary Create Pow Captcha
     * @request GET:/api/captcha/powchallenge
     */
    infoPowChallenge: (params: RequestParams = {}) =>
      this.request<HashPowChallenge, RequestResponse>({
        path: `/api/captcha/powchallenge`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useInfoPowChallenge: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<HashPowChallenge, RequestResponse>(
        doFetch ? `/api/captcha/powchallenge` : null,
        options,
      ),

    mutateInfoPowChallenge: (
      data?: HashPowChallenge | Promise<HashPowChallenge>,
      options?: MutatorOptions,
    ) => mutate<HashPowChallenge>(`/api/captcha/powchallenge`, data, options),
  };
  proxy = {
    /**
     * No description
     *
     * @tags Proxy
     * @name ProxyProxyForInstance
     * @summary Proxy TCP over websocket
     * @request GET:/api/proxy/{id}
     */
    proxyProxyForInstance: (id: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/proxy/${id}`,
        method: "GET",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Proxy
     * @name ProxyProxyForNoInstance
     * @summary Proxy TCP over websocket for admins
     * @request GET:/api/proxy/noinst/{id}
     */
    proxyProxyForNoInstance: (id: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/proxy/noinst/${id}`,
        method: "GET",
        ...params,
      }),
  };
  team = {
    /**
     * @description Interface to accept invitation, requires User permission and not being in team
     *
     * @tags Team
     * @name TeamAccept
     * @summary Accept invitation
     * @request POST:/api/team/accept
     */
    teamAccept: (data: string, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/team/accept`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Use this API to update team avatar, requires User permission and team membership
     *
     * @tags Team
     * @name TeamAvatar
     * @summary Update team avatar
     * @request PUT:/api/team/{id}/avatar
     */
    teamAvatar: (
      id: number,
      data: {
        /** @format binary */
        file?: File | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<string, RequestResponse>({
        path: `/api/team/${id}/avatar`,
        method: "PUT",
        body: data,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description User API for creating teams, each user can only create one team
     *
     * @tags Team
     * @name TeamCreateTeam
     * @summary Create team
     * @request POST:/api/team
     */
    teamCreateTeam: (data: TeamUpdateModel, params: RequestParams = {}) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description User API for deleting team, requires User permission and team captain status
     *
     * @tags Team
     * @name TeamDeleteTeam
     * @summary Delete team
     * @request DELETE:/api/team/{id}
     */
    teamDeleteTeam: (id: number, params: RequestParams = {}) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Get basic information of a team by ID
     *
     * @tags Team
     * @name TeamGetBasicInfo
     * @summary Get team information
     * @request GET:/api/team/{id}
     */
    teamGetBasicInfo: (id: number, params: RequestParams = {}) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useTeamGetBasicInfo: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<TeamInfoModel, RequestResponse>(
        doFetch ? `/api/team/${id}` : null,
        options,
      ),

    mutateTeamGetBasicInfo: (
      id: number,
      data?: TeamInfoModel | Promise<TeamInfoModel>,
      options?: MutatorOptions,
    ) => mutate<TeamInfoModel>(`/api/team/${id}`, data, options),

    /**
     * @description Get basic information of a team based on user
     *
     * @tags Team
     * @name TeamGetTeamsInfo
     * @summary Get current team information
     * @request GET:/api/team
     */
    teamGetTeamsInfo: (params: RequestParams = {}) =>
      this.request<TeamInfoModel[], RequestResponse>({
        path: `/api/team`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useTeamGetTeamsInfo: (
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<TeamInfoModel[], RequestResponse>(
        doFetch ? `/api/team` : null,
        options,
      ),

    mutateTeamGetTeamsInfo: (
      data?: TeamInfoModel[] | Promise<TeamInfoModel[]>,
      options?: MutatorOptions,
    ) => mutate<TeamInfoModel[]>(`/api/team`, data, options),

    /**
     * @description Get team invitation information, must be team creator
     *
     * @tags Team
     * @name TeamInviteCode
     * @summary Get invitation information
     * @request GET:/api/team/{id}/invite
     */
    teamInviteCode: (id: number, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/team/${id}/invite`,
        method: "GET",
        format: "json",
        ...params,
      }),
    useTeamInviteCode: (
      id: number,
      options?: SWRConfiguration,
      doFetch: boolean = true,
    ) =>
      useSWR<string, RequestResponse>(
        doFetch ? `/api/team/${id}/invite` : null,
        options,
      ),

    mutateTeamInviteCode: (
      id: number,
      data?: string | Promise<string>,
      options?: MutatorOptions,
    ) => mutate<string>(`/api/team/${id}/invite`, data, options),

    /**
     * @description User kick API, kick user with corresponding ID, requires team creator permission
     *
     * @tags Team
     * @name TeamKickUser
     * @summary Kick user
     * @request POST:/api/team/{id}/kick/{userId}
     */
    teamKickUser: (id: number, userId: string, params: RequestParams = {}) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team/${id}/kick/${userId}`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Interface to leave team, requires User permission and being in team
     *
     * @tags Team
     * @name TeamLeave
     * @summary Leave team
     * @request POST:/api/team/{id}/leave
     */
    teamLeave: (id: number, params: RequestParams = {}) =>
      this.request<void, RequestResponse>({
        path: `/api/team/${id}/leave`,
        method: "POST",
        ...params,
      }),

    /**
     * @description Team ownership transfer API, must be team creator
     *
     * @tags Team
     * @name TeamTransfer
     * @summary Transfer team ownership
     * @request PUT:/api/team/{id}/transfer
     */
    teamTransfer: (
      id: number,
      data: TeamTransferModel,
      params: RequestParams = {},
    ) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team/${id}/transfer`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Interface to update invitation token, must be team creator
     *
     * @tags Team
     * @name TeamUpdateInviteToken
     * @summary Update invitation token
     * @request PUT:/api/team/{id}/invite
     */
    teamUpdateInviteToken: (id: number, params: RequestParams = {}) =>
      this.request<string, RequestResponse>({
        path: `/api/team/${id}/invite`,
        method: "PUT",
        format: "json",
        ...params,
      }),

    /**
     * @description Team information update API, must be team creator
     *
     * @tags Team
     * @name TeamUpdateTeam
     * @summary Update team information
     * @request PUT:/api/team/{id}
     */
    teamUpdateTeam: (
      id: number,
      data: TeamUpdateModel,
      params: RequestParams = {},
    ) =>
      this.request<TeamInfoModel, RequestResponse>({
        path: `/api/team/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Perform signature verification
     *
     * @tags Team
     * @name TeamVerifySignature
     * @summary Verify signature
     * @request POST:/api/team/verify
     */
    teamVerifySignature: (
      data: SignatureVerifyModel,
      params: RequestParams = {},
    ) =>
      this.request<void, RequestResponse>({
        path: `/api/team/verify`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),
  };
}

const api = new Api();
export default api;

export const fetcher = async (
  args: string | [string, Record<string, unknown>],
) => {
  if (typeof args === "string") {
    const response = await api.request({ path: args, format: "json" });
    return response.data;
  } else {
    const [path, query] = args;
    const response = await api.request({ path, query, format: "json" });
    return response.data;
  }
};


export interface LlmDetectionItemModel {
  id: number;
  teamId: number;
  teamName: string;
  school?: string | null;
  /** 队伍成员「真实姓名(学号)」 */
  members?: string | null;
  division?: string | null;
  challengeTitle: string;
  category: string;
  /** 客户端自报的模型/Agent 名称 */
  model: string;
  /** 归类：gpt / claude / glm / deepseek / kimi / gemini / unknown */
  modelCategory: string;
  hits: number;
  firstSeenUtc: string;
  lastSeenUtc: string;
}

export interface LlmDetectionListModel {
  items: LlmDetectionItemModel[];
}
