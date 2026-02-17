const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const FROM_ADDRESS = process.env.EMAIL_FROM_ADDRESS || "hello@laceygreggmehojah.com";
const FROM_NAME = process.env.EMAIL_FROM_NAME || "Lacey Gregg-Mehojah";

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
}

export async function sendEmail(params: SendEmailParams): Promise<{ id: string }> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from || `${FROM_NAME} <${FROM_ADDRESS}>`,
      to: Array.isArray(params.to) ? params.to : [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Email send failed: ${error}`);
  }

  return response.json();
}

export async function sendWelcomeEmail(email: string, name?: string): Promise<void> {
  const greeting = name ? `Dear ${name}` : "Welcome";

  await sendEmail({
    to: email,
    subject: "Welcome - Healing & Art Insights from Lacey Gregg-Mehojah",
    html: `
      <div style="background-color: #000000; color: #FFFFFF; font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #C0C0C0; font-family: Georgia, serif; font-weight: 300; font-size: 28px; margin-bottom: 24px;">
          ${greeting},
        </h1>
        <p style="line-height: 1.8; color: #D4D4D4; font-size: 16px;">
          Thank you for joining my community. I'm Lacey Gregg-Mehojah, a female artist-therapist
          exploring trauma, justice, technology, and transformation through my creative practice.
        </p>
        <p style="line-height: 1.8; color: #D4D4D4; font-size: 16px;">
          You'll receive insights about my artistic practice, reflections on healing through art,
          and updates about new work, classes, and limited edition prints.
        </p>
        <div style="border-top: 1px solid #333; margin-top: 32px; padding-top: 24px;">
          <p style="color: #C0C0C0; font-size: 14px; font-family: Georgia, serif;">
            Witnessing Through Paint
          </p>
          <p style="color: #737373; font-size: 12px;">
            &copy; ${new Date().getFullYear()} Lacey Gregg-Mehojah. All rights reserved.
          </p>
        </div>
      </div>
    `,
    text: `${greeting},\n\nThank you for joining my community. I'm Lacey Gregg-Mehojah, a female artist-therapist exploring trauma, justice, technology, and transformation through my creative practice.\n\nYou'll receive insights about my artistic practice, reflections on healing through art, and updates about new work, classes, and limited edition prints.\n\n- Lacey Gregg-Mehojah`,
  });
}

export async function sendCampaignEmail(
  recipients: string[],
  subject: string,
  html: string,
  text?: string
): Promise<void> {
  // Send in batches of 50 to avoid rate limits
  const batchSize = 50;
  for (let i = 0; i < recipients.length; i += batchSize) {
    const batch = recipients.slice(i, i + batchSize);
    await Promise.all(
      batch.map((email) =>
        sendEmail({ to: email, subject, html, text })
      )
    );
    // Small delay between batches
    if (i + batchSize < recipients.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

export async function sendOrderConfirmation(
  email: string,
  customerName: string,
  orderId: string,
  items: { name: string; price: number; quantity: number }[],
  total: number
): Promise<void> {
  const itemsHtml = items
    .map(
      (item) =>
        `<tr><td style="padding: 8px; color: #D4D4D4;">${item.name}</td><td style="padding: 8px; color: #D4D4D4;">x${item.quantity}</td><td style="padding: 8px; color: #D4D4D4; text-align: right;">$${item.price.toFixed(2)}</td></tr>`
    )
    .join("");

  await sendEmail({
    to: email,
    subject: `Order Confirmation - ${orderId}`,
    html: `
      <div style="background-color: #000000; color: #FFFFFF; font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #C0C0C0; font-family: Georgia, serif; font-weight: 300; font-size: 28px; margin-bottom: 24px;">
          Thank You, ${customerName}
        </h1>
        <p style="line-height: 1.8; color: #D4D4D4; font-size: 16px;">
          Your order has been confirmed. Here are your order details:
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
          <thead>
            <tr style="border-bottom: 1px solid #333;">
              <th style="padding: 8px; text-align: left; color: #C0C0C0;">Item</th>
              <th style="padding: 8px; text-align: left; color: #C0C0C0;">Qty</th>
              <th style="padding: 8px; text-align: right; color: #C0C0C0;">Price</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
          <tfoot>
            <tr style="border-top: 1px solid #333;">
              <td colspan="2" style="padding: 8px; color: #C0C0C0; font-weight: bold;">Total</td>
              <td style="padding: 8px; color: #C0C0C0; text-align: right; font-weight: bold;">$${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
        <p style="color: #737373; font-size: 14px;">Order ID: ${orderId}</p>
        <div style="border-top: 1px solid #333; margin-top: 32px; padding-top: 24px;">
          <p style="color: #C0C0C0; font-size: 14px; font-family: Georgia, serif;">Lacey Gregg-Mehojah</p>
        </div>
      </div>
    `,
  });
}
