import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  foreignKey,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar
} from "drizzle-orm/pg-core";

export const campaignStatus = pgEnum("campaign_status", [
  "draft",
  "review",
  "published",
  "funded",
  "completed",
  "archived"
]);

export const expeditionStatus = pgEnum("expedition_status", [
  "draft",
  "review",
  "published",
  "completed",
  "archived"
]);

export const paymentStatus = pgEnum("payment_status", [
  "created",
  "pending",
  "paid",
  "failed",
  "expired",
  "refunded"
]);

export const bookingStatus = pgEnum("booking_status", [
  "draft",
  "pending_payment",
  "confirmed",
  "completed",
  "cancelled"
]);

export const enrollmentStatus = pgEnum("enrollment_status", [
  "active",
  "completed",
  "expired"
]);

export const evidenceStatus = pgEnum("evidence_status", [
  "submitted",
  "in_review",
  "needs_clarification",
  "verified",
  "rejected"
]);

export const verificationLevel = pgEnum("verification_level", [
  "basic",
  "document",
  "field"
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull(),
  name: varchar("name", { length: 160 }),
  passwordHash: text("password_hash"),
  imageUrl: text("image_url"),
  emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  emailIdx: uniqueIndex("users_email_idx").on(table.email)
}));

export const accounts = pgTable("accounts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: varchar("provider", { length: 80 }).notNull(),
  providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  expiresAt: integer("expires_at"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  providerIdx: uniqueIndex("accounts_provider_account_idx").on(table.provider, table.providerAccountId),
  userIdx: index("accounts_user_idx").on(table.userId)
}));

export const sessions = pgTable("sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sessionToken: varchar("session_token", { length: 255 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  tokenIdx: uniqueIndex("sessions_token_idx").on(table.sessionToken),
  userIdx: index("sessions_user_idx").on(table.userId)
}));

/**
 * Durable, shared auth attempt counters. Keys are pre-hashed; never store
 * email, IP or user agent. The database performs atomic increment/upsert.
 */
export const authRateLimitBuckets = pgTable("auth_rate_limit_buckets", {
  bucketKey: varchar("bucket_key", { length: 64 }).primaryKey(),
  attempts: integer("attempts").default(0).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  expiresIdx: index("auth_rate_limit_buckets_expires_idx").on(table.expiresAt)
}));

export const verificationTokens = pgTable("verification_tokens", {
  identifier: varchar("identifier", { length: 255 }).notNull(),
  token: varchar("token", { length: 255 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull()
}, (table) => ({
  tokenIdx: uniqueIndex("verification_tokens_token_idx").on(table.token)
}));

export const roles = pgTable("roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: varchar("key", { length: 80 }).notNull(),
  name: varchar("name", { length: 120 }).notNull()
}, (table) => ({
  keyIdx: uniqueIndex("roles_key_idx").on(table.key)
}));

export const userRoles = pgTable("user_roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  roleId: uuid("role_id").notNull().references(() => roles.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userRoleIdx: uniqueIndex("user_roles_unique_idx").on(table.userId, table.roleId)
}));

export const profiles = pgTable("profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  displayName: varchar("display_name", { length: 160 }).notNull(),
  location: varchar("location", { length: 160 }),
  bio: text("bio"),
  heroLevel: integer("hero_level").default(1).notNull(),
  xp: integer("xp").default(0).notNull(),
  isPublic: boolean("is_public").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: uniqueIndex("profiles_user_idx").on(table.userId)
}));

export const platformSettings = pgTable("platform_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: varchar("key", { length: 120 }).notNull(),
  value: jsonb("value"),
  updatedByUserId: uuid("updated_by_user_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  keyIdx: uniqueIndex("platform_settings_key_idx").on(table.key)
}));

export const userPaymentMethods = pgTable("user_payment_methods", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: varchar("provider", { length: 80 }).default("demo_gateway").notNull(),
  providerPaymentMethodId: varchar("provider_payment_method_id", { length: 255 }).notNull(),
  label: varchar("label", { length: 160 }).notNull(),
  brand: varchar("brand", { length: 80 }).default("Demo Card").notNull(),
  last4: varchar("last4", { length: 4 }).notNull(),
  expMonth: integer("exp_month"),
  expYear: integer("exp_year"),
  isDefault: boolean("is_default").default(false).notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("user_payment_methods_user_idx").on(table.userId),
  providerIdx: uniqueIndex("user_payment_methods_provider_idx").on(table.provider, table.providerPaymentMethodId)
}));

export const organizations = pgTable("organizations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull(),
  type: varchar("type", { length: 80 }).notNull(),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  description: text("description"),
  verification: verificationLevel("verification").default("basic").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("organizations_slug_idx").on(table.slug)
}));

export const destinations = pgTable("destinations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull(),
  province: varchar("province", { length: 120 }).notNull(),
  islandGroup: varchar("island_group", { length: 120 }).notNull(),
  eyebrow: varchar("eyebrow", { length: 220 }),
  headline: varchar("headline", { length: 260 }).notNull(),
  summary: text("summary").notNull(),
  heroImageUrl: text("hero_image_url"),
  conservationFocus: jsonb("conservation_focus").default([]).notNull(),
  arrivalHubs: jsonb("arrival_hubs").default([]).notNull(),
  bestMonths: jsonb("best_months").default([]).notNull(),
  travelNotes: jsonb("travel_notes").default([]).notNull(),
  responsibleTravelNotes: jsonb("responsible_travel_notes").default([]).notNull(),
  status: varchar("status", { length: 40 }).default("draft").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("destinations_slug_idx").on(table.slug),
  statusIdx: index("destinations_status_idx").on(table.status),
  provinceIdx: index("destinations_province_idx").on(table.province),
  islandGroupIdx: index("destinations_island_group_idx").on(table.islandGroup)
}));

export const organizationUsers = pgTable("organization_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 80 }).default("manager").notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  organizationIdx: index("organization_users_organization_idx").on(table.organizationId),
  userIdx: index("organization_users_user_idx").on(table.userId),
  userOrganizationIdx: uniqueIndex("organization_users_unique_idx").on(table.organizationId, table.userId)
}));

export const campaigns = pgTable("campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  summary: text("summary").notNull(),
  story: text("story"),
  category: varchar("category", { length: 80 }).notNull(),
  region: varchar("region", { length: 120 }).notNull(),
  imageUrl: text("image_url"),
  goalAmount: numeric("goal_amount", { precision: 14, scale: 2 }).notNull(),
  raisedAmount: numeric("raised_amount", { precision: 14, scale: 2 }).default("0").notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  donorCount: integer("donor_count").default(0).notNull(),
  impactUnit: varchar("impact_unit", { length: 120 }).notNull(),
  impactTarget: integer("impact_target").notNull(),
  impactUnitCost: numeric("impact_unit_cost", { precision: 14, scale: 2 }),
  status: campaignStatus("status").default("draft").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("campaigns_slug_idx").on(table.slug),
  statusIdx: index("campaigns_status_idx").on(table.status),
  categoryIdx: index("campaigns_category_idx").on(table.category)
}));

export const campaignImpactTargets = pgTable("campaign_impact_targets", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  impactType: varchar("impact_type", { length: 80 }).default("other").notNull(),
  label: varchar("label", { length: 160 }).notNull(),
  unit: varchar("unit", { length: 120 }).notNull(),
  target: numeric("target", { precision: 14, scale: 2 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 14, scale: 2 }),
  allocationPercent: numeric("allocation_percent", { precision: 5, scale: 2 }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_impact_targets_campaign_idx").on(table.campaignId),
  campaignSortIdx: index("campaign_impact_targets_campaign_sort_idx").on(table.campaignId, table.sortOrder),
  primaryIdx: index("campaign_impact_targets_primary_idx").on(table.campaignId, table.isPrimary)
}));

export const campaignMediaItems = pgTable("campaign_media_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 220 }).notNull(),
  mediaType: varchar("media_type", { length: 80 }).default("image").notNull(),
  fileUrl: text("file_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  altText: text("alt_text"),
  caption: text("caption"),
  provenance: varchar("provenance", { length: 220 }),
  sortOrder: integer("sort_order").default(0).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_media_items_campaign_idx").on(table.campaignId),
  campaignSortIdx: index("campaign_media_items_campaign_sort_idx").on(table.campaignId, table.sortOrder),
  featuredIdx: index("campaign_media_items_featured_idx").on(table.campaignId, table.isFeatured)
}));

export const campaignBudgetLineItems = pgTable("campaign_budget_line_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  category: varchar("category", { length: 160 }).notNull(),
  description: text("description"),
  amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
  spentAmount: numeric("spent_amount", { precision: 14, scale: 2 }).default("0").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_budget_line_items_campaign_idx").on(table.campaignId),
  campaignSortIdx: index("campaign_budget_line_items_campaign_sort_idx").on(table.campaignId, table.sortOrder)
}));

export const campaignTimelinePhases = pgTable("campaign_timeline_phases", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 220 }).notNull(),
  description: text("description"),
  status: varchar("status", { length: 80 }).default("planned").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  deliverable: text("deliverable"),
  evidenceNote: text("evidence_note"),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_timeline_phases_campaign_idx").on(table.campaignId),
  campaignSortIdx: index("campaign_timeline_phases_campaign_sort_idx").on(table.campaignId, table.sortOrder),
  statusIdx: index("campaign_timeline_phases_status_idx").on(table.status)
}));

export const organizationTeamMembers = pgTable("organization_team_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 160 }).notNull(),
  role: varchar("role", { length: 160 }).notNull(),
  bio: text("bio"),
  imageUrl: text("image_url"),
  profileUrl: text("profile_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublic: boolean("is_public").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  organizationIdx: index("organization_team_members_organization_idx").on(table.organizationId),
  publicSortIdx: index("organization_team_members_public_sort_idx").on(table.organizationId, table.isPublic, table.sortOrder)
}));

export const impactSites = pgTable("impact_sites", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  destinationId: uuid("destination_id").references(() => destinations.id, { onDelete: "set null" }),
  name: varchar("name", { length: 180 }).notNull(),
  ecosystemType: varchar("ecosystem_type", { length: 80 }).notNull(),
  region: varchar("region", { length: 120 }).notNull(),
  latitude: numeric("latitude", { precision: 9, scale: 6 }).notNull(),
  longitude: numeric("longitude", { precision: 9, scale: 6 }).notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("impact_sites_campaign_idx").on(table.campaignId),
  destinationIdx: index("impact_sites_destination_idx").on(table.destinationId)
}));

export const campaignImpactSites = pgTable("campaign_impact_sites", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  impactSiteId: uuid("impact_site_id").notNull().references(() => impactSites.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_impact_sites_campaign_idx").on(table.campaignId),
  siteIdx: index("campaign_impact_sites_site_idx").on(table.impactSiteId),
  campaignSiteIdx: uniqueIndex("campaign_impact_sites_unique_idx").on(table.campaignId, table.impactSiteId)
}));

export const donationSubscriptions = pgTable("donation_subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  paymentMethodId: uuid("payment_method_id").references(() => userPaymentMethods.id, { onDelete: "set null" }),
  donorName: varchar("donor_name", { length: 160 }).notNull(),
  donorEmail: varchar("donor_email", { length: 255 }).notNull(),
  amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  interval: varchar("interval", { length: 40 }).default("month").notNull(),
  status: varchar("status", { length: 80 }).default("incomplete").notNull(),
  provider: varchar("provider", { length: 80 }).default("demo_gateway").notNull(),
  providerSubscriptionReference: varchar("provider_subscription_reference", { length: 255 }).notNull(),
  startedAt: timestamp("started_at", { withTimezone: true }),
  nextBillingAt: timestamp("next_billing_at", { withTimezone: true }),
  cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("donation_subscriptions_campaign_idx").on(table.campaignId),
  userIdx: index("donation_subscriptions_user_idx").on(table.userId),
  providerIdx: uniqueIndex("donation_subscriptions_provider_idx").on(table.provider, table.providerSubscriptionReference)
}));

export const campaignUpdates = pgTable("campaign_updates", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 220 }).notNull(),
  body: text("body").notNull(),
  imageUrl: text("image_url"),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  reviewedByUserId: uuid("reviewed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  rejectionReason: text("rejection_reason"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("campaign_updates_campaign_idx").on(table.campaignId),
  statusIdx: index("campaign_updates_status_idx").on(table.status)
}));

export const userSavedCampaigns = pgTable("user_saved_campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  savedAt: timestamp("saved_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("user_saved_campaigns_user_idx").on(table.userId),
  campaignIdx: index("user_saved_campaigns_campaign_idx").on(table.campaignId),
  userCampaignIdx: uniqueIndex("user_saved_campaigns_unique_idx").on(table.userId, table.campaignId)
}));

export const campaignFollowSubscriptions = pgTable("campaign_follow_subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  email: varchar("email", { length: 255 }),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  frequency: varchar("frequency", { length: 80 }).default("weekly").notNull(),
  lastNotifiedAt: timestamp("last_notified_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("campaign_follow_subscriptions_user_idx").on(table.userId),
  campaignIdx: index("campaign_follow_subscriptions_campaign_idx").on(table.campaignId),
  userCampaignIdx: uniqueIndex("campaign_follow_subscriptions_unique_idx").on(table.userId, table.campaignId)
}));

export const notificationPreferences = pgTable("notification_preferences", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  campaignUpdates: boolean("campaign_updates").default(true).notNull(),
  evidenceAlerts: boolean("evidence_alerts").default(true).notNull(),
  expeditionReminders: boolean("expedition_reminders").default(true).notNull(),
  academyUpdates: boolean("academy_updates").default(true).notNull(),
  monthlyImpactEmail: boolean("monthly_impact_email").default(true).notNull(),
  monthlyImpactReport: boolean("monthly_impact_report").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: uniqueIndex("notification_preferences_user_idx").on(table.userId)
}));

export const userNotifications = pgTable("user_notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  notificationCode: varchar("notification_code", { length: 180 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  message: text("message").notNull(),
  href: text("href").notNull(),
  sourceType: varchar("source_type", { length: 80 }),
  sourceId: uuid("source_id"),
  readAt: timestamp("read_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("user_notifications_user_idx").on(table.userId),
  sourceIdx: index("user_notifications_source_idx").on(table.sourceType, table.sourceId),
  userCodeIdx: uniqueIndex("user_notifications_code_idx").on(table.userId, table.notificationCode)
}));

export const monthlyImpactReports = pgTable("monthly_impact_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  reportMonth: varchar("report_month", { length: 7 }).notNull(),
  status: varchar("status", { length: 80 }).default("ready").notNull(),
  label: varchar("label", { length: 160 }).notNull(),
  contributions: numeric("contributions", { precision: 14, scale: 2 }).default("0").notNull(),
  campaignUpdates: integer("campaign_updates").default(0).notNull(),
  newEvidence: integer("new_evidence").default(0).notNull(),
  coralsMonitored: integer("corals_monitored").default(0).notNull(),
  academyProgress: integer("academy_progress").default(0).notNull(),
  emailedAt: timestamp("emailed_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  generatedAt: timestamp("generated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("monthly_impact_reports_user_idx").on(table.userId),
  userMonthIdx: uniqueIndex("monthly_impact_reports_user_month_idx").on(table.userId, table.reportMonth)
}));

export const projectEvidence = pgTable("project_evidence", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  impactSiteId: uuid("impact_site_id").references(() => impactSites.id, { onDelete: "set null" }),
  restorationBatchId: uuid("restoration_batch_id").references(() => restorationBatches.id, { onDelete: "set null" }),
  uploadedByUserId: uuid("uploaded_by_user_id").references(() => users.id, { onDelete: "set null" }),
  evidenceCode: varchar("evidence_code", { length: 120 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  evidenceType: varchar("evidence_type", { length: 80 }).notNull(),
  fileUrl: text("file_url").notNull(),
  storageProvider: varchar("storage_provider", { length: 80 }).default("local_demo").notNull(),
  verificationStatus: evidenceStatus("verification_status").default("submitted").notNull(),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  assignedReviewerUserId: uuid("assigned_reviewer_user_id").references(() => users.id, { onDelete: "set null" }),
  reviewedByUserId: uuid("reviewed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  clarificationNote: text("clarification_note"),
  clarificationRequestedAt: timestamp("clarification_requested_at", { withTimezone: true }),
  clarificationResolvedAt: timestamp("clarification_resolved_at", { withTimezone: true }),
  rejectionReason: text("rejection_reason"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  codeIdx: uniqueIndex("project_evidence_code_idx").on(table.evidenceCode),
  campaignIdx: index("project_evidence_campaign_idx").on(table.campaignId),
  statusIdx: index("project_evidence_status_idx").on(table.verificationStatus)
}));

export const evidenceReviewEvents = pgTable("evidence_review_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  evidenceId: uuid("evidence_id").notNull().references(() => projectEvidence.id, { onDelete: "cascade" }),
  actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
  assignedToUserId: uuid("assigned_to_user_id").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action", { length: 80 }).notNull(),
  fromStatus: evidenceStatus("from_status"),
  toStatus: evidenceStatus("to_status"),
  note: text("note"),
  visibility: varchar("visibility", { length: 80 }).default("internal").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  evidenceIdx: index("evidence_review_events_evidence_idx").on(table.evidenceId),
  actionIdx: index("evidence_review_events_action_idx").on(table.action),
  actorIdx: index("evidence_review_events_actor_idx").on(table.actorUserId)
}));

export const campaignActivities = pgTable("campaign_activity", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  sourceUpdateId: uuid("source_update_id").references(() => campaignUpdates.id, { onDelete: "set null" }),
  sourceEvidenceId: uuid("source_evidence_id").references(() => projectEvidence.id, { onDelete: "set null" }),
  impactSiteId: uuid("impact_site_id").references(() => impactSites.id, { onDelete: "set null" }),
  createdByUserId: uuid("created_by_user_id").references(() => users.id, { onDelete: "set null" }),
  activityCode: varchar("activity_code", { length: 120 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  body: text("body"),
  activityType: varchar("activity_type", { length: 80 }).default("field_note").notNull(),
  mediaUrl: text("media_url"),
  evidenceType: varchar("evidence_type", { length: 80 }),
  visibilityStatus: varchar("visibility_status", { length: 80 }).default("published").notNull(),
  verificationStatus: evidenceStatus("verification_status"),
  storageProvider: varchar("storage_provider", { length: 80 }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  codeIdx: uniqueIndex("campaign_activity_code_idx").on(table.activityCode),
  campaignIdx: index("campaign_activity_campaign_idx").on(table.campaignId),
  sourceUpdateIdx: index("campaign_activity_update_idx").on(table.sourceUpdateId),
  sourceEvidenceIdx: index("campaign_activity_evidence_idx").on(table.sourceEvidenceId),
  statusIdx: index("campaign_activity_status_idx").on(table.visibilityStatus, table.verificationStatus)
}));

export const donations = pgTable("donations", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  subscriptionId: uuid("subscription_id").references(() => donationSubscriptions.id, { onDelete: "set null" }),
  idempotencyKey: varchar("idempotency_key", { length: 160 }),
  donorName: varchar("donor_name", { length: 160 }),
  donorEmail: varchar("donor_email", { length: 255 }),
  amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  status: paymentStatus("status").default("created").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  campaignIdx: index("donations_campaign_idx").on(table.campaignId),
  userIdx: index("donations_user_idx").on(table.userId),
  statusIdx: index("donations_status_idx").on(table.status),
  idempotencyIdx: uniqueIndex("donations_idempotency_idx").on(table.idempotencyKey)
}));

export const donationReceipts = pgTable("donation_receipts", {
  id: uuid("id").defaultRandom().primaryKey(),
  donationId: uuid("donation_id").notNull().references(() => donations.id, { onDelete: "cascade" }),
  receiptNumber: varchar("receipt_number", { length: 120 }).notNull(),
  issuedAt: timestamp("issued_at", { withTimezone: true }).defaultNow().notNull(),
  emailedAt: timestamp("emailed_at", { withTimezone: true }),
  payload: jsonb("payload")
}, (table) => ({
  donationIdx: uniqueIndex("donation_receipts_donation_idx").on(table.donationId),
  receiptIdx: uniqueIndex("donation_receipts_number_idx").on(table.receiptNumber)
}));

export const paymentTransactions = pgTable("payment_transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  donationId: uuid("donation_id").references(() => donations.id, { onDelete: "set null" }),
  paymentMethodId: uuid("payment_method_id").references(() => userPaymentMethods.id, { onDelete: "set null" }),
  provider: varchar("provider", { length: 80 }).notNull(),
  providerReference: varchar("provider_reference", { length: 255 }).notNull(),
  status: paymentStatus("status").default("created").notNull(),
  payload: jsonb("payload"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  providerIdx: uniqueIndex("payment_transactions_provider_idx").on(table.provider, table.providerReference)
}));

export const sponsoredEcosystems = pgTable("sponsored_ecosystems", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id),
  donationId: uuid("donation_id").references(() => donations.id, { onDelete: "set null" }),
  impactSiteId: uuid("impact_site_id").references(() => impactSites.id, { onDelete: "set null" }),
  code: varchar("code", { length: 80 }).notNull(),
  label: varchar("label", { length: 160 }).notNull(),
  status: varchar("status", { length: 80 }).default("growing").notNull(),
  plantedAt: timestamp("planted_at", { withTimezone: true }),
  lastUpdatedAt: timestamp("last_updated_at", { withTimezone: true }),
  metadata: jsonb("metadata")
}, (table) => ({
  codeIdx: uniqueIndex("sponsored_ecosystems_code_idx").on(table.code),
  donationIdx: uniqueIndex("sponsored_ecosystems_donation_idx").on(table.donationId),
  userIdx: index("sponsored_ecosystems_user_idx").on(table.userId)
}));

export const restorationBatches = pgTable("restoration_batches", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  impactSiteId: uuid("impact_site_id").notNull().references(() => impactSites.id, { onDelete: "cascade" }),
  code: varchar("code", { length: 100 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  status: varchar("status", { length: 40 }).default("planned").notNull(),
  plannedAt: timestamp("planned_at", { withTimezone: true }),
  plantedAt: timestamp("planted_at", { withTimezone: true }),
  monitoredAt: timestamp("monitored_at", { withTimezone: true }),
  createdByUserId: uuid("created_by_user_id").references(() => users.id, { onDelete: "set null" }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  codeIdx: uniqueIndex("restoration_batches_code_idx").on(table.code),
  campaignIdx: index("restoration_batches_campaign_idx").on(table.campaignId),
  siteIdx: index("restoration_batches_site_idx").on(table.impactSiteId),
  statusIdx: index("restoration_batches_status_idx").on(table.status)
}));

export const restorationBatchAllocations = pgTable("restoration_batch_allocations", {
  id: uuid("id").defaultRandom().primaryKey(),
  batchId: uuid("batch_id").notNull().references(() => restorationBatches.id, { onDelete: "cascade" }),
  sponsoredEcosystemId: uuid("sponsored_ecosystem_id").notNull().references(() => sponsoredEcosystems.id, { onDelete: "cascade" }),
  unitCount: numeric("unit_count", { precision: 14, scale: 2 }).notNull(),
  allocatedByUserId: uuid("allocated_by_user_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  batchIdx: index("restoration_batch_allocations_batch_idx").on(table.batchId),
  ecosystemIdx: uniqueIndex("restoration_batch_allocations_ecosystem_idx").on(table.sponsoredEcosystemId)
}));

export const sponsoredEcosystemEvents = pgTable("sponsored_ecosystem_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  sponsoredEcosystemId: uuid("sponsored_ecosystem_id").notNull().references(() => sponsoredEcosystems.id, { onDelete: "cascade" }),
  actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
  fromStatus: varchar("from_status", { length: 80 }).notNull(),
  toStatus: varchar("to_status", { length: 80 }).notNull(),
  source: varchar("source", { length: 80 }).default("portal").notNull(),
  reason: text("reason"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  ecosystemIdx: index("sponsored_ecosystem_events_ecosystem_idx").on(table.sponsoredEcosystemId),
  actorIdx: index("sponsored_ecosystem_events_actor_idx").on(table.actorUserId),
  createdAtIdx: index("sponsored_ecosystem_events_created_at_idx").on(table.createdAt)
}));

export const expeditions = pgTable("expeditions", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  destinationId: uuid("destination_id").references(() => destinations.id, { onDelete: "set null" }),
  region: varchar("region", { length: 120 }).notNull(),
  durationDays: integer("duration_days").notNull(),
  basePrice: numeric("base_price", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  summary: text("summary").notNull(),
  imageUrl: text("image_url"),
  relatedCampaignId: uuid("related_campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  requiredAcademyCourseId: uuid("required_academy_course_id"),
  metadata: jsonb("metadata"),
  status: expeditionStatus("status").default("draft").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("expeditions_slug_idx").on(table.slug),
  statusIdx: index("expeditions_status_idx").on(table.status),
  destinationIdx: index("expeditions_destination_idx").on(table.destinationId),
  requiredAcademyCourseIdx: index("expeditions_required_academy_course_idx").on(table.requiredAcademyCourseId)
}));

export const expeditionImpactSites = pgTable("expedition_impact_sites", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  impactSiteId: uuid("impact_site_id").notNull().references(() => impactSites.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  expeditionIdx: index("expedition_impact_sites_expedition_idx").on(table.expeditionId),
  siteIdx: index("expedition_impact_sites_site_idx").on(table.impactSiteId),
  expeditionSiteIdx: uniqueIndex("expedition_impact_sites_unique_idx").on(table.expeditionId, table.impactSiteId)
}));

export const userSavedExpeditions = pgTable("user_saved_expeditions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  savedAt: timestamp("saved_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("user_saved_expeditions_user_idx").on(table.userId),
  expeditionIdx: index("user_saved_expeditions_expedition_idx").on(table.expeditionId),
  userExpeditionIdx: uniqueIndex("user_saved_expeditions_unique_idx").on(table.userId, table.expeditionId)
}));

export const expeditionDepartures = pgTable("expedition_departures", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  capacity: integer("capacity").notNull(),
  seatsBooked: integer("seats_booked").default(0).notNull(),
  status: varchar("status", { length: 80 }).default("open").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  departureIdx: uniqueIndex("expedition_departures_unique_idx").on(table.expeditionId, table.startsAt),
  expeditionIdx: index("expedition_departures_expedition_idx").on(table.expeditionId)
}));

export const expeditionBookings = pgTable("expedition_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id),
  departureId: uuid("departure_id").notNull().references(() => expeditionDepartures.id),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  bookingCode: varchar("booking_code", { length: 120 }).notNull(),
  contactName: varchar("contact_name", { length: 160 }).notNull(),
  contactEmail: varchar("contact_email", { length: 255 }).notNull(),
  participantsCount: integer("participants_count").notNull(),
  idempotencyKey: varchar("idempotency_key", { length: 160 }),
  totalAmount: numeric("total_amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  status: bookingStatus("status").default("pending_payment").notNull(),
  paymentStatus: paymentStatus("payment_status").default("created").notNull(),
  bookedAt: timestamp("booked_at", { withTimezone: true }).defaultNow().notNull(),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
  holdExpiresAt: timestamp("hold_expires_at", { withTimezone: true }),
  metadata: jsonb("metadata")
}, (table) => ({
  bookingCodeIdx: uniqueIndex("expedition_bookings_code_idx").on(table.bookingCode),
  idempotencyIdx: uniqueIndex("expedition_bookings_idempotency_idx").on(table.idempotencyKey),
  userIdx: index("expedition_bookings_user_idx").on(table.userId),
  departureIdx: index("expedition_bookings_departure_idx").on(table.departureId),
  holdExpiryIdx: index("expedition_bookings_active_holds_idx").on(table.departureId, table.holdExpiresAt).where(sql`"hold_expires_at" IS NOT NULL AND "payment_status" IN ('created','pending')`),
  statusIdx: index("expedition_bookings_status_idx").on(table.status)
}));

export const expeditionInterestRequests = pgTable("expedition_interest_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  departureId: uuid("departure_id").references(() => expeditionDepartures.id, { onDelete: "set null" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  requestCode: varchar("request_code", { length: 120 }).notNull(),
  requestType: varchar("request_type", { length: 80 }).notNull(),
  status: varchar("status", { length: 80 }).default("pending").notNull(),
  contactName: varchar("contact_name", { length: 160 }).notNull(),
  contactEmail: varchar("contact_email", { length: 255 }).notNull(),
  participantsCount: integer("participants_count").default(1).notNull(),
  preferredStartAt: timestamp("preferred_start_at", { withTimezone: true }),
  message: text("message"),
  processedByUserId: uuid("processed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  processedAt: timestamp("processed_at", { withTimezone: true }),
  proposedDepartureId: uuid("proposed_departure_id").references(() => expeditionDepartures.id, { onDelete: "set null" }),
  acceptedAt: timestamp("accepted_at", { withTimezone: true }),
  bookingId: uuid("booking_id").references(() => expeditionBookings.id, { onDelete: "set null" }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  codeIdx: uniqueIndex("expedition_interest_requests_code_idx").on(table.requestCode),
  proposedDepartureIdx: index("expedition_interest_requests_proposed_departure_idx").on(table.proposedDepartureId),
  bookingIdx: uniqueIndex("expedition_interest_requests_booking_idx").on(table.bookingId),
  expeditionIdx: index("expedition_interest_requests_expedition_idx").on(table.expeditionId),
  departureIdx: index("expedition_interest_requests_departure_idx").on(table.departureId),
  userIdx: index("expedition_interest_requests_user_idx").on(table.userId),
  statusIdx: index("expedition_interest_requests_status_idx").on(table.status, table.requestType)
}));

export const expeditionReviews = pgTable("expedition_reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  bookingId: uuid("booking_id").notNull().references(() => expeditionBookings.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  rating: integer("rating").notNull(),
  title: varchar("title", { length: 160 }),
  body: text("body").notNull(),
  status: varchar("status", { length: 80 }).default("pending").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  bookingIdx: uniqueIndex("expedition_reviews_booking_idx").on(table.bookingId),
  expeditionIdx: index("expedition_reviews_expedition_idx").on(table.expeditionId),
  userIdx: index("expedition_reviews_user_idx").on(table.userId),
  statusIdx: index("expedition_reviews_status_idx").on(table.status)
}));

export const expeditionParticipants = pgTable("expedition_participants", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").notNull().references(() => expeditionBookings.id, { onDelete: "cascade" }),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 80 }),
  emergencyContact: varchar("emergency_contact", { length: 220 }),
  dietaryNotes: text("dietary_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  bookingIdx: index("expedition_participants_booking_idx").on(table.bookingId)
}));

export const expeditionRequestMessages = pgTable("expedition_request_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  requestId: uuid("request_id").notNull().references(() => expeditionInterestRequests.id, { onDelete: "cascade" }),
  senderUserId: uuid("sender_user_id").notNull().references(() => users.id),
  senderRole: varchar("sender_role", { length: 20 }).notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, table => ({
  requestIdx: index("expedition_request_messages_request_idx").on(table.requestId, table.createdAt),
  senderIdx: index("expedition_request_messages_sender_idx").on(table.senderUserId),
  bodyCheck: check("expedition_request_messages_body_check", sql`length(${table.body}) between 1 and 4000`),
  roleCheck: check("expedition_request_messages_role_check", sql`${table.senderRole} in ('traveler', 'host')`)
}));

export const expeditionBookingChanges = pgTable("expedition_booking_changes", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").notNull().references(() => expeditionBookings.id, { onDelete: "cascade" }),
  requestedByUserId: uuid("requested_by_user_id").notNull().references(() => users.id),
  sourceDepartureId: uuid("source_departure_id").notNull().references(() => expeditionDepartures.id),
  targetDepartureId: uuid("target_departure_id").notNull().references(() => expeditionDepartures.id),
  participantsCount: integer("participants_count").notNull(),
  participantNames: jsonb("participant_names").$type<string[]>().notNull(),
  originalAmount: numeric("original_amount", { precision: 14, scale: 2 }).notNull(),
  quotedAmount: numeric("quoted_amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).notNull(),
  reason: text("reason").notNull(),
  status: varchar("status", { length: 20 }).default("pending").notNull(),
  quoteAcceptedAt: timestamp("quote_accepted_at", { withTimezone: true }),
  adjustmentConfirmedAt: timestamp("adjustment_confirmed_at", { withTimezone: true }),
  adjustmentReference: varchar("adjustment_reference", { length: 160 }),
  processedByUserId: uuid("processed_by_user_id").references(() => users.id),
  decisionNote: text("decision_note"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, table => ({
  pendingIdx: uniqueIndex("expedition_booking_changes_pending_idx").on(table.bookingId).where(sql`${table.status} = 'pending'`),
  bookingIdx: index("expedition_booking_changes_booking_idx").on(table.bookingId, table.createdAt),
  requesterIdx: index("expedition_booking_changes_requester_idx").on(table.requestedByUserId),
  sourceIdx: index("expedition_booking_changes_source_idx").on(table.sourceDepartureId),
  targetIdx: index("expedition_booking_changes_target_idx").on(table.targetDepartureId),
  processorIdx: index("expedition_booking_changes_processor_idx").on(table.processedByUserId),
  countCheck: check("expedition_booking_changes_count_check", sql`${table.participantsCount} between 1 and 12 and jsonb_array_length(${table.participantNames}) = ${table.participantsCount}`),
  amountCheck: check("expedition_booking_changes_amount_check", sql`${table.originalAmount} >= 0 and ${table.quotedAmount} >= 0`),
  statusCheck: check("expedition_booking_changes_status_check", sql`${table.status} in ('pending', 'approved', 'declined', 'cancelled')`)
}));

export const expeditionReminders = pgTable("expedition_reminders", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  departureId: uuid("departure_id").references(() => expeditionDepartures.id, { onDelete: "cascade" }),
  remindAt: timestamp("remind_at", { withTimezone: true }).notNull(),
  channel: varchar("channel", { length: 40 }).default("in_app_email").notNull(),
  status: varchar("status", { length: 40 }).default("scheduled").notNull(),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("expedition_reminders_user_idx").on(table.userId),
  dueIdx: index("expedition_reminders_due_idx").on(table.status, table.remindAt),
  expeditionIdx: index("expedition_reminders_expedition_idx").on(table.expeditionId),
  uniqueReminderIdx: uniqueIndex("expedition_reminders_unique_idx").on(table.userId, table.expeditionId, table.remindAt)
}));

export const expeditionMediaSubmissions = pgTable("expedition_media_submissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  expeditionId: uuid("expedition_id").notNull().references(() => expeditions.id, { onDelete: "cascade" }),
  bookingId: uuid("booking_id").notNull().references(() => expeditionBookings.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  mediaType: varchar("media_type", { length: 40 }).default("photo").notNull(),
  mediaUrl: text("media_url").notNull(),
  caption: text("caption"),
  status: varchar("status", { length: 40 }).default("pending").notNull(),
  reviewedByUserId: uuid("reviewed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  rejectionReason: text("rejection_reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  expeditionIdx: index("expedition_media_submissions_expedition_idx").on(table.expeditionId),
  bookingIdx: index("expedition_media_submissions_booking_idx").on(table.bookingId),
  userIdx: index("expedition_media_submissions_user_idx").on(table.userId),
  statusIdx: index("expedition_media_submissions_status_idx").on(table.status)
}));

export const expeditionBookingPayments = pgTable("expedition_booking_payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").notNull(),
  paymentMethodId: uuid("payment_method_id").references(() => userPaymentMethods.id, { onDelete: "set null" }),
  provider: varchar("provider", { length: 80 }).notNull(),
  providerReference: varchar("provider_reference", { length: 255 }).notNull(),
  status: paymentStatus("status").default("created").notNull(),
  payload: jsonb("payload"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  providerIdx: uniqueIndex("expedition_booking_payments_provider_idx").on(table.provider, table.providerReference),
  bookingIdx: index("expedition_booking_payments_booking_idx").on(table.bookingId),
  bookingFk: foreignKey({
    name: "expedition_booking_payments_booking_fk",
    columns: [table.bookingId],
    foreignColumns: [expeditionBookings.id]
  }).onDelete("cascade")
}));

export const checkoutStatusAccessTokens = pgTable("checkout_status_access_tokens", {
  tokenHash: varchar("token_hash", { length: 64 }).primaryKey().notNull(),
  checkoutType: varchar("checkout_type", { length: 16 }).notNull(),
  checkoutId: uuid("checkout_id").notNull(),
  purpose: varchar("purpose", { length: 16 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  checkoutIdx: index("checkout_status_access_checkout_idx").on(table.checkoutType, table.checkoutId, table.purpose, table.expiresAt),
  expiryIdx: index("checkout_status_access_expiry_idx").on(table.expiresAt)
}));

export const checkoutStatusRequestLimits = pgTable("checkout_status_request_limits", {
  keyHash: varchar("key_hash", { length: 64 }).primaryKey().notNull(),
  hits: integer("hits").default(0).notNull(),
  resetAt: timestamp("reset_at", { withTimezone: true }).notNull()
}, (table) => ({
  resetIdx: index("checkout_status_request_limits_reset_idx").on(table.resetAt)
}));

export const midtransReconciliationChecks = pgTable("midtrans_reconciliation_checks", {
  providerReference: varchar("provider_reference", { length: 100 }).primaryKey().notNull(),
  lastCheckedAt: timestamp("last_checked_at", { withTimezone: true }).notNull(),
  lastProviderStatus: varchar("last_provider_status", { length: 40 }),
  attempts: integer("attempts").default(0).notNull(),
  failures: integer("failures").default(0).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  dueIdx: index("midtrans_reconciliation_checks_due_idx").on(table.lastCheckedAt)
}));

export const paymentOperations = pgTable("payment_operations", {
  id: uuid("id").defaultRandom().primaryKey(),
  operationCode: varchar("operation_code", { length: 120 }).notNull(),
  operationType: varchar("operation_type", { length: 80 }).notNull(),
  entityType: varchar("entity_type", { length: 80 }).notNull(),
  donationId: uuid("donation_id").references(() => donations.id, { onDelete: "set null" }),
  bookingId: uuid("booking_id").references(() => expeditionBookings.id, { onDelete: "set null" }),
  subscriptionId: uuid("subscription_id").references(() => donationSubscriptions.id, { onDelete: "set null" }),
  requestedByUserId: uuid("requested_by_user_id").references(() => users.id, { onDelete: "set null" }),
  processedByUserId: uuid("processed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  status: varchar("status", { length: 80 }).default("pending").notNull(),
  amount: numeric("amount", { precision: 14, scale: 2 }),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  provider: varchar("provider", { length: 80 }).default("demo_gateway").notNull(),
  providerReference: varchar("provider_reference", { length: 255 }),
  reason: text("reason"),
  metadata: jsonb("metadata"),
  processedAt: timestamp("processed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  codeIdx: uniqueIndex("payment_operations_code_idx").on(table.operationCode),
  donationIdx: index("payment_operations_donation_idx").on(table.donationId),
  bookingIdx: index("payment_operations_booking_idx").on(table.bookingId),
  subscriptionIdx: index("payment_operations_subscription_idx").on(table.subscriptionId),
  statusIdx: index("payment_operations_status_idx").on(table.status)
}));

export const midtransCompensationCaseEvents = pgTable("midtrans_compensation_case_events", {
  id: uuid("id").primaryKey().notNull(),
  operationId: uuid("operation_id").notNull().references(() => paymentOperations.id, { onDelete: "restrict" }),
  actorUserId: uuid("actor_user_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  eventType: varchar("event_type", { length: 50 }).notNull(),
  evidenceChannel: varchar("evidence_channel", { length: 20 }).notNull(),
  ticketReference: varchar("ticket_reference", { length: 64 }).notNull(),
  recordedAt: timestamp("recorded_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  operationIdx: index("midtrans_compensation_case_events_operation_idx").on(table.operationId, table.recordedAt)
}));

export const midtransRefundBankConfirmations = pgTable("midtrans_refund_bank_confirmations", {
  operationId: uuid("operation_id").primaryKey().notNull().references(() => paymentOperations.id, { onDelete: "restrict" }),
  providerReference: varchar("provider_reference", { length: 255 }).notNull(),
  refundKey: varchar("refund_key", { length: 80 }).notNull(),
  refundAmount: numeric("refund_amount", { precision: 14, scale: 2 }).notNull(),
  bankConfirmedAt: timestamp("bank_confirmed_at", { withTimezone: true }).notNull(),
  observedAt: timestamp("observed_at", { withTimezone: true }).defaultNow().notNull(),
  source: varchar("source", { length: 40 }).default("midtrans_get_status").notNull()
}, (table) => ({
  providerIdx: index("midtrans_refund_bank_confirmations_provider_idx").on(table.providerReference)
}));

export const courses = pgTable("courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  level: varchar("level", { length: 80 }).notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  summary: text("summary").notNull(),
  description: text("description"),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  imageUrl: text("image_url"),
  trackKey: varchar("track_key", { length: 120 }),
  fieldReadiness: boolean("field_readiness").default(false).notNull(),
  relatedExpeditionId: uuid("related_expedition_id"),
  relatedCampaignId: uuid("related_campaign_id"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("courses_slug_idx").on(table.slug),
  statusIdx: index("courses_status_idx").on(table.status)
}));

export const courseLessons = pgTable("course_lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  position: integer("position").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  body: text("body"),
  isPreview: boolean("is_preview").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("course_lessons_course_slug_idx").on(table.courseId, table.slug),
  courseIdx: index("course_lessons_course_idx").on(table.courseId)
}));

export const courseEnrollments = pgTable("course_enrollments", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  status: enrollmentStatus("status").default("active").notNull(),
  enrolledAt: timestamp("enrolled_at", { withTimezone: true }).defaultNow().notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  metadata: jsonb("metadata")
}, (table) => ({
  userCourseIdx: uniqueIndex("course_enrollments_user_course_idx").on(table.userId, table.courseId),
  userIdx: index("course_enrollments_user_idx").on(table.userId),
  courseIdx: index("course_enrollments_course_idx").on(table.courseId)
}));

export const userSavedCourses = pgTable("user_saved_courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  savedAt: timestamp("saved_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: index("user_saved_courses_user_idx").on(table.userId),
  courseIdx: index("user_saved_courses_course_idx").on(table.courseId),
  userCourseIdx: uniqueIndex("user_saved_courses_unique_idx").on(table.userId, table.courseId)
}));

export const lessonProgress = pgTable("lesson_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  enrollmentId: uuid("enrollment_id").notNull().references(() => courseEnrollments.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id").notNull().references(() => courseLessons.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("not_started").notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  score: integer("score"),
  metadata: jsonb("metadata")
}, (table) => ({
  enrollmentLessonIdx: uniqueIndex("lesson_progress_enrollment_lesson_idx").on(table.enrollmentId, table.lessonId),
  enrollmentIdx: index("lesson_progress_enrollment_idx").on(table.enrollmentId)
}));

export const courseAssessments = pgTable("course_assessments", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  passingScore: integer("passing_score").default(80).notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("course_assessments_course_slug_idx").on(table.courseId, table.slug),
  statusIdx: index("course_assessments_status_idx").on(table.courseId, table.status)
}));

export const assessmentQuestions = pgTable("assessment_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  assessmentId: uuid("assessment_id").notNull().references(() => courseAssessments.id, { onDelete: "cascade" }),
  questionText: text("question_text").notNull(),
  position: integer("position").notNull(),
  points: integer("points").default(1).notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  assessmentIdx: index("assessment_questions_assessment_idx").on(table.assessmentId),
  assessmentPositionIdx: uniqueIndex("assessment_questions_position_idx").on(table.assessmentId, table.position)
}));

export const assessmentChoices = pgTable("assessment_choices", {
  id: uuid("id").defaultRandom().primaryKey(),
  questionId: uuid("question_id").notNull().references(() => assessmentQuestions.id, { onDelete: "cascade" }),
  choiceText: text("choice_text").notNull(),
  isCorrect: boolean("is_correct").default(false).notNull(),
  position: integer("position").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  questionIdx: index("assessment_choices_question_idx").on(table.questionId),
  questionPositionIdx: uniqueIndex("assessment_choices_position_idx").on(table.questionId, table.position)
}));

export const assessmentAttempts = pgTable("assessment_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  assessmentId: uuid("assessment_id").notNull().references(() => courseAssessments.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  score: integer("score").notNull(),
  status: varchar("status", { length: 80 }).notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow().notNull(),
  metadata: jsonb("metadata")
}, (table) => ({
  assessmentUserIdx: uniqueIndex("assessment_attempts_assessment_user_idx").on(table.assessmentId, table.userId),
  userIdx: index("assessment_attempts_user_idx").on(table.userId)
}));

export const courseCertificates = pgTable("course_certificates", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  enrollmentId: uuid("enrollment_id").references(() => courseEnrollments.id, { onDelete: "set null" }),
  certificateNumber: varchar("certificate_number", { length: 120 }).notNull(),
  publicSlug: varchar("public_slug", { length: 180 }).notNull(),
  issuedAt: timestamp("issued_at", { withTimezone: true }).defaultNow().notNull(),
  metadata: jsonb("metadata")
}, (table) => ({
  certificateIdx: uniqueIndex("course_certificates_number_idx").on(table.certificateNumber),
  publicSlugIdx: uniqueIndex("course_certificates_public_slug_idx").on(table.publicSlug),
  userCourseIdx: uniqueIndex("course_certificates_user_course_idx").on(table.userId, table.courseId)
}));

export const impactPassports = pgTable("impact_passports", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  passportNumber: varchar("passport_number", { length: 32 }).notNull(),
  publicSlug: varchar("public_slug", { length: 180 }).notNull(),
  visibility: varchar("visibility", { length: 40 }).default("private").notNull(),
  story: text("story"),
  shareToken: varchar("share_token", { length: 160 }),
  shareExpiresAt: timestamp("share_expires_at", { withTimezone: true }),
  shareAccessHash: text("share_access_hash"),
  categoryVisibility: jsonb("category_visibility"),
  evidenceConsent: varchar("evidence_consent", { length: 40 }).default("show_evidence").notNull(),
  shareUpdatedAt: timestamp("share_updated_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userIdx: uniqueIndex("impact_passports_user_idx").on(table.userId),
  numberIdx: uniqueIndex("impact_passports_number_idx").on(table.passportNumber),
  slugIdx: uniqueIndex("impact_passports_public_slug_idx").on(table.publicSlug)
}));

export const impactPassportItems = pgTable("impact_passport_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  passportId: uuid("passport_id").notNull().references(() => impactPassports.id, { onDelete: "cascade" }),
  sourceType: varchar("source_type", { length: 80 }),
  sourceId: uuid("source_id"),
  itemType: varchar("item_type", { length: 80 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  description: text("description"),
  evidenceUrl: text("evidence_url"),
  occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull(),
  metadata: jsonb("metadata")
}, (table) => ({
  passportIdx: index("impact_passport_items_passport_idx").on(table.passportId),
  sourceIdx: uniqueIndex("impact_passport_items_source_idx").on(table.passportId, table.sourceType, table.sourceId)
}));

export const communityChapters = pgTable("community_chapters", {
  id: uuid("id").defaultRandom().primaryKey(),
  createdByUserId: uuid("created_by_user_id").references(() => users.id, { onDelete: "set null" }),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull(),
  region: varchar("region", { length: 160 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  imageUrl: text("image_url"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("community_chapters_slug_idx").on(table.slug),
  statusIdx: index("community_chapters_status_idx").on(table.status)
}));

export const communityChapterMemberships = pgTable("community_chapter_memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  chapterId: uuid("chapter_id").notNull().references(() => communityChapters.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 80 }).default("member").notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  chapterUserIdx: uniqueIndex("community_chapter_members_unique_idx").on(table.chapterId, table.userId),
  userIdx: index("community_chapter_members_user_idx").on(table.userId),
  statusIdx: index("community_chapter_members_status_idx").on(table.status)
}));

export const communityPosts = pgTable("community_posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorUserId: uuid("author_user_id").references(() => users.id, { onDelete: "set null" }),
  chapterId: uuid("chapter_id").references(() => communityChapters.id, { onDelete: "set null" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  eventId: uuid("event_id"),
  challengeId: uuid("challenge_id"),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  body: text("body").notNull(),
  postType: varchar("post_type", { length: 80 }).default("story").notNull(),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  mediaUrl: text("media_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  hiddenAt: timestamp("hidden_at", { withTimezone: true }),
  hiddenByUserId: uuid("hidden_by_user_id").references(() => users.id, { onDelete: "set null" }),
  moderationReason: text("moderation_reason"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("community_posts_slug_idx").on(table.slug),
  authorIdx: index("community_posts_author_idx").on(table.authorUserId),
  chapterIdx: index("community_posts_chapter_idx").on(table.chapterId),
  statusIdx: index("community_posts_status_idx").on(table.status, table.hiddenAt, table.deletedAt)
}));

export const communityEvents = pgTable("community_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorUserId: uuid("author_user_id").references(() => users.id, { onDelete: "set null" }),
  chapterId: uuid("chapter_id").references(() => communityChapters.id, { onDelete: "set null" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  expeditionId: uuid("expedition_id").references(() => expeditions.id, { onDelete: "set null" }),
  impactSiteId: uuid("impact_site_id").references(() => impactSites.id, { onDelete: "set null" }),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  eventType: varchar("event_type", { length: 80 }).default("volunteer").notNull(),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  location: varchar("location", { length: 220 }).notNull(),
  capacity: integer("capacity").default(40).notNull(),
  waitlistEnabled: boolean("waitlist_enabled").default(true).notNull(),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  hiddenAt: timestamp("hidden_at", { withTimezone: true }),
  hiddenByUserId: uuid("hidden_by_user_id").references(() => users.id, { onDelete: "set null" }),
  moderationReason: text("moderation_reason"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("community_events_slug_idx").on(table.slug),
  authorIdx: index("community_events_author_idx").on(table.authorUserId),
  chapterIdx: index("community_events_chapter_idx").on(table.chapterId),
  startsAtIdx: index("community_events_starts_at_idx").on(table.startsAt),
  statusIdx: index("community_events_status_idx").on(table.status, table.hiddenAt, table.deletedAt)
}));

export const communityEventRegistrations = pgTable("community_event_registrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: uuid("event_id").notNull().references(() => communityEvents.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("registered").notNull(),
  registeredAt: timestamp("registered_at", { withTimezone: true }).defaultNow().notNull(),
  checkedInAt: timestamp("checked_in_at", { withTimezone: true }),
  attendanceHours: numeric("attendance_hours", { precision: 8, scale: 2 }).default("0").notNull(),
  notes: text("notes"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  eventUserIdx: uniqueIndex("community_event_registrations_unique_idx").on(table.eventId, table.userId),
  eventStatusIdx: index("community_event_registrations_status_idx").on(table.eventId, table.status),
  userIdx: index("community_event_registrations_user_idx").on(table.userId)
}));

export const communityChallenges = pgTable("community_challenges", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorUserId: uuid("author_user_id").references(() => users.id, { onDelete: "set null" }),
  chapterId: uuid("chapter_id").references(() => communityChapters.id, { onDelete: "set null" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  courseId: uuid("course_id").references(() => courses.id, { onDelete: "set null" }),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  challengeType: varchar("challenge_type", { length: 80 }).default("volunteer").notNull(),
  status: varchar("status", { length: 80 }).default("open").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  goalMetric: varchar("goal_metric", { length: 120 }).default("actions").notNull(),
  goalTarget: integer("goal_target").default(1).notNull(),
  unit: varchar("unit", { length: 80 }).default("actions").notNull(),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  hiddenAt: timestamp("hidden_at", { withTimezone: true }),
  hiddenByUserId: uuid("hidden_by_user_id").references(() => users.id, { onDelete: "set null" }),
  moderationReason: text("moderation_reason"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("community_challenges_slug_idx").on(table.slug),
  authorIdx: index("community_challenges_author_idx").on(table.authorUserId),
  chapterIdx: index("community_challenges_chapter_idx").on(table.chapterId),
  statusIdx: index("community_challenges_status_idx").on(table.status, table.hiddenAt, table.deletedAt)
}));

export const communityChallengeParticipations = pgTable("community_challenge_participations", {
  id: uuid("id").defaultRandom().primaryKey(),
  challengeId: uuid("challenge_id").notNull().references(() => communityChallenges.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  progressTotal: integer("progress_total").default(0).notNull(),
  joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow().notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  challengeUserIdx: uniqueIndex("community_challenge_participations_unique_idx").on(table.challengeId, table.userId),
  challengeStatusIdx: index("community_challenge_participations_status_idx").on(table.challengeId, table.status),
  userIdx: index("community_challenge_participations_user_idx").on(table.userId)
}));

export const communityChallengeProgress = pgTable("community_challenge_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  participationId: uuid("participation_id").notNull().references(() => communityChallengeParticipations.id, { onDelete: "cascade" }),
  challengeId: uuid("challenge_id").notNull().references(() => communityChallenges.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  amount: integer("amount").default(1).notNull(),
  note: text("note"),
  evidenceUrl: text("evidence_url"),
  metadata: jsonb("metadata"),
  loggedAt: timestamp("logged_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  participationIdx: index("community_challenge_progress_participation_idx").on(table.participationId),
  challengeIdx: index("community_challenge_progress_challenge_idx").on(table.challengeId),
  userIdx: index("community_challenge_progress_user_idx").on(table.userId)
}));

export const communityComments = pgTable("community_comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  targetType: varchar("target_type", { length: 40 }).notNull(),
  targetId: uuid("target_id").notNull(),
  parentCommentId: uuid("parent_comment_id"),
  authorUserId: uuid("author_user_id").references(() => users.id, { onDelete: "set null" }),
  body: text("body").notNull(),
  status: varchar("status", { length: 80 }).default("published").notNull(),
  hiddenAt: timestamp("hidden_at", { withTimezone: true }),
  hiddenByUserId: uuid("hidden_by_user_id").references(() => users.id, { onDelete: "set null" }),
  moderationReason: text("moderation_reason"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  targetIdx: index("community_comments_target_idx").on(table.targetType, table.targetId),
  parentIdx: index("community_comments_parent_idx").on(table.parentCommentId),
  authorIdx: index("community_comments_author_idx").on(table.authorUserId),
  statusIdx: index("community_comments_status_idx").on(table.status, table.hiddenAt, table.deletedAt)
}));

export const communityReactions = pgTable("community_reactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  targetType: varchar("target_type", { length: 40 }).notNull(),
  targetId: uuid("target_id").notNull(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  reactionType: varchar("reaction_type", { length: 40 }).default("celebrate").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userTargetIdx: uniqueIndex("community_reactions_unique_idx").on(table.userId, table.targetType, table.targetId),
  targetIdx: index("community_reactions_target_idx").on(table.targetType, table.targetId)
}));

export const communityReports = pgTable("community_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  targetType: varchar("target_type", { length: 40 }).notNull(),
  targetId: uuid("target_id").notNull(),
  reporterUserId: uuid("reporter_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  reason: varchar("reason", { length: 120 }).notNull(),
  detail: text("detail"),
  status: varchar("status", { length: 80 }).default("open").notNull(),
  reviewedByUserId: uuid("reviewed_by_user_id").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  actionTaken: varchar("action_taken", { length: 120 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  reporterTargetIdx: uniqueIndex("community_reports_unique_idx").on(table.reporterUserId, table.targetType, table.targetId),
  targetIdx: index("community_reports_target_idx").on(table.targetType, table.targetId),
  statusIdx: index("community_reports_status_idx").on(table.status)
}));

export const communityScoreEvents = pgTable("community_score_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sourceType: varchar("source_type", { length: 80 }).notNull(),
  sourceId: uuid("source_id").notNull(),
  score: integer("score").notNull(),
  reason: varchar("reason", { length: 160 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  userSourceIdx: uniqueIndex("community_score_events_unique_idx").on(table.userId, table.sourceType, table.sourceId),
  userIdx: index("community_score_events_user_idx").on(table.userId),
  sourceIdx: index("community_score_events_source_idx").on(table.sourceType, table.sourceId)
}));

export const corporateAccounts = pgTable("corporate_accounts", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 180 }).notNull(),
  logoUrl: text("logo_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("corporate_accounts_slug_idx").on(table.slug)
}));

export const corporatePrograms = pgTable("corporate_programs", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  budgetAmount: numeric("budget_amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  status: varchar("status", { length: 80 }).default("active").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  slugIdx: uniqueIndex("corporate_programs_slug_idx").on(table.slug),
  accountIdx: index("corporate_programs_account_idx").on(table.corporateAccountId),
  accountFk: foreignKey({
    name: "corporate_programs_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateProgramBudgets = pgTable("corporate_program_budgets", {
  id: uuid("id").defaultRandom().primaryKey(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  category: varchar("category", { length: 120 }).notNull(),
  allocatedAmount: numeric("allocated_amount", { precision: 14, scale: 2 }).notNull(),
  spentAmount: numeric("spent_amount", { precision: 14, scale: 2 }).default("0").notNull(),
  metadata: jsonb("metadata")
}, (table) => ({
  programCategoryIdx: uniqueIndex("corporate_program_budgets_category_idx").on(table.programId, table.category)
}));

export const corporateEmployees = pgTable("corporate_employees", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  email: varchar("email", { length: 255 }).notNull(),
  name: varchar("name", { length: 160 }).notNull(),
  department: varchar("department", { length: 120 }),
  role: varchar("role", { length: 120 }).default("member").notNull(),
  status: varchar("status", { length: 80 }).default("invited").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  accountEmailIdx: uniqueIndex("corporate_employees_account_email_idx").on(table.corporateAccountId, table.email),
  accountIdx: index("corporate_employees_account_idx").on(table.corporateAccountId),
  accountFk: foreignKey({
    name: "corporate_employees_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateEmployeeInvites = pgTable("corporate_employee_invites", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  employeeId: uuid("employee_id").notNull().references(() => corporateEmployees.id, { onDelete: "cascade" }),
  invitedByUserId: uuid("invited_by_user_id").references(() => users.id, { onDelete: "set null" }),
  acceptedByUserId: uuid("accepted_by_user_id").references(() => users.id, { onDelete: "set null" }),
  email: varchar("email", { length: 255 }).notNull(),
  token: varchar("token", { length: 160 }).notNull(),
  permission: varchar("permission", { length: 120 }).notNull(),
  status: varchar("status", { length: 80 }).default("pending").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  acceptedAt: timestamp("accepted_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  tokenIdx: uniqueIndex("corporate_employee_invites_token_idx").on(table.token),
  employeeStatusIdx: index("corporate_employee_invites_employee_status_idx").on(table.employeeId, table.status),
  accountIdx: index("corporate_employee_invites_account_idx").on(table.corporateAccountId),
  accountFk: foreignKey({
    name: "corporate_employee_invites_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateEmployeeEvents = pgTable("corporate_employee_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  createdByUserId: uuid("created_by_user_id").references(() => users.id, { onDelete: "set null" }),
  title: varchar("title", { length: 220 }).notNull(),
  eventType: varchar("event_type", { length: 80 }).default("volunteer").notNull(),
  status: varchar("status", { length: 80 }).default("draft").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  location: varchar("location", { length: 220 }),
  capacity: integer("capacity").default(40).notNull(),
  waitlistEnabled: boolean("waitlist_enabled").default(true).notNull(),
  description: text("description"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  accountIdx: index("corporate_employee_events_account_idx").on(table.corporateAccountId),
  programIdx: index("corporate_employee_events_program_idx").on(table.programId),
  startsAtIdx: index("corporate_employee_events_starts_at_idx").on(table.startsAt),
  statusIdx: index("corporate_employee_events_status_idx").on(table.status),
  accountFk: foreignKey({
    name: "corporate_employee_events_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateEmployeeEventRegistrations = pgTable("corporate_employee_event_registrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: uuid("event_id").notNull().references(() => corporateEmployeeEvents.id, { onDelete: "cascade" }),
  employeeId: uuid("employee_id").notNull().references(() => corporateEmployees.id, { onDelete: "cascade" }),
  registeredByUserId: uuid("registered_by_user_id").references(() => users.id, { onDelete: "set null" }),
  status: varchar("status", { length: 80 }).default("registered").notNull(),
  checkedInAt: timestamp("checked_in_at", { withTimezone: true }),
  attendanceHours: numeric("attendance_hours", { precision: 8, scale: 2 }).default("0").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  eventEmployeeIdx: uniqueIndex("corporate_event_registrations_event_employee_idx").on(table.eventId, table.employeeId),
  eventStatusIdx: index("corporate_event_registrations_event_status_idx").on(table.eventId, table.status),
  employeeIdx: index("corporate_event_registrations_employee_idx").on(table.employeeId)
}));

export const corporateContributions = pgTable("corporate_contributions", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id),
  createdByUserId: uuid("created_by_user_id").references(() => users.id, { onDelete: "set null" }),
  referenceCode: varchar("reference_code", { length: 160 }).notNull(),
  contributionType: varchar("contribution_type", { length: 80 }).default("csr").notNull(),
  amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD").notNull(),
  status: varchar("status", { length: 80 }).default("committed").notNull(),
  countsTowardCampaignGoal: boolean("counts_toward_campaign_goal").default(false).notNull(),
  contributionDate: timestamp("contribution_date", { withTimezone: true }).defaultNow().notNull(),
  notes: text("notes"),
  metadata: jsonb("metadata"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  referenceIdx: uniqueIndex("corporate_contributions_reference_idx").on(table.referenceCode),
  programCampaignTypeIdx: uniqueIndex("corporate_contributions_program_campaign_type_idx").on(table.programId, table.campaignId, table.contributionType),
  accountIdx: index("corporate_contributions_account_idx").on(table.corporateAccountId),
  programIdx: index("corporate_contributions_program_idx").on(table.programId),
  campaignIdx: index("corporate_contributions_campaign_idx").on(table.campaignId),
  statusIdx: index("corporate_contributions_status_idx").on(table.status),
  accountFk: foreignKey({
    name: "corporate_contributions_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));



export const corporateIntegrations = pgTable("corporate_integrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  integrationType: varchar("integration_type", { length: 80 }).notNull(),
  providerName: varchar("provider_name", { length: 160 }).notNull(),
  owner: varchar("owner", { length: 160 }).notNull(),
  status: varchar("status", { length: 80 }).default("not_configured").notNull(),
  nextAction: varchar("next_action", { length: 240 }).notNull(),
  lastSyncAt: timestamp("last_sync_at", { withTimezone: true }),
  metadata: jsonb("metadata"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  accountProviderIdx: uniqueIndex("corporate_integrations_account_provider_idx").on(table.corporateAccountId, table.integrationType, table.providerName),
  accountIdx: index("corporate_integrations_account_idx").on(table.corporateAccountId),
  statusIdx: index("corporate_integrations_status_idx").on(table.status),
  accountFk: foreignKey({
    name: "corporate_integrations_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateSecuritySettings = pgTable("corporate_security_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  mfaRequired: boolean("mfa_required").default(false).notNull(),
  exportLoggingEnabled: boolean("export_logging_enabled").default(true).notNull(),
  sessionHistoryEnabled: boolean("session_history_enabled").default(false).notNull(),
  retentionPolicyDays: integer("retention_policy_days"),
  domainRestrictionEnabled: boolean("domain_restriction_enabled").default(false).notNull(),
  allowedEmailDomains: text("allowed_email_domains"),
  updatedByUserId: uuid("updated_by_user_id").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  accountIdx: uniqueIndex("corporate_security_settings_account_idx").on(table.corporateAccountId),
  accountFk: foreignKey({
    name: "corporate_security_settings_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const corporateProjectPortfolio = pgTable("corporate_project_portfolio", {
  id: uuid("id").defaultRandom().primaryKey(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id),
  allocationAmount: numeric("allocation_amount", { precision: 14, scale: 2 }).notNull(),
  status: varchar("status", { length: 80 }).default("funded").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  programCampaignIdx: uniqueIndex("corporate_project_portfolio_unique_idx").on(table.programId, table.campaignId)
}));

export const corporateEvidenceCenter = pgTable("corporate_evidence_center", {
  id: uuid("id").defaultRandom().primaryKey(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  evidenceId: uuid("evidence_id").notNull().references(() => projectEvidence.id, { onDelete: "cascade" }),
  visibility: varchar("visibility", { length: 80 }).default("internal").notNull(),
  addedAt: timestamp("added_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  programEvidenceIdx: uniqueIndex("corporate_evidence_center_unique_idx").on(table.programId, table.evidenceId)
}));

export const corporateReportExports = pgTable("corporate_report_exports", {
  id: uuid("id").defaultRandom().primaryKey(),
  programId: uuid("program_id").notNull().references(() => corporatePrograms.id, { onDelete: "cascade" }),
  requestedByUserId: uuid("requested_by_user_id").references(() => users.id, { onDelete: "set null" }),
  approvedByUserId: uuid("approved_by_user_id").references(() => users.id, { onDelete: "set null" }),
  exportCode: varchar("export_code", { length: 120 }).notNull(),
  reportType: varchar("report_type", { length: 80 }).default("esg").notNull(),
  exportFormat: varchar("export_format", { length: 80 }).default("pdf").notNull(),
  artifactVersion: integer("artifact_version").default(1).notNull(),
  status: varchar("status", { length: 80 }).default("queued").notNull(),
  fileUrl: text("file_url"),
  previewUrl: text("preview_url"),
  evidenceBundleUrl: text("evidence_bundle_url"),
  publicSlug: varchar("public_slug", { length: 180 }),
  scheduledFor: timestamp("scheduled_for", { withTimezone: true }),
  generatedAt: timestamp("generated_at", { withTimezone: true }),
  approvedAt: timestamp("approved_at", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  artifactManifest: jsonb("artifact_manifest"),
  metadata: jsonb("metadata"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  exportCodeIdx: uniqueIndex("corporate_report_exports_code_idx").on(table.exportCode),
  publicSlugIdx: uniqueIndex("corporate_report_exports_public_slug_idx").on(table.publicSlug),
  programIdx: index("corporate_report_exports_program_idx").on(table.programId),
  scheduleIdx: index("corporate_report_exports_schedule_idx").on(table.status, table.scheduledFor)
}));

export const corporatePermissions = pgTable("corporate_permissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  corporateAccountId: uuid("corporate_account_id").notNull(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  permission: varchar("permission", { length: 120 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  permissionIdx: uniqueIndex("corporate_permissions_unique_idx").on(table.corporateAccountId, table.userId, table.permission),
  accountFk: foreignKey({
    name: "corporate_permissions_account_fk",
    columns: [table.corporateAccountId],
    foreignColumns: [corporateAccounts.id]
  }).onDelete("cascade")
}));

export const emailLogs = pgTable("email_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  recipientEmail: varchar("recipient_email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 220 }).notNull(),
  template: varchar("template", { length: 120 }).notNull(),
  status: varchar("status", { length: 80 }).default("queued").notNull(),
  payload: jsonb("payload"),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  // Null for synchronous transactional email deliveries. Non-null for outbox jobs.
  deliveryKey: varchar("delivery_key", { length: 180 }),
  attemptCount: integer("attempt_count").default(0).notNull(),
  nextRetryAt: timestamp("next_retry_at", { withTimezone: true }),
  claimedUntil: timestamp("claimed_until", { withTimezone: true }),
  providerMessageId: varchar("provider_message_id", { length: 255 }),
  providerEventType: varchar("provider_event_type", { length: 80 }),
  providerEventAt: timestamp("provider_event_at", { withTimezone: true }),
  deliveryError: varchar("delivery_error", { length: 120 }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}, (table) => ({
  recipientIdx: index("email_logs_recipient_idx").on(table.recipientEmail),
  userIdx: index("email_logs_user_idx").on(table.userId),
  deliveryKeyIdx: uniqueIndex("email_logs_delivery_key_idx").on(table.deliveryKey),
  providerMessageIdx: index("email_logs_provider_message_idx").on(table.providerMessageId),
  outboxQueueIdx: index("email_logs_outbox_queue_idx").on(table.template, table.status, table.nextRetryAt)
}));

/** Signed Resend delivery event journal (no email addresses or raw provider payload). */
export const resendWebhookEvents = pgTable("resend_webhook_events", {
  eventId: varchar("event_id", { length: 256 }).primaryKey(),
  providerMessageId: varchar("provider_message_id", { length: 255 }).notNull(),
  eventType: varchar("event_type", { length: 80 }).notNull(),
  eventAt: timestamp("event_at", { withTimezone: true }).notNull(),
  receivedAt: timestamp("received_at", { withTimezone: true }).defaultNow().notNull(),
  appliedAt: timestamp("applied_at", { withTimezone: true })
}, (table) => ({
  providerIdx: index("resend_webhook_events_provider_idx").on(table.providerMessageId, table.eventAt),
  retentionIdx: index("resend_webhook_events_retention_idx").on(table.receivedAt)
}));

export const adminAuditLogs = pgTable("admin_audit_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action", { length: 160 }).notNull(),
  entityType: varchar("entity_type", { length: 120 }).notNull(),
  entityId: uuid("entity_id"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});

/** One durable heartbeat per authenticated hourly scheduler endpoint. */
export const workerHeartbeats = pgTable("worker_heartbeats", {
  workerName: varchar("worker_name", { length: 80 }).primaryKey(),
  runId: uuid("run_id").notNull(),
  lastStartedAt: timestamp("last_started_at", { withTimezone: true }).notNull(),
  lastFinishedAt: timestamp("last_finished_at", { withTimezone: true }),
  lastSucceededAt: timestamp("last_succeeded_at", { withTimezone: true }),
  lastFailedAt: timestamp("last_failed_at", { withTimezone: true }),
  lastStatus: varchar("last_status", { length: 16 }).notNull(),
  consecutiveFailures: integer("consecutive_failures").default(0).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export type WebsiteCopy = Record<string, { id: string; en: string }>;
export const websiteContent = pgTable("website_content", {
  id: uuid("id").defaultRandom().primaryKey(),
  page: varchar("page", {length:80}).notNull(),
  revision: integer("revision").notNull(),
  published: boolean("published").default(false).notNull(),
  content: jsonb("content").$type<WebsiteCopy>().notNull(),
  authorId: uuid("author_id").references(()=>users.id,{onDelete:"set null"}),
  createdAt: timestamp("created_at",{withTimezone:true}).defaultNow().notNull()
}, table=>({version:uniqueIndex("website_content_page_revision_key").on(table.page,table.revision)}));
