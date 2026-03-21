import portfolioDataJson from './portfolio.json';
import type { PortfolioData } from '@/features/desk/types/portfolio';

const portfolioData = portfolioDataJson as PortfolioData;

export default portfolioData;

// {
//   "id": "saas-dash",
//   "type": "polaroid",
//   "title": "SaaS Dashboard",
//   "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&h=400&auto=format&fit=crop",
//   "offsetX": 380,
//   "offsetY": -250,
//   "rotation": -2,
//   "date": "2023",
//   "problem": "Handling thousands of data points rendering in real-time caused performance bottlenecks and jittery UI updates.",
//   "solution": "Optimized the React component lifecycle and migrated the heavy metrics graphs to a canvas-based rendering approach, solving the FPS drops completely.",
//   "stack": ["React", "TypeScript", "Canvas API", "Tailwind CSS"],
//   "liveDemoUrl": "https://example.com/demo",
//   "githubUrl": "https://github.com/example/saas-dash"
// }
