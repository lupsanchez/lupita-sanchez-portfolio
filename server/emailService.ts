import nodemailer from 'nodemailer';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

class EmailService {
  private transporter: nodemailer.Transporter | null = null;

  constructor() {
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      this.transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      // Verify connection on startup
      this.transporter.verify((error, success) => {
        if (error) {
          console.error('❌ Gmail SMTP connection failed:', error.message);
          console.error('   Check that GMAIL_USER and GMAIL_APP_PASSWORD are correct.');
        } else {
          console.log('✅ Gmail SMTP connection verified — email is ready to send.');
        }
      });
    } else {
      console.warn('⚠️  GMAIL_USER or GMAIL_APP_PASSWORD not set — emails will not be sent.');
    }
  }

  async sendContactEmail(formData: ContactFormData): Promise<void> {
    if (!this.transporter) {
      console.log('📧 Contact form submission (Gmail not configured):');
      console.log(`From: ${formData.name} <${formData.email}>`);
      console.log(`Message: ${formData.message}`);
      throw new Error('Email service is not configured. Please contact the administrator.');
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.GMAIL_USER;
    if (!toEmail) {
      throw new Error('Email recipient is not configured. Please contact the administrator.');
    }

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: toEmail,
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
      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Contact email sent. Message ID:', info.messageId);
      console.log('   Accepted:', info.accepted);
      console.log('   Rejected:', info.rejected);
    } catch (error: any) {
      console.error('❌ Failed to send email:', error.message);
      throw new Error('Failed to send email. Please try again later.');
    }
  }
}

export const emailService = new EmailService();
