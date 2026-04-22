const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/projects', (req, res) => {
  res.json([
    { id: 1, name: 'Dhamnod', technology: 'MBBR Technology', location: 'Madhya Pradesh' },
    { id: 2, name: 'Thandla', technology: 'MBBR Technology', location: 'Madhya Pradesh' },
    { id: 3, name: 'Shamgarh', technology: 'SBR Technology', location: 'Madhya Pradesh' },
    { id: 4, name: 'Kukdeshwar', technology: 'Execution Phase', location: 'Madhya Pradesh' },
    { id: 5, name: 'Water Tank Construction', technology: 'Demo Project', location: 'Rewa, Madhya Pradesh' },
    { id: 6, name: 'Sewage Construction', technology: 'Demo Project', location: 'Indore, Madhya Pradesh' }
  ]);
});

app.get('/api/services', (req, res) => {
  res.json({
    consultancy: [
      'Feasibility Studies & DPR Preparation',
      'Technology Selection (SBR, MBBR, ASP, etc.)',
      'Hydraulic & Process Design',
      'Government Approvals & Compliance Support',
      'Tender Documentation & BOQ Preparation'
    ],
    turnkey: [
      'Civil + Mechanical + Electrical + Instrumentation Works',
      'End-to-End Project Management',
      'Installation & Commissioning',
      'Trial Runs & Performance Testing',
      'Operator Training & Handover'
    ]
  });
});

app.get('/api/technologies', (req, res) => {
  res.json([
    'SBR (Sequential Batch Reactor)',
    'MBBR (Moving Bed Biofilm Reactor)',
    'ASP (Activated Sludge Process)',
    'Hybrid Systems'
  ]);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Contact form submission:', { name, email, message });
  res.json({ success: true, message: 'Thank you for contacting us!' });
});

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
