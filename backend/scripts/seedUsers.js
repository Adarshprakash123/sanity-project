import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import User from '../models/User.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    // Check if users already exist
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    const existingUser = await User.findOne({ email: 'user@example.com' });

    if (existingAdmin) {
      console.log('Admin user already exists');
    } else {
      const admin = new User({
        email: 'admin@example.com',
        password: 'admin123',
        role: 'ADMIN'
      });
      await admin.save();
      console.log('Admin user created: admin@example.com / admin123');
    }

    if (existingUser) {
      console.log('Regular user already exists');
    } else {
      const user = new User({
        email: 'user@example.com',
        password: 'user123',
        role: 'USER'
      });
      await user.save();
      console.log('Regular user created: user@example.com / user123');
    }

    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();

