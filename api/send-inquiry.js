import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, phone, email, message } = req.body;
    
    const htmlContent = `
      <h2>New Engineering Inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong> ${message || 'None'}</p>
    `;

    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'redflux.fire@gmail.com',
      subject: `Inquiry from ${name}`,
      html: htmlContent
    });

    res.status(200).json(data);
  } catch (error) {
    console.error('Error sending inquiry email:', error);
    res.status(500).json({ error: error.message });
  }
}
