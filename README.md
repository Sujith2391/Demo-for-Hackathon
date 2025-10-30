# AI Post Visit Patient Translator - MVP

A comprehensive healthcare application that provides AI-powered medical document translation, voice assistance, progress tracking, gamification, and medical chatbot functionality.

## 🚀 Features

### 📸 Photo Upload & Translation
- Drag-and-drop interface for medical document uploads
- AI-powered translation to multiple languages
- Support for various image formats (PNG, JPG, JPEG, GIF, BMP, WEBP)
- Confidence scoring for translations
- Download translated documents

### 🎤 Voice Assistant
- Real-time speech recognition
- Multi-language support (10+ languages)
- Voice-to-text and text-to-speech
- Hands-free medical guidance
- Interactive conversation history

### 📊 Progress Dashboard
- Daily activity tracking
- Health metrics monitoring
- Level progression system
- Streak tracking
- Achievement system

### 🏆 Gamification
- Points and leveling system
- Achievement badges (Common, Rare, Epic, Legendary)
- Streak rewards
- Progress goals and milestones
- Category-based achievements

### 🤖 Medical AI Chatbot
- Doctor-like AI assistant
- Symptom checking guidance
- Medication assistance
- Emergency detection
- Healthcare provider recommendations

### 🔔 Notification Center
- Daily reminder system
- Medication reminders
- Health check-in prompts
- Achievement notifications
- Customizable notification settings

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks, Local Storage
- **Notifications**: Web Notifications API
- **Voice**: Web Speech API
- **Charts**: Chart.js, React Chart.js 2

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-patient-translator
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### Photo Translation
1. Navigate to the "Photo Upload" tab
2. Select your target language
3. Drag and drop medical documents or click to browse
4. Click "Translate Documents" to process
5. Download translated results

### Voice Assistant
1. Go to the "Voice Assistant" tab
2. Select your preferred language
3. Click the microphone button to start speaking
4. The AI will respond with medical guidance

### Progress Tracking
1. Visit the "Progress" tab to view your dashboard
2. Track daily activities and health metrics
3. Monitor your level progression and streaks

### Achievements
1. Check the "Achievements" tab for your gamification progress
2. View earned badges and upcoming goals
3. Filter by category (Translation, Streak, Health, Special)

### Medical Chatbot
1. Access the "AI Doctor" tab
2. Ask health-related questions
3. Use quick action buttons for common queries
4. Get guidance on symptoms, medications, and appointments

### Notifications
1. Go to the "Reminders" tab
2. Set up daily medication reminders
3. Configure health check-in notifications
4. Customize notification settings

## 🎯 Key Features Explained

### AI Translation
- Simulates AI-powered medical document translation
- Supports multiple target languages
- Provides confidence scores
- Handles various medical document types

### Voice Integration
- Uses Web Speech API for speech recognition
- Supports multiple languages
- Real-time transcription
- Text-to-speech responses

### Gamification System
- **Points**: Earn points for completing actions
- **Levels**: Progress through levels based on points
- **Streaks**: Maintain daily usage streaks
- **Achievements**: Unlock badges for various milestones
- **Categories**: Translation, Streak, Health, Special achievements

### Progress Tracking
- Daily activity monitoring
- Health metrics visualization
- Level progression tracking
- Streak maintenance
- Achievement progress

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your API keys here
OPENAI_API_KEY=your_openai_api_key
# Add other service API keys as needed
```

### Browser Compatibility
- Chrome (recommended for voice features)
- Safari
- Firefox
- Edge

## 📁 Project Structure

```
ai-patient-translator/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── PhotoUpload.tsx
│   ├── VoiceAssistant.tsx
│   ├── ProgressDashboard.tsx
│   ├── MedicalChatbot.tsx
│   ├── GamificationPanel.tsx
│   └── NotificationCenter.tsx
├── hooks/
│   └── useLocalStorage.ts
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Medical**: Green (#22c55e)
- **Warning**: Yellow (#f59e0b)
- **Success**: Green variants
- **Error**: Red variants

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights
- **Body**: Regular weights

### Components
- **Cards**: Rounded corners, shadows
- **Buttons**: Primary, secondary variants
- **Progress Bars**: Animated fills
- **Icons**: Lucide React icons

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
- Netlify
- AWS Amplify
- Railway
- Heroku

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- [ ] Real AI translation integration
- [ ] Multi-language voice synthesis
- [ ] Advanced health metrics
- [ ] Social features
- [ ] Mobile app version
- [ ] Offline functionality
- [ ] Advanced analytics
- [ ] Integration with health APIs

---

**Built with ❤️ for the hackathon - AI Post Visit Patient Translator**
