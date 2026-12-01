"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const zod_1 = require("zod");
const email_1 = require("./lib/email");
const contactFormSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Name is required").max(100, "Name too long"),
    email: zod_1.z.string().email("Invalid email address").max(100, "Email too long"),
    message: zod_1.z.string().min(1, "Message is required").max(1000, "Message too long")
});
async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const contactData = contactFormSchema.parse(req.body);
            await email_1.emailService.sendContactEmail(contactData);
            return res.status(200).json({ success: true, message: "Email sent successfully" });
        }
        catch (error) {
            console.error(`Error sending contact email: ${error}`);
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({
                    error: "Invalid form data",
                    details: error.errors
                });
            }
            return res.status(500).json({ error: "Failed to send email" });
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=contact.js.map