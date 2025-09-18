
# SIH Studio

SIH Studio is a modern, modular web application designed for educational and broadcasting environments. Built with Next.js and TypeScript, it features a scalable architecture, AI integrations, and a rich set of UI components for rapid development and deployment.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Tech Stack](#tech-stack)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

SIH Studio is designed to support a variety of educational and broadcasting workflows, including emergency broadcast moderation, AI-powered recommendations, AR/VR experiences, blockchain-based certificates, quizzes, analytics, and more. The project leverages modular components and context providers for authentication, localization, and theming.

## Features

- **Emergency Broadcast Moderation**: AI-powered moderation flows for emergency broadcasts.
- **AI Recommendations**: Personalized recommendations using integrated AI models.
- **AR/VR Integration**: Support for immersive AR/VR educational experiences.
- **Blockchain Certificates**: Issue and verify certificates using blockchain technology.
- **Broadcasts Management**: Create, edit, and display broadcast messages.
- **Chat System**: Real-time chat for collaboration and support.
- **Class Analytics**: Visualize and analyze class performance data.
- **Dashboard**: Centralized dashboard for quick access to key metrics and features.
- **Lessons & Quizzes**: Manage lessons, quizzes, and track progress.
- **Mesh Status**: Monitor network and mesh connectivity status.
- **Settings**: User preferences for language, theme, and more.
- **Authentication**: Secure login and session management.
- **Responsive UI**: Mobile-friendly design with reusable UI components (buttons, dialogs, tables, charts, etc.).
- **Localization**: Multi-language support via context providers.
- **Theming**: Light/dark mode and customizable themes.

## Project Structure

```
studio/
├── apphosting.yaml           # Hosting configuration
├── components.json           # Component registry
├── next.config.ts            # Next.js configuration
├── postcss.config.mjs        # PostCSS setup
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── docs/
│   └── blueprint.md          # Project blueprint and documentation
├── src/
│   ├── ai/                   # AI integrations and flows
│   │   ├── dev.ts
│   │   ├── genkit.ts
│   │   └── flows/
│   │       └── emergency-broadcast-moderation.ts
│   ├── app/                  # Main app pages and layouts
│   │   ├── actions.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── (app)/            # Feature-specific routes
│   │   ├── (auth)/           # Auth routes
│   ├── components/           # Reusable UI and feature components
│   ├── contexts/             # Context providers (auth, localization, theme)
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utilities, mock data, translations
```

## Getting Started

1. **Install dependencies**:
	```bash
	npm install
	```
2. **Run the development server**:
	```bash
	npm run dev
	```
3. **Open [http://localhost:3000](http://localhost:3000) in your browser** to view the app.

## Tech Stack

- **Next.js**: React framework for server-side rendering and routing
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **AI Integrations**: Custom flows for moderation and recommendations
- **Blockchain**: Certificate issuance and verification
- **React Context**: State management for auth, localization, and theming

## Contributing

Contributions are welcome! Please open issues or submit pull requests for new features, bug fixes, or improvements.

## License

This project is licensed under the MIT License.
