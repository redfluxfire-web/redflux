import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, company, phone, email, propertyType, scope, notes, estimatorData } = req.body;
    
    let htmlContent = `
      <h2>New Engineering Quote Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Company:</strong> ${company || 'N/A'}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Property Type:</strong> ${propertyType}</p>
      <p><strong>Execution Scope:</strong> ${scope}</p>
      <p><strong>Notes:</strong> ${notes || 'None'}</p>
    `;

    if (estimatorData && estimatorData.calculated) {
       htmlContent += `
        <h3>Estimator Specs</h3>
        <p><strong>Pump:</strong> ${estimatorData.calculated.lpm || 2280} LPM</p>
        <p><strong>Loops:</strong> ${estimatorData.calculated.loops || 2}</p>
        <p><strong>Hydrants:</strong> ${estimatorData.calculated.hydrants || 4}</p>
       `;
    }

    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'redflux.fire@gmail.com',
      subject: `Quote Request from ${name}`,
      html: htmlContent
    });

    res.status(200).json(data);
  } catch (error) {
    console.error('Error sending quote email:', error);
    res.status(500).json({ error: error.message });
  }
}
