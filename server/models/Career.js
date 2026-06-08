const mongoose = require('mongoose');

const CareerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number']
  },
  role: {
    type: String,
    required: [true, 'Please specify the role you are applying for']
  },
  experienceYears: {
    type: Number,
    required: [true, 'Please add your years of experience']
  },
  resumeLink: {
    type: String,
    required: [true, 'Please add a link to your resume']
  },
  portfolioLink: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Career', CareerSchema);
