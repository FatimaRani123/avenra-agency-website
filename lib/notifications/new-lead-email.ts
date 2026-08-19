import "server-only";

import type { LeadNotificationPayload } from "@/types/lead";

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };

    return entities[character];
  });
}

function formatReceivedAt(value: string | Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function renderNewLeadEmail(lead: LeadNotificationPayload, dashboardUrl: string) {
  const data = {
    dashboardUrl: escapeHtml(dashboardUrl),
    name: escapeHtml(lead.name),
    email: escapeHtml(lead.email),
    company: escapeHtml(lead.company),
    service: escapeHtml(lead.service),
    budget: escapeHtml(lead.budget),
    timeline: escapeHtml(lead.timeline),
    message: escapeHtml(lead.message).replace(/\n/g, "<br />"),
    receivedAt: escapeHtml(formatReceivedAt(lead.createdAt)),
  };

  return {
    html: `
      <!doctype html>
      <html lang="en">
        <body style="margin:0;padding:32px 16px;background:#f3f4ef;font-family:Arial,sans-serif;color:#f8f6ee">
          <main style="max-width:600px;margin:0 auto;padding:40px;border-radius:18px;background:#0f1f24">
            <p style="margin:0 0 18px;color:#d7ff60;font-size:11px;font-weight:700;letter-spacing:1.6px">AVENRA — NEW LEAD</p>
            <h1 style="margin:0 0 18px;color:#f8f6ee;font-size:32px;line-height:1.08">A new project brief just arrived.</h1>
            <p style="margin:0 0 24px;color:#d7ddd6;font-size:16px;line-height:1.65"><strong>${data.name}</strong> from <strong>${data.company}</strong> wants to discuss ${data.service.toLowerCase()}.</p>
            <section style="padding:16px 20px;border-radius:12px;background:#173138;color:#eaf0ea;font-size:14px;line-height:1.6">
              <p style="margin:4px 0"><strong>Email:</strong> <a href="mailto:${data.email}" style="color:#d7ff60">${data.email}</a></p>
              <p style="margin:4px 0"><strong>Budget:</strong> ${data.budget}</p>
              <p style="margin:4px 0"><strong>Timeline:</strong> ${data.timeline}</p>
              <p style="margin:4px 0"><strong>Received:</strong> ${data.receivedAt} UTC</p>
            </section>
            <hr style="margin:28px 0;border:0;border-top:1px solid #355058" />
            <p style="margin:0 0 10px;color:#d7ff60;font-size:10px;font-weight:700;letter-spacing:1.3px">THE OUTCOME THEY WANT</p>
            <p style="margin:0 0 28px;color:#f8f6ee;font-size:16px;line-height:1.7">${data.message}</p>
            <a href="${data.dashboardUrl}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#d7ff60;color:#0f1f24;font-size:14px;font-weight:700;text-decoration:none">Open lead dashboard →</a>
          </main>
        </body>
      </html>
    `,
    text: [
      "AVENRA — NEW LEAD",
      `A new project brief just arrived from ${lead.name} at ${lead.company}.`,
      `Email: ${lead.email}`,
      `Service: ${lead.service}`,
      `Budget: ${lead.budget}`,
      `Timeline: ${lead.timeline}`,
      `Received: ${formatReceivedAt(lead.createdAt)} UTC`,
      "",
      "THE OUTCOME THEY WANT",
      lead.message,
      "",
      `Open dashboard: ${dashboardUrl}`,
    ].join("\n"),
  };
}
