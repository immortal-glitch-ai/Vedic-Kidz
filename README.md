# Vedic Kidz

A modern React application built with Vite, TypeScript, and Tailwind CSS.

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

This will start the development server at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

### 5. Run Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Features.tsx    # Features section
│   └── Footer.tsx      # Footer
├── App.tsx             # Main app component
├── main.tsx            # App entry point
├── index.css           # Global styles with Tailwind
└── vite-env.d.ts       # Vite type definitions
```

## Customization Guide

### Where to Edit Content

All content is marked with `TODO:` comments throughout the codebase. Here's where to find and edit the main content:

#### 1. Header Component (`src/components/Header.tsx`)
- **Line 12**: Brand/logo name
- **Lines 18-25**: Navigation menu items
- **Line 30**: CTA button text
- **Lines 40-47**: Mobile navigation items

#### 2. Hero Section (`src/components/Hero.tsx`)
- **Line 8**: Main headline
- **Line 12**: Value proposition/description
- **Line 17**: Primary CTA button text
- **Line 20**: Secondary CTA button text
- **Line 28**: Hero image/illustration placeholder

#### 3. Features Section (`src/components/Features.tsx`)
- **Line 7**: Features array - add your features here
- **Line 20**: Section title
- **Line 23**: Section description
- **Line 50**: Additional content title
- **Line 53**: Additional content description
- **Line 56**: CTA button text

#### 4. Footer Component (`src/components/Footer.tsx`)
- **Line 8**: Company/brand name
- **Line 11**: Company description
- **Lines 14-18**: Social media links
- **Lines 25-29**: Navigation links
- **Lines 35-37**: Contact information
- **Line 44**: Copyright text
- **Lines 47-52**: Legal links

### Styling

The project uses Tailwind CSS for styling. Key design elements include:

- **Cards**: `rounded-2xl` for modern rounded corners
- **Shadows**: `shadow-lg`, `shadow-xl` for depth
- **Spacing**: Consistent padding and margins
- **Typography**: Large, readable headings with proper hierarchy
- **Focus States**: `focus-visible:ring-*` for accessibility
- **Colors**: Indigo-based color scheme with gradients

### Adding New Components

1. Create your component in `src/components/`
2. Import and use it in `src/App.tsx`
3. Follow the existing patterns for styling and structure

### Adding New Pages

1. Create a new component for your page
2. Add routing (you may want to install React Router)
3. Update the navigation in `Header.tsx`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## Browser Support

This project supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` to check for issues
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).



