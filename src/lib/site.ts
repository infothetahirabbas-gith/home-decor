export const SITE_NAME = "Home Decor";
export const SITE_TAGLINE = "Inspire Your Space. Design Your Style. Make Home Beautiful.";
export const SITE_DESCRIPTION =
  "Home Decor is a premium home decor and interior inspiration platform: room guides, interior design styles, furniture and decor ideas, DIY projects, buying guides and free planning tools. Inspiration for every room. Ideas for every home. Design for every lifestyle.";

export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export interface ToolInfo {
  slug: string;
  name: string;
  tagline: string;
  excerpt: string;
  image: string;
  alt: string;
  group: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const tools: ToolInfo[] = [
  { slug: "paint-calculator", name: "Paint Calculator", tagline: "Litres you need, doors and windows deducted", excerpt: "Room dimensions, doors, windows, coats and coverage in, paint quantity out, with the full breakdown shown.", image: img("photo-1560185009-5bf9f2849488"), alt: "Bedroom with soft neutral painted walls and layered bedding", group: "Paint and colour" },
  { slug: "paint-palette-generator", name: "Paint Palette Generator", tagline: "Build a palette around one colour you love", excerpt: "Pick a starting colour and generate harmonious palettes from classic colour relationships, with hex codes to take anywhere.", image: img("photo-1513519245088-0e12902e5a38"), alt: "Living room wall with framed art in warm neutral tones", group: "Paint and colour" },
  { slug: "flooring-calculator", name: "Flooring Calculator", tagline: "Area plus your own waste allowance", excerpt: "Room area, pack coverage and a waste allowance you control, so you order enough without overbuying.", image: img("photo-1600607687920-4e2a09cf159d"), alt: "Open interior with continuous wood flooring", group: "Flooring and materials" },
  { slug: "tile-calculator", name: "Tile Calculator", tagline: "Tiles, boxes and grout lines counted", excerpt: "Surface size, tile size, grout gap and waste allowance in, tile and box counts out.", image: img("photo-1620626011761-996317b8d101"), alt: "Bathroom with large format wall and floor tiles", group: "Flooring and materials" },
  { slug: "wallpaper-calculator", name: "Wallpaper Calculator", tagline: "Rolls, drops and pattern repeat handled", excerpt: "Wall size, roll dimensions and pattern repeat in, rolls required out, with assumptions stated.", image: img("photo-1615873968403-89e068629265"), alt: "Interior wall with textured finish and soft furnishings", group: "Flooring and materials" },
  { slug: "curtain-size-calculator", name: "Curtain Size Calculator", tagline: "Width, drop and fullness done right", excerpt: "Window size and hanging height in, recommended curtain width, drop and fabric fullness out.", image: img("photo-1519710164239-da123dc03ef4"), alt: "Dining room with tall windows and flowing curtains", group: "Curtains and textiles" },
  { slug: "rug-size-calculator", name: "Rug Size Calculator", tagline: "Sizes that fit your room, not the showroom", excerpt: "Room and sofa measurements in, recommended rug sizes and clearances out, with every formula shown.", image: img("photo-1598928636135-d146006ff4be"), alt: "Living room seating arranged around a rug and coffee table", group: "Room planning" },
  { slug: "room-area-calculator", name: "Room Area Calculator", tagline: "Floor area, wall area and volume", excerpt: "Length, width and height in, floor area, wall area, perimeter and volume out, metric and imperial.", image: img("photo-1600210492486-724fe5c67fb0"), alt: "Spacious interior with high ceilings and open layout", group: "Room planning" },
  { slug: "dining-seating-calculator", name: "Dining Seating Calculator", tagline: "How many seats fit your table and room", excerpt: "Table size and room clearances in, comfortable seat count and layout guidance out.", image: img("photo-1519710889408-a67e1c7e0452"), alt: "Dining table set for a shared meal", group: "Room planning" },
  { slug: "bed-fit-checker", name: "Bed Fit Checker", tagline: "Will the bed you want fit the room you have?", excerpt: "Room and bed dimensions in, side clearances and a plain-English fit verdict out.", image: img("photo-1505693416388-ac5ce068fe85"), alt: "Bedroom with a neatly made bed and bedside tables", group: "Room planning" },
  { slug: "lighting-lumens-calculator", name: "Lighting Lumens Calculator", tagline: "How much light does your room actually need?", excerpt: "Estimate total lumens from room size and purpose, split across ambient, task and accent layers.", image: img("photo-1507473885765-e6ed057f782c"), alt: "Warm table lamp glowing beside a sofa in the evening", group: "Lighting" },
  { slug: "room-budget-planner", name: "Room Budget Planner", tagline: "Split your budget before you spend it", excerpt: "Enter the total you choose and see a suggested split across furniture, textiles, lighting, walls and finishing touches.", image: img("photo-1484154218962-a197022b5858"), alt: "Bright open-plan apartment with sofa, dining table and kitchen", group: "Budget and projects" },
  { slug: "renovation-budget-calculator", name: "Renovation Budget Calculator", tagline: "Your area, your rate, honest contingency", excerpt: "Enter the area and a per-square-metre rate you have been quoted locally, add contingency, and see the total with the maths shown. We never invent market rates.", image: img("photo-1600585154526-990dced4db0d"), alt: "Kitchen interior during a home renovation project", group: "Budget and projects" },
  { slug: "style-finder-quiz", name: "Style Finder Quiz", tagline: "Six questions to your interior style", excerpt: "Answer six visual preference questions and get a suggested style direction with guides to explore. A starting point, not a personality test.", image: img("photo-1618221195710-dd6b41faaea6"), alt: "Elegant living room with cream sofa and warm layered lighting", group: "Style and inspiration" },
  { slug: "mood-board-creator", name: "Mood Board Creator", tagline: "Collect images, colours and notes in one board", excerpt: "Build a board from our image library and your palette, saved privately in your browser. No account needed.", image: img("photo-1533090161767-e6ffed986c88"), alt: "Styled side table with books, a vase and soft natural light", group: "Style and inspiration" },
  { slug: "room-planner-2d", name: "2D Room Planner", tagline: "Drag furniture around a scaled floor plan", excerpt: "Set your room size, add furniture blocks at real scale and arrange the layout before you lift anything. Honest 2D planning.", image: img("photo-1493809842364-78817add7ffb"), alt: "Sunlit living room with sofa, plants and framed art", group: "Room planning" },
  { slug: "project-planner-checklists", name: "Project Planner and Checklists", tagline: "Plan a room in the right order", excerpt: "Step-by-step planning and finishing checklists for any room, saved in your browser as you tick items off.", image: img("photo-1554995207-c18c203602cb"), alt: "Colourful living room with layered textiles and art", group: "Budget and projects" },
  { slug: "home-maintenance-checklist", name: "Home Maintenance Checklist", tagline: "Monthly and seasonal tasks that prevent big repairs", excerpt: "Interactive monthly and seasonal maintenance checklist with progress saved in your browser.", image: img("photo-1584622650111-993a426fbf0a"), alt: "Bathroom sink and fittings kept in good repair", group: "Budget and projects" },
  { slug: "renovation-planning-guide", name: "Renovation Planning Guide", tagline: "Eight steps from brief to snagging", excerpt: "Interactive step-by-step renovation planning guide with permits, quotes, sequencing and contingency.", image: img("photo-1600585154526-990dced4db0d"), alt: "Kitchen interior during a home renovation project", group: "Budget and projects" },
  { slug: "tool-comparison-explorer", name: "Tool Comparison Explorer", tagline: "Compare tool types by job, limits and safety", excerpt: "Compare drills, saws, sanders and detectors by verified generic features. No brands, ratings or prices.", image: img("photo-1533090161767-e6ffed986c88"), alt: "Styled side table with books, a vase and soft natural light", group: "Style and inspiration" },
];

export const heroImage = {
  src: img("photo-1618221195710-dd6b41faaea6"),
  alt: "Elegant living room with cream sofa, marble accents and warm layered lighting",
};

export const tickerItems = [
  "Inspiration for every room",
  "Ideas for every home",
  "Design for every lifestyle",
  "27 room guides",
  "36 interior styles",
  "Free planning tools, no sign-up",
  "DIY projects with honest safety notes",
  "Buying guides without invented prices",
];