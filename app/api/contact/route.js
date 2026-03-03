import { Resend } from "resend";
import { google } from "googleapis";

const resend = new Resend(process.env.RESEND_API_KEY);
console.log(process.env.RESEND_API_KEY);

export async function POST(req) {
    try {
        const { name, email, message } = await req.json();

        // 1️⃣ Email to YOU
        await resend.emails.send({
            from: "Inside Law <onboarding@resend.dev>",
            to: ["teaminvestosafe@gmail.com"], // your email
            subject: "New Contact Form Submission",
            html: `
            <div style="background:#f4f6f9;padding:40px 20px;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">

                <div style="background:#0B1F3A;padding:20px 30px;color:white;">
                <h2 style="margin:0;font-size:20px;">New Website Inquiry</h2>
                </div>

                <div style="padding:30px;">
                <p style="margin-bottom:20px;font-size:14px;color:#555;">
                    You have received a new inquiry from your website contact form.
                </p>

                <div style="margin-bottom:15px;">
                    <strong>Name:</strong>
                    <p style="margin:5px 0;color:#333;">${name}</p>
                </div>

                <div style="margin-bottom:15px;">
                    <strong>Email:</strong>
                    <p style="margin:5px 0;color:#333;">${email}</p>
                </div>

                <div>
                    <strong>Message:</strong>
                    <div style="margin-top:8px;padding:15px;background:#f4f6f9;border-radius:8px;color:#333;">
                    ${message}
                    </div>
                </div>
                </div>

                <div style="background:#f4f6f9;padding:15px 30px;font-size:12px;color:#888;text-align:center;">
                Inside Law Service • Automated Notification
                </div>

            </div>
            </div>
            `
        });

        // 2️⃣ Confirmation Email to USER
        // 2️⃣ Confirmation Email (Demo Version - sent to you)
        await resend.emails.send({
            from: "Inside Law <onboarding@resend.dev>",
            to: ["teaminvestosafe@gmail.com"], // same as admin for demo
            subject: "Client Confirmation Email Preview",
            html: `
            <div style="background:#f4f6f9;padding:40px 20px;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.08);">

                <div style="background:#0B1F3A;padding:25px 30px;color:white;text-align:center;">
                <h2 style="margin:0;font-size:22px;">Inside Law Service</h2>
                <p style="margin:5px 0 0;font-size:14px;opacity:0.9;">
                    Thank you for reaching out
                </p>
                </div>

                <div style="padding:30px;">
                <p style="font-size:16px;color:#333;">
                    Hello <strong>${name}</strong>,
                </p>

                <p style="font-size:14px;color:#555;line-height:1.6;">
                    We have successfully received your inquiry. Our legal experts will review your request and get back to you within 24 hours.
                </p>

                <div style="margin:25px 0;padding:15px;background:#f4f6f9;border-radius:8px;">
                    <strong style="font-size:13px;color:#333;">Your Submitted Message:</strong>
                    <p style="margin-top:8px;font-size:14px;color:#555;">
                    ${message}
                    </p>
                </div>

                <div style="text-align:center;margin-top:30px;">
                    <a href="#" style="display:inline-block;padding:12px 25px;background:#0B1F3A;color:white;text-decoration:none;border-radius:6px;font-size:14px;">
                    Visit Our Website
                    </a>
                </div>
                </div>

                <div style="background:#f4f6f9;padding:15px 30px;font-size:12px;color:#888;text-align:center;">
                © ${new Date().getFullYear()} Inside Law Service. All rights reserved.
                </div>

            </div>
            </div>
            `
        });
        // GOOGLE SHEETS INTEGRATION
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_CLIENT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            },
            scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });

        const sheets = google.sheets({ version: "v4", auth });

        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: "Sheet1!A:D",
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [
                    [name, email, message, new Date().toLocaleString()],
                ],
            },
        });
        return Response.json({ success: true });
    } catch (error) {
        console.error(error);
        return Response.json({ success: false });
    }
}