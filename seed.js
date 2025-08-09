require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const JobOpening = require('./models/JobOpening');
const HiringChallenge = require('./models/HiringChallenge');

const seed = async () => {
  await connectDB();

  await Admin.deleteMany({});
  await JobOpening.deleteMany({});
  await HiringChallenge.deleteMany({});

  const passwordHash = process.env.ADMIN_PASSWORD_HASH || '$2b$10$oef2f9S5A.6vdNT8gRYAo.sLh8XKZi3BE860KpSfWTtVQEgDxseOS';
  const admin = new Admin({ username: process.env.ADMIN_USERNAME || 'admin', passwordHash });
  await admin.save();

  await JobOpening.create({ companyName: 'Acme Corp', role: 'Frontend Engineer', description: 'Work on web apps', location: 'Remote', package: '10 LPA', logoUrl: 'https://via.placeholder.com/64' });
  await JobOpening.create({ companyName: 'Beta Labs', role: 'Backend Engineer', description: 'APIs and infra', location: 'Bengaluru', package: '12 LPA', logoUrl: 'https://via.placeholder.com/64' });

  await HiringChallenge.create({ name: 'Algo Sprint', companyName: 'Acme Corp', location: 'Remote', description: 'Data structures and algorithms challenge' });

  console.log('Seeded DB');
  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
