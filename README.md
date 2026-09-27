# Mugamba Enock | Portfolio

A modern portfolio website for Mugamba Enock, showcasing software engineering work, experience, projects, and ways to get in touch. The site is built with React and Vite, with a clean dark aesthetic and responsive layout for desktop and mobile users.

## About the project

This portfolio highlights:

- A strong personal brand and introduction
- Project highlights and featured work
- Education and experience timeline
- Technical skills and stack overview
- Contact form connected to EmailJS
- Social links to GitHub, LinkedIn, and X

## Tech stack

- React 19
- Vite
- JavaScript
- Tailwind CSS
- Lucide React icons
- EmailJS for contact form delivery

## Features

- Responsive single-page portfolio
- Smooth animated sections and visual effects
- Project cards with external links
- Skills marquee and experience timeline
- Contact form with validation and success/error states
- Modern glassmorphism-inspired UI

## Project structure

```bash
personal portfolio/
├── public/
│   ├── hero-bg.jpg
│   ├── profile-photo.jpg
│   └── projects/
├── src/
│   ├── components/
│   ├── layout/
│   ├── sections/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── package.json
├── vite.config.js
├── index.html
├── README.md
└── eslint.config.js
```

## Getting started

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or newer recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Environment variables

This project uses EmailJS for the contact form. Create a `.env` file in the root of the project and add the following values:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Available scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Production build

```bash
npm run build
```

The build output is generated in the `dist` folder.

## Portfolio details

The website is designed to present Mugamba Enock as a software engineering student and full-stack developer focused on building practical digital solutions. It includes sections for:

- personal introduction
- technical strengths
- work and learning journey
- featured projects
- direct contact opportunities

## Contact

For work inquiries, collaborations, or project discussions:

- Email: enockmugamba56@gmail.com
- Phone: +256 700 237 485
- Location: Kampala, Uganda

## License

This project is for personal portfolio use and is not intended for public redistribution without permission.
