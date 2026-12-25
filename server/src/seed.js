import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDb } from './config/db.js';
import { User } from './models/User.js';

async function seed() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'BloodConnect Admin';

  if (!email || !password) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env before seeding.');
  }
  if (password.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters.');
  }

  await connectDb();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    existing.role = 'admin';
    existing.name = name;
    if (!existing.phone) existing.phone = '0000000000';
    await existing.save();
    console.log(`Admin account updated: ${existing.email}`);
  } else {
    const hashed = await bcrypt.hash(password, 12);
    await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      phone: '0000000000',
      role: 'admin',
    });
    console.log(`Admin account created: ${email.toLowerCase()}`);
  }

  process.exit(0);
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
