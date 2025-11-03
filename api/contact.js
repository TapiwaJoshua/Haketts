// Serverless function for contact form
// Vercel deployment

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Please fill in all required fields.' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    // Import nodemailer dynamically
    const nodemailer = require('nodemailer');

    // Create transporter with Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Use STARTTLS
      auth: {
        user: process.env.EMAIL_USER || 'info.haketts@gmail.com',
        pass: process.env.EMAIL_PASSWORD // Gmail App Password from environment variable
      }
    });

    // Email content
    const mailOptions = {
      from: `"Haketts Website" <${process.env.EMAIL_USER || 'info.haketts@gmail.com'}>`,
      to: 'info.haketts@gmail.com',
      replyTo: `${name} <${email}>`,
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1a1a1a; color: white; padding: 20px; text-align: center;">
            <h2>New Contact Form Submission</h2>
            <p>Haketts Investments Limited</p>
          </div>
          <div style="background-color: #f9f9f9; padding: 20px; margin-top: 20px;">
            <div style="margin-bottom: 15px;">
              <strong style="color: #555;">Name:</strong>
              <div style="margin-top: 5px;">${name}</div>
            </div>
            <div style="margin-bottom: 15px;">
              <strong style="color: #555;">Email:</strong>
              <div style="margin-top: 5px;">${email}</div>
            </div>
            <div style="margin-bottom: 15px;">
              <strong style="color: #555;">Subject:</strong>
              <div style="margin-top: 5px;">${subject}</div>
            </div>
            <div style="margin-bottom: 15px;">
              <strong style="color: #555;">Message:</strong>
              <div style="margin-top: 5px; white-space: pre-wrap;">${message}</div>
            </div>
          </div>
        </div>
      `,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Return success response (form expects "OK")
    return res.status(200).send('OK');

  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ 
      error: 'Oops! Something went wrong. Please try again later.',
      details: error.message 
    });
  }
}
