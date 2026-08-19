import "server-only";

import { renderNewLeadEmail } from "@/lib/notifications/new-lead-email";
import { prisma } from "@/lib/prisma";
import { getResendClient } from "@/lib/resend";
import type { LeadNotificationPayload } from "@/types/lead";

export async function notifyNewLead(lead: LeadNotificationPayload) {
  const resend = getResendClient();
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_NOTIFICATION_TO;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!resend || !from || !to || !appUrl) {
    return { status: "skipped" as const };
  }

  const dashboardUrl = new URL("/dashboard", appUrl).toString();
  const email = renderNewLeadEmail(lead, dashboardUrl);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: `New Avenra brief — ${lead.name} at ${lead.company}`,
    ...email,
  });

  if (error) {
    const message = error.message.slice(0, 500);
    await prisma.lead.update({
      where: { id: lead.id },
      data: { notificationError: message },
    });

    throw new Error(`Resend could not deliver the new-lead email: ${message}`);
  }

  await prisma.lead.update({
    where: { id: lead.id },
    data: { notificationSentAt: new Date(), notificationError: null },
  });

  return { status: "sent" as const };
}
