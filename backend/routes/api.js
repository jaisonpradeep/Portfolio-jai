const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Message = require('../models/Message');

// @route   GET /api/skills
// @desc    Get all skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching skills', error: err.message });
  }
});

// @route   GET /api/projects
// @desc    Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching projects', error: err.message });
  }
});

// @route   POST /api/contact
// @desc    Receive contact form submission, save to database, and send email via SMTP
router.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please include Name, Email, and Message.' });
  }

  try {
    // 1. Save to Database
    const newMessage = new Message({ name, email, subject, message });
    const savedMessage = await newMessage.save();

    // 2. Setup Nodemailer and Email Dispatch
    let mailSent = false;
    let emailError = null;

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_PORT === '465',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const mailOptions = {
          from: `"${name}" <${process.env.SMTP_USER}>`, // Send on behalf of user through authenticated user
          replyTo: email,
          to: process.env.EMAIL_TO || process.env.SMTP_USER,
          subject: `Portfolio Contact Form: ${subject || 'New Message'}`,
          html: `
            <h3>New Message from Portfolio Website</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || 'None'}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: #f4f4f4; padding: 15px; border-radius: 5px;">${message}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
        mailSent = true;
      } catch (err) {
        console.error('SMTP Mail Transmission Error:', err);
        emailError = err.message;
      }
    } else {
      console.warn('SMTP Credentials missing from configuration. Message saved to Database only.');
    }

    res.status(201).json({
      success: true,
      message: mailSent 
        ? 'Message sent successfully!' 
        : 'Message saved in database (SMTP notification skipped due to missing credentials).',
      data: savedMessage,
      mailSent,
      emailError
    });

  } catch (err) {
    console.error('Contact Endpoint Error:', err);
    res.status(500).json({ message: 'Server Error processing contact request', error: err.message });
  }
});

module.exports = router;
