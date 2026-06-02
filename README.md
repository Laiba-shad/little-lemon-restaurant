# Little Lemon Restaurant - Meta Front-End Developer Capstone Project

## Project Overview
This is a complete restaurant website for Little Lemon, featuring a functional table reservation system with form validation, responsive design, and accessibility features.

## Features
- Responsive design for mobile, tablet, and desktop
- Table reservation system with client-side validation
- Accessible form fields, alerts, semantic landmarks, and keyboard-friendly navigation
- React Router navigation between pages
- Unit tests with Jest and React Testing Library
- Modern Vite and React 18 stack

## Pages
1. Home - Landing page with calls to action
2. Menu - Restaurant menu items
3. Reservation - Table booking form with validation
4. About - Restaurant information
5. Confirmation - Reservation success message

## Tech Stack
- React 18
- Vite
- React Router DOM v6
- Jest and React Testing Library
- Custom responsive CSS

## Getting Started

### Prerequisites
- Node.js 16+
- npm

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The app runs at `http://localhost:5173`.

### Run Tests
```bash
npm test
```

### Build for Production
```bash
npm run build
```

## Form Validation
The reservation form validates required name, email, phone, date, and time fields. It also checks email format, 10-digit phone numbers, and prevents selecting a past date.

## Accessibility Features
- Semantic HTML sections, navigation, main, and footer
- ARIA labels and alert regions for validation messages
- Associated labels for all form controls
- Visible focus states
- Responsive layouts that preserve readable content

## License
This project is part of the Meta Front-End Developer Professional Certificate.
