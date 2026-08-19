export const LEAD_STATUSES = ["NEW", "IN_REVIEW", "QUALIFIED", "DECLINED"] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
export type LeadStatusFilter = LeadStatus | "ALL";

export const LEAD_STATUS_META: Record<LeadStatus, { label: string; tone: string }> = {
  NEW: { label: "New", tone: "new" },
  IN_REVIEW: { label: "In review", tone: "review" },
  QUALIFIED: { label: "Qualified", tone: "qualified" },
  DECLINED: { label: "Declined", tone: "declined" },
};

export type LeadListItem = {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
  notificationSentAt: string | null;
};

export type LeadNotificationPayload = {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  createdAt: string | Date;
};

export function isLeadStatus(value: string): value is LeadStatus {
  return LEAD_STATUSES.includes(value as LeadStatus);
}
