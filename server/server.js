const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { connectDB, getDbMode } = require('./config/db');
const { jsonDb } = require('./config/dbStore');
const { errorHandler } = require('./middleware/errorMiddleware');
const Trainer = require('./models/Trainer');

// Load env vars
dotenv.config();

// Connect to database and seed trainers
connectDB().then(() => {
  seedTrainers();
});

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Mount routers
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/membership', require('./routes/membershipRoutes'));

// Basic health check route
app.get('/', (req, res) => {
  res.send('Gym Website API is running...');
});

// Seed data function for Trainers
const seedTrainers = async () => {
  try {
    const initialTrainers = [
      {
        name: 'Vikram Rathore',
        specialization: 'Strength & Conditioning',
        experience: 8,
        image: '/images/trainer1.jpg',
        rating: 4.9,
        socialLinks: { instagram: '@vikram_rathore', twitter: '@vikramr', facebook: 'vikram.rathore.strength' },
        bio: 'Former national weightlifter and strength coach. Specialist in powerlifting, muscle hypertrophy, and building core strength.',
      },
      {
        name: 'Anjali Sharma',
        specialization: 'Yoga & Pilates',
        experience: 6,
        image: '/images/trainer2.jpg',
        rating: 4.8,
        socialLinks: { instagram: '@anjali_yoga', twitter: '@anjalis', facebook: 'anjali.sharma.yoga' },
        bio: 'Certified yoga instructor from Rishikesh. Expert in Ashtanga Vinyasa, posture correction, meditation, and active flexibility.',
      },
      {
        name: 'Kabir Singh',
        specialization: 'CrossFit & HIIT',
        experience: 7,
        image: '/images/trainer3.jpg',
        rating: 4.9,
        socialLinks: { instagram: '@kabir_crossfit', twitter: '@kabirs', facebook: 'kabir.singh.fit' },
        bio: 'High-intensity circuit trainer and certified CrossFit L2 coach. Specialist in functional movements, agility, and cardiovascular conditioning.',
      },
      {
        name: 'Priya Patel',
        specialization: 'Boxing & Cardio',
        experience: 5,
        image: '/images/trainer4.jpg',
        rating: 4.7,
        socialLinks: { instagram: '@priya_boxfit', twitter: '@priyap', facebook: 'priya.patel.boxing' },
        bio: 'Professional boxing coach and national-level pugilist. Specialist in speed drills, heavy bag training, and high-energy cardiovascular burn.',
      },
    ];

    if (getDbMode()) {
      const trainers = jsonDb.find('trainers');
      if (trainers.length === 0) {
        console.log('Seeding local JSON trainers database...');
        jsonDb.saveAll('trainers', initialTrainers);
        console.log('Local trainers seeded successfully!');
      }
      return;
    }

    const trainerCount = await Trainer.countDocuments();
    if (trainerCount === 0) {
      console.log('Seeding MongoDB trainers database...');
      await Trainer.insertMany(initialTrainers);
      console.log('MongoDB trainers seeded successfully!');
    }
  } catch (error) {
    console.error(`Error seeding trainers: ${error.message}`);
  }
};

// Error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
