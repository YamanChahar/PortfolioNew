import medistockPreview from '../assets/medistock-preview.png';
import movieExplorerPreview from '../assets/movie-explorer-preview.jpg';

// Featured and archive projects for Yaman Chahar.

export const projects = [
  {
    slug: 'medistock',
    title: 'MediStock — Full-Stack Pharmacy Inventory System',
    role: 'React.js, Node.js, Express.js, MongoDB, Socket.IO',
    year: '2026',
    featured: true,
    accent: '#8ef0c8',
    mockupType: 'medistock',
    image: medistockPreview,
    summary:
      'Engineered a full-stack pharmacy inventory platform featuring interactive inventory analytics, supplier management, automated order processing, and custom FEFO batch allocation.',
    overview:
      'MediStock streamlines pharmacy operations using custom FEFO (First-Expiry-First-Out) allocation algorithms with automated expiry tracking, low-stock alerts, and real-time Socket.IO inventory notifications.',
    highlights: [
      'Implemented custom FEFO allocation algorithms with automated expiry tracking, low-stock alerts, and stock adjustments to reduce discrepancies and medicine wastage.',
      'Built secure RESTful APIs with JWT authentication, Role-Based Access Control (RBAC), and Socket.IO integration for real-time inventory notifications.',
      'Delivered interactive inventory analytics, supplier management, and automated order processing workflows.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT / RBAC', 'Socket.IO'],
    repoUrl: 'https://github.com/YamanChahar',
    liveUrl: 'https://medi-stock-sooty.vercel.app/',
  },
  {
    slug: 'agriyield',
    title: 'AgriYield — AI-Powered Smart Farming Platform',
    role: 'React Native, FastAPI, XGBoost, Docker, Node.js',
    year: '2026',
    featured: true,
    accent: '#a7e387',
    mockupType: 'agriyield',
    summary:
      'Cross-platform AI smart farming mobile app predicting crop yields from 14 soil and weather parameters with a bilingual (English/Hindi) interface.',
    overview:
      'Developed during Software Engineering Internship at AICTE: trained and deployed an XGBoost regression model served through FastAPI and containerized with Docker, paired with Express.js REST APIs and automated GitHub Actions + Expo EAS CI/CD pipelines.',
    highlights: [
      'Trained and deployed an XGBoost regression model served via FastAPI and containerized with Docker, predicting crop yields across 14 soil and weather parameters.',
      'Built secure RESTful APIs with JWT authentication in Express.js, integrating OpenWeather and OGD India datasets while caching predictions in MongoDB on Render.',
      'Designed a bilingual (English/Hindi) React Native interface with automated mobile CI/CD via GitHub Actions and Expo EAS.',
    ],
    techStack: ['React Native', 'FastAPI', 'XGBoost', 'Docker', 'Express.js', 'MongoDB'],
    repoUrl: 'https://github.com/YamanChahar',
    liveUrl: 'https://agriyield-demo.vercel.app',
  },
  {
    slug: 'movie-explorer',
    title: 'Movie Explorer — Cinema Discovery & Watchlist App',
    role: 'React.js, TMDB REST API, Responsive Dark UI',
    year: '2026',
    featured: true,
    accent: '#ef4444',
    mockupType: 'movie-explorer',
    image: movieExplorerPreview,
    summary:
      'Dark-themed movie discovery web application featuring live search, genre filtering, TMDB rating badges, and a persistent Favorites watchlist.',
    overview:
      'Movie Explorer provides a fast, responsive cinema browsing experience with real-time title search, multi-genre filtering, poster cards with ratings and release years, and instant Favorites toggling.',
    highlights: [
      'Built a responsive dark-mode Discover grid displaying movie posters, ratings, and release years.',
      'Implemented real-time movie search alongside genre filtering (All Genres) for rapid title discovery.',
      'Added interactive Favorites toggling with persistent watchlist state across Discover and Favorites views.',
    ],
    techStack: ['React.js', 'JavaScript', 'TMDB API', 'CSS3', 'LocalStorage'],
    repoUrl: 'https://github.com/YamanChahar',
    liveUrl: 'https://movie-app-topaz-two.vercel.app/',
  },
  {
    slug: 'campus-os',
    title: 'Cultural Fest & Campus Web Platform',
    role: 'Frontend Developer, Responsive UI/UX',
    year: '2025',
    featured: true,
    accent: '#f5b8d5',
    mockupType: 'campusos',
    summary:
      'Responsive, accessible web platform for the Annual Cultural Fest built in HTML5, CSS3, and JavaScript from Figma UI/UX designs.',
    overview:
      'Collaborated with a cross-functional team to convert Figma UI/UX designs into modular frontend components with full mobile responsiveness and cross-browser consistency.',
    highlights: [
      'Translated Figma UI/UX specs into clean, modular frontend components.',
      'Ensured complete mobile responsiveness and cross-browser consistency.',
      'Followed semantic HTML5 and accessibility best practices.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'Responsive UI'],
    repoUrl: 'https://github.com/YamanChahar',
    liveUrl: 'https://cultural-fest-demo.vercel.app',
  },
];
