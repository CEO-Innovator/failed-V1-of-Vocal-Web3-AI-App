# Vocal Web3 - Voice-Activated Crypto Experience

A professional B2C application with both **web** and **mobile** deployments, featuring voice-activated cryptocurrency interactions, secure Supabase integration, and minimalist futuristic design.

## 🚀 Technology Stack

- **Web**: React TypeScript + Vite + Tailwind CSS
- **Mobile**: Expo React Native + TypeScript
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **Styling**: Tailwind CSS (web) + StyleSheet (mobile)
- **Icons**: Lucide React (cross-platform compatible)

## 📱 Development Commands

### Web Development
```bash
npm run dev          # Start web development server
npm run build        # Build for web production
npm run preview      # Preview web build
```

### Mobile Development
```bash
npm run mobile       # Start Expo development server
npm run mobile:ios   # Start iOS simulator
npm run mobile:android # Start Android emulator
npm run mobile:web   # Start mobile web version
```

### Testing & Quality
```bash
npm run test         # Run Vitest unit tests
npm run lint         # Run ESLint
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── common/          # Shared UI components
│   ├── navigation/      # Web navigation
│   ├── mobile/          # Mobile-specific components
│   └── shared/          # Cross-platform components
├── pages/               # Web pages (React Router)
├── contexts/            # React Context providers
├── services/            # Supabase API calls
├── utils/               # Helper functions
├── types/               # TypeScript definitions
└── hooks/               # Custom React hooks
```

## 🎨 Design System

### Colors (CSS Variables)
- `--primary-bg: #2245C1` - Background
- `--text-primary: #FFFFFF` - Text
- `--accent-primary: #4F46E5` - Buttons, links
- `--success: #10B981` - Success states
- `--warning: #F59E0B` - Warning states
- `--error: #EF4444` - Error states

### Mobile Design Rules
- **Touch Targets**: 44px minimum
- **Typography**: System fonts (iOS/Android)
- **Spacing**: 8px base, 16px sections
- **Icons**: 24px standard, 32px primary actions

## 📦 Installation

1. **Clone and install dependencies**:
```bash
git clone <repository>
cd vocal-web3-ui
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
# Add your Supabase keys
```

3. **Start development**:
```bash
# Web development
npm run dev

# Mobile development  
npm run mobile
```

## 🔧 Mobile Setup

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g @expo/cli`)
- For iOS: Xcode (macOS only)
- For Android: Android Studio

### First-time Mobile Setup
1. Install Expo Go app on your device
2. Run `npm run mobile`
3. Scan QR code with Expo Go (Android) or Camera (iOS)

## 🚀 Deployment

### Web Deployment
```bash
npm run build
# Deploy dist/ folder to your hosting provider
```

### Mobile Deployment
```bash
# Android
npm run mobile:build:android

# iOS (requires Apple Developer account)
npm run mobile:build:ios
```

## 🔐 Security Features

- **Supabase RLS**: Row-level security
- **Edge Functions**: API logic protection
- **Input Validation**: XSS/SQL injection prevention
- **Environment Variables**: Secure key storage

## 📱 Cross-Platform Features

- **Shared Business Logic**: Common services and utilities
- **Platform Detection**: Conditional rendering
- **Responsive Design**: Mobile-first approach
- **Type Safety**: Full TypeScript coverage

## 🧪 Testing

- **Unit Tests**: Vitest for business logic
- **Component Tests**: React Testing Library
- **Mobile Testing**: Expo testing tools

## 📈 Performance

- **Web**: <2s FCP, <1MB bundle
- **Mobile**: 60fps animations, optimized images
- **Offline**: Service worker support (web)

## 🤝 Contributing

1. Follow design system colors and spacing
2. Maintain 44px touch targets for mobile
3. Add JSDoc comments for all functions
4. Test on both web and mobile platforms

## 📄 License

Private - Vocal Web3 Application