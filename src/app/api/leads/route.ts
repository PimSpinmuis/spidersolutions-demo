import { NextResponse } from "next/server";
import { z } from "zod";

import { serviceTypeValues, site } from "@/config/site";
import { getResend } from "@/lib/resend";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Naam mag niet leeg zijn")
    .min(2, "Naam moet minimaal 2 tekens bevatten")
    .max(80, "Naam mag maximaal 80 tekens bevatten"),
  email: z
    .string()
    .trim()
    .min(1, "E-mailadres mag niet leeg zijn")
    .email("Vul een geldig e-mailadres in")
    .max(120, "E-mailadres mag maximaal 120 tekens bevatten"),
  phone: z
    .string()
    .trim()
    .min(1, "Telefoonnummer mag niet leeg zijn")
    .min(8, "Vul een telefoonnummer van minimaal 8 tekens in")
    .max(24, "Telefoonnummer mag maximaal 24 tekens bevatten"),
  postalCode: z
    .string()
    .trim()
    .min(1, "Postcode mag niet leeg zijn")
    .regex(
      /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/,
      "Vul een geldige postcode in, bijvoorbeeld 3011 AA",
    ),
  serviceType: z
    .string()
    .trim()
    .min(1, "Kies waarmee we kunnen helpen")
    .refine(
      (value) =>
        serviceTypeValues.includes(
          value as (typeof serviceTypeValues)[number],
        ),
      "Kies een geldig type klus",
    ),
  message: z
    .string()
    .trim()
    .min(1, "Bericht mag niet leeg zijn")
    .min(10, "Beschrijf het probleem in minimaal 10 tekens")
    .max(1200, "Bericht mag maximaal 1200 tekens bevatten"),
});

type LeadPayload = z.infer<typeof leadSchema>;

function requiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getFromEmail() {
  return process.env.LEAD_FROM_EMAIL || site.fromEmail;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function serviceLabel(value: string) {
  return (
    site.serviceTypes.find((service) => service.value === value)?.label ?? value
  );
}

function leadNotificationText(lead: LeadPayload) {
  return `Nieuwe aanvraag via de website:

Naam: ${lead.name}
Telefoon: ${lead.phone}
E-mail: ${lead.email}
Postcode: ${lead.postalCode.toUpperCase()}
Dienst: ${serviceLabel(lead.serviceType)}

Bericht:
${lead.message}

Actie:
Bel deze persoon zo snel mogelijk. Sneller reageren = grotere kans op de klus.`;
}

function leadNotificationHtml(lead: LeadPayload) {
  const safePhone = escapeHtml(lead.phone);
  const safeEmail = escapeHtml(lead.email);
  const safePostalCode = escapeHtml(lead.postalCode.toUpperCase());
  const safeService = escapeHtml(serviceLabel(lead.serviceType));
  const safeName = escapeHtml(lead.name);
  const safeMessage = escapeHtml(lead.message).replaceAll("\n", "<br />");

  return `
    <div style="margin:0;background:#f8fafc;padding:20px;font-family:Arial,sans-serif;color:#172033;line-height:1.55">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
        <div style="background:#dc2626;color:#ffffff;padding:18px 20px">
          <p style="margin:0 0 4px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em">Nieuwe aanvraag via de website</p>
          <h1 style="margin:0;font-size:24px;line-height:1.2">Direct bellen</h1>
        </div>
        <div style="padding:20px">
          <table style="border-collapse:collapse;width:100%;font-size:16px">
            <tr>
              <td style="padding:8px 0;font-weight:700;color:#475569;width:112px">Naam:</td>
              <td style="padding:8px 0">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-weight:700;color:#475569">Telefoon:</td>
              <td style="padding:8px 0"><a href="tel:${safePhone}" style="color:#0f766e;font-weight:700;text-decoration:none">${safePhone}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-weight:700;color:#475569">E-mail:</td>
              <td style="padding:8px 0"><a href="mailto:${safeEmail}" style="color:#0f766e;text-decoration:none">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-weight:700;color:#475569">Postcode:</td>
              <td style="padding:8px 0">${safePostalCode}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-weight:700;color:#475569">Dienst:</td>
              <td style="padding:8px 0">${safeService}</td>
            </tr>
          </table>

          <h2 style="margin:20px 0 8px;font-size:16px">Bericht:</h2>
          <div style="border-left:4px solid #0f766e;background:#f0fdfa;padding:12px 14px;border-radius:6px;font-size:16px">${safeMessage}</div>

          <h2 style="margin:20px 0 8px;font-size:16px">Actie:</h2>
          <p style="margin:0 0 18px;font-size:16px">Bel deze persoon zo snel mogelijk. Sneller reageren = grotere kans op de klus.</p>

          <a href="tel:${safePhone}" style="display:block;background:#dc2626;color:#ffffff;text-align:center;text-decoration:none;border-radius:6px;padding:14px 16px;font-size:17px;font-weight:700">Bel nu ${safePhone}</a>
        </div>
      </div>
      <p style="max-width:560px;margin:14px auto 0;color:#64748b;font-size:12px;text-align:center">Verstuurd door ${escapeHtml(site.name)}</p>
    </div>
  `;
}

function confirmationHtml(lead: LeadPayload) {
  return `
    <div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6">
      <h1 style="font-size:22px;margin:0 0 12px">Bedankt voor uw aanvraag</h1>
      <p>Beste ${escapeHtml(lead.name)},</p>
      <p>We hebben uw aanvraag voor ${escapeHtml(serviceLabel(lead.serviceType).toLowerCase())} ontvangen. Een loodgieter uit ons team neemt zo snel mogelijk contact met u op via ${escapeHtml(lead.phone)}.</p>
      <p>Heeft u directe waterschade of een gevaarlijke situatie? Bel ons dan direct via ${escapeHtml(site.phone)}.</p>
      <p>Met vriendelijke groet,<br />${escapeHtml(site.name)}</p>
    </div>
  `;
}

type NotificationResult = {
  name: string;
  result: PromiseSettledResult<unknown>;
};

function logFailedNotifications(results: NotificationResult[], leadId?: string) {
  for (const { name, result } of results) {
    if (result.status === "rejected") {
      console.error(`${name} failed for lead notification.`, {
        leadId,
        reason: result.reason,
      });
    }
  }
}

type EmailSendResult = {
  data?: unknown;
  error?: unknown;
};

type SendEmailArgs = {
  label: string;
  send: () => Promise<EmailSendResult>;
  to: string;
  subject: string;
  leadId?: string;
};

async function sendLoggedEmail({
  label,
  send,
  to,
  subject,
  leadId,
}: SendEmailArgs) {
  console.info(`${label} send started.`, {
    leadId,
    to,
    subject,
  });

  const response = await send();

  console.info(`${label} Resend response.`, {
    leadId,
    to,
    subject,
    data: response.data,
    error: response.error,
  });

  if (response.error) {
    console.error(`${label} Resend error.`, {
      leadId,
      to,
      subject,
      error: response.error,
    });

    throw response.error;
  }

  return response;
}

async function triggerMakeWebhook(
  lead: LeadPayload,
  webhookUrl: string,
  leadId?: string,
) {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      leadId,
      source: site.name,
      serviceLabel: serviceLabel(lead.serviceType),
      lead,
    }),
  });

  if (!response.ok) {
    throw new Error(`Make.com webhook failed with status ${response.status}`);
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Ongeldige JSON payload." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Controleer de ingevulde velden.",
        issues: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const lead = parsed.data;
  const normalizedPostalCode = lead.postalCode
    .replace(/\s/g, "")
    .toUpperCase()
    .replace(/^(.{4})(.{2})$/, "$1 $2");

  try {
    const supabase = getSupabaseAdmin();
    const resend = getResend();
    const leadReceiverEmail = requiredEnv("LEAD_RECEIVER_EMAIL");
    const makeWebhookUrl = requiredEnv("MAKE_WEBHOOK_URL");
    const fromEmail = getFromEmail();

    const { data, error } = await supabase
      .from("leads")
      .insert({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        postal_code: normalizedPostalCode,
        service_type: lead.serviceType,
        message: lead.message,
        source: site.name,
      })
      .select("id")
      .single();

    if (error) {
      throw error;
    }

    const leadId =
      data && typeof data === "object" && "id" in data
        ? String(data.id)
        : undefined;

    const leadForNotifications = {
      ...lead,
      postalCode: normalizedPostalCode,
    };

    const [leadNotificationResult, confirmationEmailResult, makeWebhookResult] =
      await Promise.allSettled([
        sendLoggedEmail({
          label: "Client notification email",
          to: leadReceiverEmail,
          subject: "🚨 Nieuwe aanvraag – direct bellen",
          leadId,
          send: () =>
            resend.emails.send({
              from: fromEmail,
              to: leadReceiverEmail,
              replyTo: lead.email,
              subject: "🚨 Nieuwe aanvraag – direct bellen",
              text: leadNotificationText(leadForNotifications),
              html: leadNotificationHtml(leadForNotifications),
            }),
        }),
        sendLoggedEmail({
          label: "Lead confirmation email",
          to: lead.email,
          subject: `Uw aanvraag bij ${site.name}`,
          leadId,
          send: () =>
            resend.emails.send({
              from: fromEmail,
              to: lead.email,
              subject: `Uw aanvraag bij ${site.name}`,
              html: confirmationHtml(leadForNotifications),
            }),
        }),
        triggerMakeWebhook(leadForNotifications, makeWebhookUrl, leadId),
      ]);

    const confirmationEmailSent =
      confirmationEmailResult.status === "fulfilled" &&
      !confirmationEmailResult.value.error;

    if (!confirmationEmailSent) {
      console.error("Lead confirmation email was not sent.", {
        leadId,
        to: lead.email,
        result: confirmationEmailResult,
        likelyCause: fromEmail.includes("@resend.dev")
          ? "Resend resend.dev sender can only send test emails to verified recipients. Use a verified domain sender for production customer emails."
          : undefined,
      });
    }

    if (fromEmail.includes("@resend.dev")) {
      console.warn("Resend production sender warning.", {
        leadId,
        from: fromEmail,
        note: "The resend.dev sender is for testing. Resend requires a verified domain sender to email arbitrary customer recipients in production.",
      });
    }

    logFailedNotifications(
      [
        {
          name: "Resend lead notification email",
          result: leadNotificationResult,
        },
        { name: "Resend confirmation email", result: confirmationEmailResult },
        { name: "Make.com webhook", result: makeWebhookResult },
      ],
      leadId,
    );

    return NextResponse.json(
      {
        ok: true,
        leadId,
        ...(process.env.NODE_ENV !== "production"
          ? { confirmationEmailSent }
          : {}),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Lead submission failed.", error);

    return NextResponse.json(
      { error: "De aanvraag kon niet worden verwerkt." },
      { status: 500 },
    );
  }
}
