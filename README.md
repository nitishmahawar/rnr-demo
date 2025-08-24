# React Native Reusables Examples

A comprehensive showcase and development environment for **React Native Reusables** - a modern, accessible component library built with React Native, Expo, and TypeScript.

[![React Native](https://img.shields.io/badge/React%20Native-0.79.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-53.0.22-black.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)

## ✨ What is This Project?

This is a **demo application and development environment** that showcases 32+ production-ready UI components built specifically for React Native. It's designed to help developers quickly understand, test, and integrate React Native Reusables components into their projects.

## 🚀 Key Features

- **📱 32+ UI Components** - Comprehensive component library with examples
- **🔐 Authentication Ready** - Pre-built sign-in/sign-up forms with social connections
- **🎨 Theme Support** - Light/dark mode with automatic system detection
- **📱 Cross-Platform** - iOS, Android, and Web support out of the box
- **⚡ Modern Architecture** - New Architecture enabled with Expo Router
- **🔧 TypeScript** - Full type safety and excellent developer experience
- **🎯 Component Examples** - Interactive examples for every component
- **📦 NativeWind Integration** - Tailwind CSS for React Native styling

## 🛠 Tech Stack

- **Framework**: React Native 0.79.5 with Expo 53.0.22
- **Language**: TypeScript 5.8.3
- **Navigation**: Expo Router (file-based routing)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Icons**: Lucide React Native
- **UI Components**: React Native Reusables (@rn-primitives/\*)
- **State Management**: React hooks with context

## 📋 Available Components

### Core Components (17)

- **Form Controls**: Button, Input, Textarea, Label, Checkbox, Radio Group, Select, Switch
- **Layout**: Card, Separator, Aspect Ratio, Skeleton
- **Feedback**: Alert, Dialog, Alert Dialog, Progress
- **Data Display**: Avatar, Badge, Text
- **Navigation**: Popover, Tabs

### Advanced Components (15)

- **Interactive**: Collapsible, Dropdown Menu, Context Menu, Hover Card, Tooltip
- **Layout**: Menubar, Native Only Animated View, Toggle, Toggle Group
- **Feedback**: Icon
- **Utilities**: All core components with advanced features

### Authentication Components

- **Sign In Form** - Complete authentication form with validation
- **Sign Up Form** - User registration form
- **Social Connections** - Social login integration ready

## 🏁 Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (macOS) or Android Studio (Android)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd rnr-demo
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   ```

4. **Launch on your device**
   - **iOS**: Press `i` in terminal (macOS only)
   - **Android**: Press `a` in terminal
   - **Web**: Press `w` in terminal
   - **Physical Device**: Scan QR code with Expo Go app

## 📂 Project Structure

```
rnr-demo/
├── app/                    # Expo Router pages
│   ├── index.tsx          # Home page with component list
│   ├── [component].tsx    # Dynamic component examples
│   └── _layout.tsx        # Root layout
├── components/
│   ├── ui/               # Reusable UI components
│   ├── examples/         # Component examples
│   ├── sign-in-form.tsx  # Authentication components
│   ├── sign-up-form.tsx
│   └── social-connections.tsx
├── lib/
│   ├── theme.ts         # Theme configuration
│   └── utils.ts         # Utility functions
├── assets/              # Images and assets
└── ...config files
```

## 🔧 Development Scripts

```bash
# Development
pnpm dev          # Start Expo dev server
pnpm android      # Android development
pnpm ios          # iOS development (macOS)
pnpm web          # Web development

# Utilities
pnpm clean        # Clean cache and reinstall
```

## 📱 Platform-Specific Setup

### iOS (macOS)

1. Install Xcode from App Store
2. Install iOS Simulator
3. Run `pnpm ios`

### Android

1. Install Android Studio
2. Set up Android SDK
3. Configure virtual device
4. Run `pnpm android`

### Web

1. No additional setup required
2. Run `pnpm web`
3. Open http://localhost:8081

## 🎨 Customization

### Theming

The app supports light/dark themes with automatic system detection. Theme configuration is in `lib/theme.ts`.

### Component Styling

- Uses NativeWind for Tailwind CSS classes
- Component variants defined in each UI component
- Easy to customize via Tailwind config (`tailwind.config.js`)

### Adding New Components

```bash
npx react-native-reusables/cli@latest add [component-name]
```

## 🚀 Building for Production

### Using EAS Build

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Login to Expo
eas login

# Build for platforms
eas build --platform ios
eas build --platform android
```

### Manual Build

```bash
# iOS
expo build:ios

# Android
expo build:android
```

## 📚 Resources & Documentation

- [React Native Reusables](https://reactnativereusables.com) - Main library documentation
- [Expo Documentation](https://docs.expo.dev/) - Expo framework docs
- [NativeWind](https://www.nativewind.dev/) - Styling documentation
- [Expo Router](https://expo.dev/router) - Navigation documentation
- [React Native](https://reactnative.dev/docs/getting-started) - Core framework docs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📄 License

This project is part of the React Native Reusables ecosystem. Please refer to the main library for licensing information.

## 🙏 Support

If you find React Native Reusables helpful, please consider:

- ⭐ Starring the [main repository](https://github.com/founded-labs/react-native-reusables)
- 🐛 Reporting issues and contributing fixes
- 📝 Sharing feedback and feature requests

---

**Built with ❤️ using React Native Reusables**
