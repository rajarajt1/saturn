const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Models
const Contact = require('../models/Contact');
const Internship = require('../models/Internship');
const Career = require('../models/Career');

// Auth Middleware
const auth = require('../middleware/auth');

// @route   POST /api/contact
// @desc    Submit a contact inquiry
// @access  Public
router.post('/contact', async (req, res) => {
  const { name, email, company, message, services } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide all required fields (name, email, message)' });
  }

  try {
    const newContact = new Contact({
      name,
      email,
      company,
      message,
      services
    });

    const contact = await newContact.save();
    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/internships
// @desc    Submit an internship application
// @access  Public
router.post('/internships', async (req, res) => {
  const { name, email, phone, program, college, resumeLink, coverLetter } = req.body;

  if (!name || !email || !phone || !program) {
    return res.status(400).json({ error: 'Please provide all required fields (name, email, phone, program)' });
  }

  try {
    const newInternship = new Internship({
      name,
      email,
      phone,
      program,
      college,
      resumeLink,
      coverLetter
    });

    const internship = await newInternship.save();
    res.status(201).json({ success: true, data: internship });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/careers
// @desc    Submit a career application
// @access  Public
router.post('/careers', async (req, res) => {
  const { name, email, phone, role, experienceYears, resumeLink, portfolioLink, message } = req.body;

  if (!name || !email || !phone || !role || experienceYears === undefined || !resumeLink) {
    return res.status(400).json({ error: 'Please provide all required fields (name, email, phone, role, experienceYears, resumeLink)' });
  }

  try {
    const newCareer = new Career({
      name,
      email,
      phone,
      role,
      experienceYears: Number(experienceYears),
      resumeLink,
      portfolioLink,
      message
    });

    const career = await newCareer.save();
    res.status(201).json({ success: true, data: career });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/admin/login
// @desc    Admin login & get token
// @access  Public
router.post('/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Please enter all fields' });
  }

  // Validate credentials against environment variables
  if (
    username !== process.env.ADMIN_USERNAME ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  // Generate Token
  const payload = {
    admin: {
      username: username
    }
  };

  jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '24h' },
    (err, token) => {
      if (err) throw err;
      res.json({ success: true, token });
    }
  );
});

// @route   GET /api/admin/submissions
// @desc    Get all submissions (contacts, internships, careers)
// @access  Private
router.get('/admin/submissions', auth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    const internships = await Internship.find().sort({ createdAt: -1 });
    const careers = await Career.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        contacts,
        internships,
        careers
      }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/admin/submissions/:type/:id
// @desc    Delete a submission by type and id
// @access  Private
router.delete('/admin/submissions/:type/:id', auth, async (req, res) => {
  const { type, id } = req.params;

  try {
    let result;
    if (type === 'contacts') {
      result = await Contact.findByIdAndDelete(id);
    } else if (type === 'internships') {
      result = await Internship.findByIdAndDelete(id);
    } else if (type === 'careers') {
      result = await Career.findByIdAndDelete(id);
    } else {
      return res.status(400).json({ error: 'Invalid submission type' });
    }

    if (!result) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.json({ success: true, message: 'Submission deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
