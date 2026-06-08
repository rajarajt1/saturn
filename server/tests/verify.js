const http = require('http');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Configure environment variables
dotenv.config();

// Define a test port
const TEST_PORT = 5001;
process.env.PORT = TEST_PORT;

// Import Express app & DB connection
const connectDB = require('../config/db');
const express = require('express');
const cors = require('cors');

// Recreate the server bootstrap locally for the test to avoid double listening
const runTests = async () => {
  console.log('🚀 Starting Saturn Integration Tests...');
  
  // 1. Establish database connection
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/saturn');
  console.log('✅ Connected to MongoDB test database.');

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', require('../routes/api'));

  const server = http.createServer(app);
  
  await new Promise((resolve) => server.listen(TEST_PORT, resolve));
  console.log(`✅ Test server running on port ${TEST_PORT}.`);

  const baseUrl = `http://localhost:${TEST_PORT}/api`;
  let adminToken = '';
  let dummyContactId = '';
  let dummyInternshipId = '';
  let dummyCareerId = '';

  try {
    // Test 1: Submit Contact Form
    console.log('\n--- Test 1: POST /api/contact ---');
    const contactRes = await fetch(`${baseUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Verification Bot',
        email: 'bot@saturn.tech',
        company: 'Saturn Labs',
        message: 'This is a programmatically generated verification message.',
        services: ['AI Integration', 'Cloud & DevOps']
      })
    });
    
    const contactData = await contactRes.json();
    if (contactRes.status === 201 && contactData.success) {
      console.log('✅ Contact form submission successful.');
      dummyContactId = contactData.data._id;
    } else {
      throw new Error(`Failed contact form. Status: ${contactRes.status}, Error: ${JSON.stringify(contactData)}`);
    }

    // Test 2: Submit Internship Form
    console.log('\n--- Test 2: POST /api/internships ---');
    const internshipRes = await fetch(`${baseUrl}/internships`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Academy Bot',
        email: 'studentbot@saturn.tech',
        phone: '+91 99999 88888',
        program: 'AI/ML training',
        college: 'Chennai Institute of AI',
        resumeLink: 'https://github.com/bot-profile',
        coverLetter: 'I want to study cognitive workflows.'
      })
    });
    
    const internshipData = await internshipRes.json();
    if (internshipRes.status === 201 && internshipData.success) {
      console.log('✅ Internship application submission successful.');
      dummyInternshipId = internshipData.data._id;
    } else {
      throw new Error(`Failed internship form. Status: ${internshipRes.status}`);
    }

    // Test 3: Submit Career Form
    console.log('\n--- Test 3: POST /api/careers ---');
    const careerRes = await fetch(`${baseUrl}/careers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Engineer Bot',
        email: 'devbot@saturn.tech',
        phone: '+91 88888 77777',
        role: 'AI Integration Engineer',
        experienceYears: 4,
        resumeLink: 'https://drive.google.com/resume-bot.pdf',
        portfolioLink: 'https://github.com/bot-projects',
        message: 'Ready to build MERN systems.'
      })
    });
    
    const careerData = await careerRes.json();
    if (careerRes.status === 201 && careerData.success) {
      console.log('✅ Career application submission successful.');
      dummyCareerId = careerData.data._id;
    } else {
      throw new Error(`Failed career form. Status: ${careerRes.status}`);
    }

    // Test 4: Admin Login
    console.log('\n--- Test 4: POST /api/admin/login ---');
    const loginRes = await fetch(`${baseUrl}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'saturn_admin_2026'
      })
    });

    const loginData = await loginRes.json();
    if (loginRes.status === 200 && loginData.success) {
      console.log('✅ Admin login successful. Token received.');
      adminToken = loginData.token;
    } else {
      throw new Error(`Failed admin login. Status: ${loginRes.status}, Error: ${loginData.error}`);
    }

    // Test 5: Get Secure Submissions
    console.log('\n--- Test 5: GET /api/admin/submissions (Secured) ---');
    const getSubRes = await fetch(`${baseUrl}/admin/submissions`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${adminToken}`
      }
    });

    const getSubData = await getSubRes.json();
    if (getSubRes.status === 200 && getSubData.success) {
      console.log('✅ Successfully retrieved submissions database list.');
      console.log(`📊 Stats: Contacts (${getSubData.data.contacts.length}), Internships (${getSubData.data.internships.length}), Careers (${getSubData.data.careers.length})`);
    } else {
      throw new Error(`Failed secure retrieve. Status: ${getSubRes.status}`);
    }

    // Test 6: Delete Submissions (Cleanup)
    console.log('\n--- Test 6: DELETE /api/admin/submissions/:type/:id (Secured) ---');
    const deleteContactRes = await fetch(`${baseUrl}/admin/submissions/contacts/${dummyContactId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const deleteContactData = await deleteContactRes.json();

    const deleteInternshipRes = await fetch(`${baseUrl}/admin/submissions/internships/${dummyInternshipId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });

    const deleteCareerRes = await fetch(`${baseUrl}/admin/submissions/careers/${dummyCareerId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });

    if (
      deleteContactRes.status === 200 && deleteContactData.success &&
      deleteInternshipRes.status === 200 && deleteCareerRes.status === 200
    ) {
      console.log('✅ Successfully deleted dummy test records from database (Cleanup complete).');
    } else {
      throw new Error('Failed to delete test records during database cleanup.');
    }

    console.log('\n🌟 Integration tests completed successfully! All endpoints verified. 🌟');
  } catch (error) {
    console.error(`\n❌ Test Verification Failure: ${error.message}`);
    process.exitCode = 1;
  } finally {
    // Close Server and Database connection
    console.log('\n🔌 Shutting down test server and disconnecting database...');
    await new Promise((resolve) => server.close(resolve));
    await mongoose.disconnect();
    console.log('👋 Done.');
  }
};

runTests();
