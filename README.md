# GreenCourt

A modern React web application built with TypeScript, Vite, and the latest React features.

## Features

- ⚡ Fast development with Vite
- 🎨 Modern React 18 with TypeScript
- 📱 Responsive design
- 🔥 Hot Module Replacement (HMR) for instant updates

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd GreenCourt
```

2. Install dependencies
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`.

### Local Firebase Stack (Firestore + Hosting Emulator)

Start the local emulator stack:
```bash
npm run dev:stack
```

Start emulators and persist local data between runs:
```bash
npm run dev:stack:import
```

Seed sample articles into local Firestore (emulator must be running):
```bash
npm run seed:articles
```

Useful local URLs:
- Emulator UI: `http://127.0.0.1:4000`
- Firestore emulator endpoint: `127.0.0.1:8080`
- Hosting emulator: `http://127.0.0.1:5000`

### Building

Create a production build:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── App.tsx          # Main application component
├── App.css          # App component styles
├── main.tsx         # React entry point
└── index.css        # Global styles
```

## Technologies

- React 18.2
- TypeScript 5
- Vite 5
- CSS3

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
