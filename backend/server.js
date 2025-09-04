const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
// Load environment variables from a .env file
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoint for contact form
app.post('/api/contact', (req, res) => {
  const { name, email, institute, message } = req.body;

  if (!name || !email || !institute || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Create a transporter object using SMTP transport
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: parseInt(process.env.SMTP_PORT || '587', 10) === 465, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Setup email data
  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_USER}>`, // sender address
    to: process.env.RECIPIENT_EMAIL, // list of receivers
    replyTo: email,
    subject: `New Contact Form Submission from ${institute}`, // Subject line
    html: `
      <h2>New Inquiry from HVS Media Agency Website</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Institute:</strong> ${institute}</p>
      <hr>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `,
  };

  // Send mail with defined transport object
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).json({ error: 'Failed to send message. Please try again later.' });
    }
    console.log('Message sent: %s', info.messageId);
    res.status(200).json({ message: 'Message sent successfully!' });
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});