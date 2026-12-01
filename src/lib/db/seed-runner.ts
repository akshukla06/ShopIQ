import { seedDatabase } from './seed';

seedDatabase()
  .then(() => {
    console.log('Done executing seed script.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error running seed script:', err);
    process.exit(1);
  });
