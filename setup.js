#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up AI Patient Translator MVP...\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Node.js 18 or higher is required. Current version:', nodeVersion);
  process.exit(1);
}

console.log('✅ Node.js version check passed');

// Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Create .env.local file if it doesn't exist
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  const envContent = `# AI Patient Translator Environment Variables
# Add your API keys here when ready

# OpenAI API Key (for real AI integration)
# OPENAI_API_KEY=your_openai_api_key_here

# Other service API keys
# GOOGLE_TRANSLATE_API_KEY=your_google_translate_key_here
# AZURE_SPEECH_KEY=your_azure_speech_key_here

# App Configuration
NEXT_PUBLIC_APP_NAME=AI Patient Translator
NEXT_PUBLIC_APP_VERSION=1.0.0
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Run: npm run dev');
console.log('2. Open: http://localhost:3000');
console.log('3. Start using the AI Patient Translator!');
console.log('\n💡 Tips:');
console.log('- Use Chrome for the best voice assistant experience');
console.log('- Enable notifications for full functionality');
console.log('- Check the README.md for detailed usage instructions');
console.log('\n🚀 Happy coding!');
