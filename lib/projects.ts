export type Project = {
  id: string;
  title: string;
  year: string;
  type: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  sourceUrl?: string;
  overview: string;
  plannedFeatures: string[];
  designFocus: string;
  audience: string;
  previewOnly?: boolean;
};

export const projects: Project[] = [
  {
    id: "portfolio-page",
    title: "Personal Profile Page",
    year: "2026",
    type: "Static website",
    description:
      "A one-page profile site built from scratch with pure HTML and CSS, using only float-based layout techniques.",
    tags: ["HTML5", "CSS3", "Float Layout", "Google Fonts"],
    overview:
      "A one-page personal profile built from a reference design as my first hands-on assignment after finishing the CSS layout section. It covers a header with in-page navigation, an About section, a skills grid, an experience timeline, and contact links, all without frameworks, Flexbox, Grid, or JavaScript.",
    plannedFeatures: [
      "In-page navigation using anchor links and section IDs",
      "Skill cards laid out with float and percentage widths",
      "Experience section with Microsoft Campus Club and DECI",
      "Reusable .box, .btn and .btn-large classes to avoid repeated CSS",
      "Centered layout with width: 80% and margin: 0 auto",
    ],
    designFocus:
      "Clean layout built only from core CSS fundamentals: float, clear, inline-block, box-sizing: border-box, and reusable classes, with Kanit typography.",
    audience:
      "Recruiters and hiring managers looking for a quick snapshot of my background, skills, and experience.",
    image: "/assets/images/portfolio-page.png",
    imageAlt: "Screenshot of the Personal Profile Page",
    demoUrl: "https://portfoliopage-ruby-sigma.vercel.app",
    sourceUrl: "https://github.com/scriptedbymohammed/portfolioPage",
    previewOnly: false,
  },
  {
    id: "dji-mavic-landing",
    title: "DJI Mavic 4 Pro Landing Page",
    year: "2026",
    type: "Landing page",
    description:
      "A product landing page for the DJI Mavic 4 Pro, built with pure HTML and CSS to present the product and guide visitors toward buying it.",
    tags: ["HTML5", "CSS3", "Float Layout", "Hover Effects"],
    overview:
      "A conversion-focused landing page that presents a drone product from hero to footer. It includes a hero with price and call-to-action, a key features grid, customer reviews with a rating breakdown, and related accessories for cross-selling. Built from a reference design using a reusable container, row, item and inner structure.",
    plannedFeatures: [
      "Navbar linking to each section of the page",
      "Hero section with product image, price and call-to-action",
      "Six-card key features grid with specs",
      "Customer reviews with an overall rating and rating bars",
      "Related products section for cross-selling",
      "Footer with links and payment icons",
      "Hover effects on buttons, cards and links",
    ],
    designFocus:
      "A reusable row, item and inner card system with percentage widths, so the same pattern builds the hero, features, reviews and products sections consistently.",
    audience:
      "Shoppers comparing drones, and a practice project for e-commerce landing page design.",
    image: "/assets/images/dji-mavic-landing.png",
    imageAlt: "Screenshot of the DJI Mavic 4 Pro landing page",
    demoUrl: "https://djimavic4pro.vercel.app/",
    sourceUrl: "https://github.com/scriptedbymohammed/DJI_Mavic_4_Pro",
    previewOnly: false,
  },
];
