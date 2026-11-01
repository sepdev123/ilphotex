import { testConnection, initDatabase } from '../config/database.js';

const setup = async () => {
  console.log('🔄 Initializing ILPHOTEX database...\n');

  // Test connection
  const connected = await testConnection();
  if (!connected) {
    console.error('\n❌ Could not connect to database. Please check your .env configuration.');
    process.exit(1);
  }

  // Initialize tables
  const initialized = await initDatabase();
  if (!initialized) {
    console.error('\n❌ Failed to initialize database tables.');
    process.exit(1);
  }

  console.log('\n✅ Database setup complete!');
  console.log('\nDefault admin credentials:');
  console.log('  Email: pacifiquesepa@gmail.com');
  console.log('  Password: Admin12345$');
  console.log('\n⚠️  Please change the default password after first login!');

  process.exit(0);
};

setup();
