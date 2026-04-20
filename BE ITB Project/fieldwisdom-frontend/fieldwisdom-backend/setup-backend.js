const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up FieldWisdom Backend...');

// Create directory structure
const directories = [
  'config',
  'controllers',
  'middleware',
  'models',
  'routes',
  'uploads',
  'scripts',
];

directories.forEach((dir) => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create package.json
const packageJson = {
  name: 'fieldwisdom-backend',
  version: '1.0.0',
  description: 'Backend for FieldWisdom AI Platform',
  main: 'server.js',
  scripts: {
    start: 'node server.js',
    dev: 'nodemon server.js',
    seed: 'node scripts/seedData.js',
    test: 'echo "Error: no test specified" && exit 1',
  },
  dependencies: {
    express: '^4.18.2',
    mongoose: '^7.5.0',
    cors: '^2.8.5',
    helmet: '^7.0.0',
    morgan: '^1.10.0',
    dotenv: '^16.3.1',
    bcryptjs: '^2.4.3',
    jsonwebtoken: '^9.0.2',
    multer: '^1.4.5-lts.1',
  },
  devDependencies: {
    nodemon: '^3.0.1',
  },
};

fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
console.log('✅ Created package.json');

// Create .env file
const envContent = `# Server Configuration
NODE_ENV=development
PORT=5001

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/fieldwisdom

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure_2024
JWT_EXPIRE=30d

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# CORS Configuration
CLIENT_URL=http://localhost:3001
`;

fs.writeFileSync('.env', envContent);
console.log('✅ Created .env file');

console.log('\n🎉 Backend setup complete!');
console.log('\nNext steps:');
console.log('1. Run: npm install');
console.log('2. Make sure MongoDB is running');
console.log('3. Run: npm run dev');
console.log('4. Test API at: http://localhost:5001');
