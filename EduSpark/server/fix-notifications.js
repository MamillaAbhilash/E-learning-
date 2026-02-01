const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function fixNotifications() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eduspark', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Find all users
    const users = await User.find({});

    console.log(`Found ${users.length} users total`);

    for (const user of users) {
      console.log(`User ${user.email}: notifications = ${JSON.stringify(user.notifications)}, type = ${typeof user.notifications}`);
      if (!Array.isArray(user.notifications)) {
        console.log(`Fixing user ${user.email}: notifications = ${user.notifications}`);
        user.notifications = [];
        await user.save();
        console.log(`Fixed user ${user.email}`);
      }
    }

    console.log('All users fixed');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing notifications:', error);
    process.exit(1);
  }
}

fixNotifications();
