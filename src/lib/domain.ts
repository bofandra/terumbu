import {
  buildDefaultExpeditionMarketplaceMetadata,
  normalizeExpeditionMarketplaceMetadata,
  type ExpeditionMarketplaceMetadata
} from "@/lib/expedition-marketplace";

export type ImpactStatData = {
  label: string;
  value: string;
  tone: "coral" | "kelp" | "ocean" | "sand";
};

export function campaignAcceptsDonations(
  status: string, endsAt: Date | null, raised: number, goal: number, now = new Date()
) {
  return status === "published" && (!endsAt || endsAt > now) && raised < goal;
}

export type CampaignCardData = {
  acceptsDonations?: boolean;
  impactTarget?: number;
  slug: string;
  title: string;
  category: string;
  region: string;
  summary: string;
  imageUrl: string | null;
  raised: number;
  goal: number;
  currency: string;
  donors: number;
  daysLeft: number;
  impact: string;
  partner: string;
  verification: string;
};

export type ExpeditionCardData = {
  matchingDepartureId?: string | null;
  requestedParticipants?: number;
  slug: string;
  title: string;
  region: string;
  duration: string;
  price: number;
  currency: string;
  availabilityLabel: string;
  imageUrl: string | null;
  summary: string;
  marketplace: ExpeditionMarketplaceMetadata;
  nextDepartureStartsAt: Date | null;
};

export type ImpactSiteData = {
  id: string;
  name: string;
  type: string;
  region: string;
  campaignSlug: string | null;
  campaignTitle: string | null;
  progress: number;
  latitude: number;
  longitude: number;
  verification: string;
  evidenceCount: number;
  verifiedEvidenceCount: number;
  pendingEvidenceCount: number;
  latestSurvey: string | null;
  latestEvidence: EvidenceSourceData | null;
  beforeAfter: {
    before: EvidenceSourceData | null;
    after: EvidenceSourceData | null;
  } | null;
  monitoringHistory: MonitoringHistoryItem[];
  evidence: EvidenceSourceData[];
};

export type EvidenceSourceData = {
  id: string;
  code: string;
  title: string;
  evidenceType: string;
  fileUrl: string;
  verificationStatus: string;
  stage: string;
  stageLabel: string;
  surveyDate: string | null;
  observation: string | null;
  metricLabel: string | null;
  metricValue: string | null;
  createdAt: Date;
  verifiedAt: Date | null;
  sourceHref: string;
};

export type MonitoringHistoryItem = {
  id: string;
  label: string;
  date: string;
  status: string;
  summary: string;
  evidenceHref: string;
};

export type PartnerLogoData = {
  name: string;
  slug: string;
  type: string;
  logoUrl: string | null;
  href: string | null;
};

export type PassportPreviewData = {
  displayName: string;
  initials: string;
  levelLabel: string;
  xp: number;
  xpTarget: number;
  stats: Array<{
    label: string;
    value: string;
  }>;
  latestActivity: {
    title: string;
    description: string;
  } | null;
  href: string;
  ctaLabel?: string;
};

type CampaignRow = {
  slug: string;
  title: string;
  category: string;
  region: string;
  summary: string;
  imageUrl: string | null;
  raisedAmount: string | number;
  goalAmount: string | number;
  currency: string;
  donorCount: number;
  impactUnit: string;
  impactTarget: number;
  impactUnitCost?: string | number | null;
  endsAt: Date | null;
  partner: string;
  verification: string;
};

type ExpeditionRow = {
  slug: string;
  title: string;
  region: string;
  durationDays: number;
  basePrice: string | number;
  currency: string;
  imageUrl: string | null;
  summary: string;
  metadata?: unknown;
  nextDepartureStartsAt?: Date | null;
};

export function toNumber(value: string | number | null | undefined) {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(value ?? 0);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function getMetadataNumber(metadata: unknown, key: string, fallback = 0) {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    return fallback;
  }

  const value = (metadata as Record<string, unknown>)[key];

  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function getMetadataString(metadata: unknown, key: string) {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    return null;
  }

  const value = (metadata as Record<string, unknown>)[key];

  return typeof value === "string" ? value : null;
}

export function getMetadataNumberOrString(metadata: unknown, key: string) {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    return null;
  }

  const value = (metadata as Record<string, unknown>)[key];

  if (typeof value === "number" && Number.isFinite(value)) {
    return value.toLocaleString("id-ID");
  }

  return typeof value === "string" ? value : null;
}

export function evidenceStage(metadata: unknown, evidenceType: string) {
  const explicitStage = getMetadataString(metadata, "stage") ?? getMetadataString(metadata, "captureStage");

  if (explicitStage) {
    return explicitStage;
  }

  const normalized = evidenceType.toLowerCase();

  if (normalized.includes("before")) {
    return "before";
  }

  if (normalized.includes("after")) {
    return "after";
  }

  if (normalized.includes("monitor")) {
    return "monitoring";
  }

  return "evidence";
}

export function evidenceStageLabel(stage: string) {
  const labels: Record<string, string> = {
    before: "Before",
    after: "After",
    monitoring: "Monitoring",
    survey: "Survey",
    report: "Report",
    evidence: "Activity"
  };

  return labels[stage] ?? stage.replaceAll("_", " ");
}

export function evidenceAnchorId(code: string) {
  return `evidence-${code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export function evidenceSourceHref(campaignSlug: string | null | undefined, code: string) {
  return campaignSlug ? `/campaigns/${campaignSlug}#${evidenceAnchorId(code)}` : null;
}

export function daysUntil(value: Date | null, now = new Date()) {
  if (!value) {
    return 0;
  }

  const days = Math.ceil((value.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  return Math.max(0, days);
}

export function verificationLabel(value: string | null | undefined) {
  const labels: Record<string, string> = {
    basic: "Basic verified",
    document: "Document verified",
    field: "Field verified"
  };

  return labels[value ?? ""] ?? "Verified";
}

export function initialsForName(value: string) {
  const initials = value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return initials || "OH";
}

export function toCampaignCard(row: CampaignRow, now = new Date()): CampaignCardData {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    region: row.region,
    summary: row.summary,
    imageUrl: row.imageUrl,
    raised: toNumber(row.raisedAmount),
    goal: toNumber(row.goalAmount),
    currency: row.currency,
    donors: row.donorCount,
    daysLeft: daysUntil(row.endsAt, now),
    impact: `${row.impactTarget.toLocaleString("id-ID")} ${row.impactUnit} target`,
    partner: row.partner,
    verification: verificationLabel(row.verification)
  };
}

export function suggestedDonationAmounts(goal: number, currency = "USD") {
  const baseline = Math.max(1, goal);
  const normalizedCurrency = currency.toUpperCase();
  const amounts = [0.0002, 0.0005, 0.001].map((multiplier) => {
    const amount = baseline * multiplier;
    const step = normalizedCurrency === "IDR" ? (amount >= 1_000_000 ? 100_000 : 50_000) : amount >= 1_000 ? 100 : 10;

    return Math.max(step, Math.round(amount / step) * step);
  });

  return Array.from(new Set(amounts));
}

export function toExpeditionCard(row: ExpeditionRow, availabilityLabel = "Departure schedule pending"): ExpeditionCardData {
  const marketplace = normalizeExpeditionMarketplaceMetadata(
    row.metadata,
    buildDefaultExpeditionMarketplaceMetadata({
      region: row.region,
      title: row.title,
      summary: row.summary,
      durationDays: row.durationDays
    })
  );

  return {
    slug: row.slug,
    title: row.title,
    region: row.region,
    duration: `${row.durationDays} days / ${Math.max(0, row.durationDays - 1)} nights`,
    price: toNumber(row.basePrice),
    currency: row.currency,
    availabilityLabel,
    imageUrl: row.imageUrl,
    summary: row.summary,
    marketplace,
    nextDepartureStartsAt: row.nextDepartureStartsAt ?? null
  };
}
