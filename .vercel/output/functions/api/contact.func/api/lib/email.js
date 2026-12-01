"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class EmailService {
    constructor() {
        this.transporter = null;
        if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
            this.transporter = nodemailer_1.default.createTransport({
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: {
                    user: process.env.GMAIL_USER,
                    pass: process.env.GMAIL_APP_PASSWORD,
                },
            });
        }
    }
    async sendContactEmail(formData) {
        if (!this.transporter) {
            console.log('📧 Contact form submission (Gmail not configured):');
            console.log(`From: ${formData.name} <${formData.email}>`);
            console.log(`Message: ${formData.message}`);
            return;
        }
        const mailOptions = {
            from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
            to: 'lupitaaimee@gmail.com',
            replyTo: formData.email,
            subject: `Portfolio Contact: Message from ${formData.name}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e40af;">New Portfolio Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; font-weight: bold; width: 80px;">Name:</td>
              <td style="padding: 8px;">${formData.name}</td>
            </tr>
            <tr style="background: #f8fafc;">
              <td style="padding: 8px; font-weight: bold;">Email:</td>
              <td style="padding: 8px;"><a href="mailto:${formData.email}">${formData.email}</a></td>
            </tr>
          </table>
          <h3 style="color: #334155; margin-top: 20px;">Message:</h3>
          <div style="background: #f8fafc; padding: 16px; border-left: 4px solid #1e40af; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap;">${formData.message}</p>
          </div>
          <hr style="margin-top: 24px; border: none; border-top: 1px solid #e2e8f0;">
          <p style="color: #94a3b8; font-size: 12px;">Sent from your portfolio contact form</p>
        </div>
      `,
            text: `New message from ${formData.name} (${formData.email}):\n\n${formData.message}`,
        };
        try {
            await this.transporter.sendMail(mailOptions);
            console.log('✅ Contact email sent');
        }
        catch (error) {
            console.error('❌ Failed to send email:', error.message);
            throw new Error('Failed to send email. Please try again later.');
        }
    }
}
exports.emailService = new EmailService();
//# sourceMappingURL=email.js.map