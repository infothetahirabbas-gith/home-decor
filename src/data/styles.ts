import type { StyleGuide } from "./types";

export const styles: StyleGuide[] = [
  {
    slug: "modern",
    name: "Modern",
    tagline: "Clean lines, calm confidence",
    excerpt: "Modern interiors favour clean geometry, honest materials and uncluttered surfaces, with warmth added through texture and light.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    alt: "A modern living space with clean lines, neutral tones and large windows",
    palette: [
      { name: "Gallery White", hex: "#F7F7F5" },
      { name: "Concrete", hex: "#B8B5AE" },
      { name: "Walnut", hex: "#6B4A36" },
      { name: "Olive", hex: "#76795A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    signature: ["Clean straight lines", "Low-profile furniture", "Neutral base palette", "Natural wood and stone", "Uncluttered surfaces", "Statement lighting"],
    sections: [
      {
        h: "What Defines Modern Style",
        body: "Modern design grew from early twentieth-century ideas about function, simplicity and new materials. In practice today it means clean lines, open space, neutral colours and furniture with little ornament. Rooms feel deliberate rather than decorated, with each piece chosen for shape and purpose. Warmth comes from wood, textiles and lighting rather than pattern. Modern is not the same as cold: a well-done modern room feels calm, bright and easy to live in, with everything in its place.",
      },
      {
        h: "Build the Palette and Materials",
        body: "Start with whites, warm greys or soft beiges, then add depth through black accents, walnut or oak, stone and brushed metal. Limit materials to a few that repeat across the room, such as oak flooring, black lighting and linen upholstery. One accent colour, used sparingly in art or cushions, keeps the scheme from feeling flat. Matte finishes usually suit modern rooms better than high gloss, which can date quickly and show every fingerprint.",
      },
      {
        h: "Choose Furniture With Purpose",
        body: "Modern furniture is low, streamlined and honest about its construction: visible legs, flat fronts and simple silhouettes. Buy fewer, better pieces and give them breathing room. A long low sofa, a sculptural chair and a simple coffee table often say more than a full matching suite. Avoid fussy trims, heavy drapes and ornate hardware. Comfort still matters, so test seat depth and cushion support rather than choosing purely by silhouette in a photograph.",
      },
      {
        h: "Style Without Clutter",
        body: "Modern styling is edited: one large artwork instead of many small frames, a single sculptural vase, books stacked with intention. Plants add organic contrast to straight lines, especially in simple pots. Lighting doubles as sculpture, so choose pendants and floor lamps with strong shapes. Keep surfaces mostly clear and store everyday clutter behind closed doors. Negative space is part of the design, so resist filling every corner simply because it is empty.",
      },
    ],
    checklist: [
      "Start with a neutral base and one accent colour",
      "Repeat two or three materials across the room",
      "Choose low, streamlined furniture silhouettes",
      "Keep surfaces mostly clear and storage closed",
      "Use one large artwork as a focal point",
      "Add warmth with wood, linen and layered light",
      "Edit accessories to a few sculptural pieces",
    ],
    faqs: [
      {
        q: "What is the difference between modern and contemporary?",
        a: "Modern refers to a defined design movement with clean lines, neutral palettes and functional furniture rooted in the early and mid twentieth century. Contemporary describes what is current right now, so it shifts over time and often mixes softer curves and warmer tones. The two overlap heavily, and many homes blend elements of both.",
      },
      {
        q: "How do I stop a modern room feeling cold?",
        a: "Add warm wood, textured textiles, layered lighting and plants. Choose warm whites and beiges rather than blue-grey neutrals, and include a rug, curtains and cushions to soften hard surfaces. Personal objects in small numbers also help, provided they are edited and displayed with space around them rather than crowded together.",
      },
      {
        q: "Which rooms suit modern style best?",
        a: "Living rooms, kitchens and home offices suit modern style particularly well because clean lines and closed storage support daily function. Bedrooms also work with softer textiles and warmer tones. In period homes, modern furniture can contrast beautifully with original features, as long as proportions respect the architecture of the room.",
      },
    ],
    relatedRooms: ["living-room", "kitchen", "home-office"],
    relatedArticles: ["colour-theory-for-beginners", "furniture-arrangement-guide", "decor-mistakes-to-avoid"],
  },
  {
    slug: "minimalist",
    name: "Minimalist",
    tagline: "Less, but better",
    excerpt: "Minimalism is about owning and displaying only what earns its place, so rooms feel spacious, calm and easy to maintain.",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    alt: "A minimalist living room with pale walls, simple furniture and abundant light",
    palette: [
      { name: "Pure White", hex: "#FAFAFA" },
      { name: "Warm Grey", hex: "#CFCAC2" },
      { name: "Pale Oak", hex: "#D9BE9C" },
      { name: "Stone", hex: "#9A958C" },
      { name: "Soft Black", hex: "#2E2E2E" },
    ],
    signature: ["Edited possessions", "Neutral monochrome palette", "Hidden storage", "Simple geometric forms", "Generous empty space", "Quality over quantity"],
    sections: [
      {
        h: "Minimalism Is a Practice, Not a Look",
        body: "A minimalist home is not an empty showroom; it is a home where possessions are chosen deliberately and everything has a place. The style begins with editing: keep what you use and love, release duplicates and items kept from guilt. Surfaces stay mostly clear because storage is planned, not because belongings are hidden in chaos elsewhere. Done well, minimalism reduces cleaning, decision fatigue and visual noise, leaving room for light, texture and the people who live there.",
      },
      {
        h: "Use a Quiet, Cohesive Palette",
        body: "Minimalist rooms usually rely on white, warm grey, beige and natural wood, with black or a single muted colour for definition. Limiting the palette makes separate rooms feel connected and lets architecture stand out. Texture does the decorative work: linen bedding, a wool rug, matte ceramics and timber grain. Repeat tones across furniture and textiles so the room feels layered rather than stark. Test whites carefully, since some read cold or yellow in different light.",
      },
      {
        h: "Furniture: Fewer, Better, Flexible",
        body: "Choose versatile pieces that serve daily life well: a comfortable sofa, a table that seats your household, storage that closes. Simple forms without ornament keep the focus on proportion and material. Built-in or wall-hung storage preserves floor space and sightlines. Avoid buying storage furniture to contain clutter you could simply edit. Each new purchase should replace something or solve a real problem, which keeps the home from slowly refilling.",
      },
      {
        h: "Keep It Warm and Personal",
        body: "Minimalism fails when it feels like a hotel nobody lives in. Warmth comes from natural materials, soft lighting, plants and a few meaningful objects displayed with space around them. A single artwork, a favourite chair or a shelf of loved books carries more personality than many small decorations. Let daily life show a little: a throw over the sofa, fruit in a bowl. The goal is calm, not perfection.",
      },
    ],
    checklist: [
      "Edit possessions before buying storage",
      "Keep surfaces mostly clear by design",
      "Use a limited, warm neutral palette",
      "Add texture through natural materials",
      "Choose versatile, well-made furniture",
      "Hide everyday clutter in closed storage",
      "Display a few meaningful objects with space",
    ],
    faqs: [
      {
        q: "How do I start a minimalist home?",
        a: "Start with one room or category, such as kitchen counters or a wardrobe, and keep only what you use and value. Give everything remaining a defined home, then live with the result before buying anything new. Small, finished areas build momentum better than attempting the whole home in one exhausting weekend.",
      },
      {
        q: "Can minimalism work with children or pets?",
        a: "Yes, if storage is realistic and materials are washable and durable. Closed boxes for toys, easy-clean rugs and furniture with rounded, sturdy construction help. Minimalism with a family means fewer, hardworking things and quick reset routines, not fragile showroom pieces. Involve children in simple tidying systems they can actually maintain.",
      },
      {
        q: "Is minimalist the same as modern?",
        a: "They overlap but are not identical. Modern is a design style with clean lines and specific furniture forms, while minimalism is a philosophy of owning and displaying less, which can apply to many styles. A minimalist farmhouse or minimalist coastal room is entirely possible, provided possessions stay edited and purposeful.",
      },
    ],
    relatedRooms: ["bedroom", "small-apartment", "home-office"],
    relatedArticles: ["storage-and-organisation", "small-space-decor-tricks", "budget-room-makeover"],
  },
  {
    slug: "scandinavian",
    name: "Scandinavian",
    tagline: "Light, warmth and everyday ease",
    excerpt: "Scandinavian design pairs pale wood, soft neutrals and practical comfort, creating bright rooms that feel cosy through long winters.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80",
    alt: "A Scandinavian style room with pale wood furniture and soft neutral textiles",
    palette: [
      { name: "Nordic White", hex: "#F9F7F2" },
      { name: "Birch", hex: "#E3CBA8" },
      { name: "Fog Grey", hex: "#B9BDB9" },
      { name: "Muted Blue", hex: "#7E97A6" },
      { name: "Charcoal", hex: "#3A3F44" },
    ],
    signature: ["Pale natural wood", "White and soft grey walls", "Wool and linen textiles", "Functional simple furniture", "Plants and natural light", "Cosy layered lighting"],
    sections: [
      {
        h: "Born From Northern Light",
        body: "Scandinavian design developed in countries with long, dark winters, so it maximises daylight and warmth. Pale walls and floors reflect scarce light, while wool, sheepskin-style throws and candles add cosiness. Furniture is simple, functional and often made from light woods such as birch, pine and ash. The result is bright without being stark, and practical without being plain. It suits families and small homes especially well because comfort and storage are built in.",
      },
      {
        h: "Palette: Whites, Wood and Soft Colour",
        body: "Start with warm white or very pale grey walls, light wood floors or furniture, and textiles in oatmeal, grey and muted blue or sage. Black appears in small doses through lighting, frames or chair legs to sharpen the scheme. Natural materials matter more than exact colours: wool, linen, cotton, leather and untreated-looking wood. Avoid glossy finishes and heavy dark furniture, which fight the light, airy feeling the style depends on.",
      },
      {
        h: "Furniture That Works Hard",
        body: "Scandinavian furniture favours tapered legs, curved backs, woven seats and honest joinery. Pieces are sized for real rooms and often stack, fold or store things. A comfortable sofa in pale fabric, a wooden dining set and open shelving for everyday objects form a typical core. Mix vintage finds with new pieces, keeping wood tones in the same family. Comfort is non-negotiable: deep cushions, throws and rugs make simple forms inviting.",
      },
      {
        h: "Hygge: The Cosy Layer",
        body: "The Danish idea of hygge, a feeling of contentment and cosiness, is the soul of the style. Layer throws and cushions, light candles or warm lamps in the evening, and create a reading corner by a window. Plants, ceramics, woven baskets and simple artwork add life without clutter. Keep styling relaxed rather than perfect: a folded blanket, books on the table and a mug within reach. The room should invite you to stay.",
      },
    ],
    checklist: [
      "Paint walls warm white or pale grey",
      "Choose pale wood furniture and flooring",
      "Layer wool, linen and cotton textiles",
      "Add black accents in small doses",
      "Maximise daylight with sheer or light curtains",
      "Create a cosy reading or coffee corner",
      "Style with plants, ceramics and baskets",
    ],
    faqs: [
      {
        q: "How is Scandinavian different from minimalist?",
        a: "Both favour simplicity and light palettes, but Scandinavian design is warmer and more layered, with visible textiles, wood grain, plants and cosy details. Minimalism edits possessions more strictly and often feels starker. Many homes blend the two, keeping Scandinavian warmth with minimalist discipline about clutter and storage.",
      },
      {
        q: "Can Scandinavian style work in a dark room?",
        a: "Yes, it was designed for limited daylight. Pale walls and floors, mirrors, layered warm lighting and light textiles all help. Avoid heavy curtains and dark bulky furniture. A few deeper accents, such as charcoal cushions or black lighting, add contrast so the room does not feel washed out on grey days.",
      },
      {
        q: "What wood tones suit Scandinavian rooms?",
        a: "Pale, natural woods such as birch, ash, pine and light oak are classic choices. Keep tones within one family so pieces relate to each other, and avoid orange or very dark stains. A single darker wood piece can ground the room, but the overall balance should stay light and airy.",
      },
    ],
    relatedRooms: ["living-room", "bedroom", "kids-room"],
    relatedArticles: ["colour-palettes-by-room", "textiles-and-soft-furnishings", "indoor-plants-guide"],
  },
  {
    slug: "bohemian",
    name: "Bohemian",
    tagline: "Collected, colourful and free-spirited",
    excerpt: "Bohemian style layers pattern, texture and travel-inspired finds into relaxed rooms that feel personal rather than prescribed.",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1600&q=80",
    alt: "A bohemian interior with layered textiles, plants and warm earthy colours",
    palette: [
      { name: "Warm Cream", hex: "#F5EAD9" },
      { name: "Terracotta", hex: "#C16A4A" },
      { name: "Mustard", hex: "#D9A441" },
      { name: "Teal", hex: "#2F6F6A" },
      { name: "Plum", hex: "#6B3A5B" },
    ],
    signature: ["Layered patterns and textiles", "Rattan and natural fibres", "Abundant houseplants", "Vintage and handmade finds", "Floor cushions and low seating", "Warm earthy colours"],
    sections: [
      {
        h: "A Collected, Personal Look",
        body: "Bohemian style celebrates the collected home: textiles from travels, vintage furniture, handmade ceramics and art that means something to you. There are few strict rules, but the best boho rooms share warmth, texture and a relaxed approach to matching. Low seating, floor cushions and layered rugs invite lounging. The look should feel accumulated over time rather than bought in one trip, so patience and second-hand hunting are part of the process.",
      },
      {
        h: "Colour and Pattern Without Chaos",
        body: "Boho colour is rich but grounded: terracotta, mustard, teal, plum and warm cream over a neutral base. Pattern mixing works when colours repeat across pieces, so choose a loose palette and let rugs, cushions and throws share tones. Vary pattern scale, pairing a large rug motif with smaller prints. Keep walls and large furniture relatively calm to give textiles room to shine. If the room starts to shout, remove pieces until it sings again.",
      },
      {
        h: "Natural Materials and Plants",
        body: "Rattan, cane, jute, macrame, carved wood and woven baskets give bohemian rooms their texture. Plants are essential, trailing from shelves, grouped in corners and hanging near windows, provided light suits them. Mix pot materials such as terracotta, brass and woven covers. Natural fibres also soften colour and pattern, preventing the scheme from feeling synthetic. Choose durable weaves for high-traffic areas, since delicate pieces will not survive daily family life.",
      },
      {
        h: "Layer Lighting and Comfort",
        body: "Boho lighting is warm and low: lanterns, string lights, rattan pendants and table lamps with fabric shades. Avoid harsh overhead light where possible, or put it on a dimmer. Comfort layers matter too: throws over every seat, cushions in varied sizes and a rug thick enough for floor sitting. Create small nooks for reading or tea. The room should feel like an invitation to slow down, not a stage set.",
      },
    ],
    checklist: [
      "Build a warm earthy palette and repeat it",
      "Layer rugs, throws and cushions generously",
      "Mix rattan, jute, wood and woven textures",
      "Group houseplants where light suits them",
      "Hunt vintage and handmade pieces patiently",
      "Use warm, low, layered lighting",
      "Edit regularly so collected never becomes cluttered",
    ],
    faqs: [
      {
        q: "How do I do bohemian style without clutter?",
        a: "Keep a defined palette, repeat colours across patterns, and give collections breathing room. Closed storage hides everyday mess while textiles and art provide the richness. Edit seasonally: rotate cushions, throws and objects rather than displaying everything at once. If every surface is full, the eye has nowhere to rest and the room feels chaotic.",
      },
      {
        q: "What colours define bohemian style?",
        a: "Warm earthy tones such as terracotta, rust, mustard, olive and teal over cream or warm white are classic. Jewel tones like plum and deep blue also appear. The key is warmth and repetition: choose three or four colours and echo them across rugs, textiles and art so the mix feels intentional.",
      },
      {
        q: "Can boho work in a small apartment?",
        a: "Yes, with editing. Use one layered rug, a textiles-rich sofa corner and vertical plant displays rather than many pieces of furniture. Keep walls light, choose low-profile seating, and store off-season textiles away. A small boho room should feel like a cocoon, not a storage unit for every find.",
      },
    ],
    relatedRooms: ["living-room", "bedroom", "outdoor-patio"],
    relatedArticles: ["textiles-and-soft-furnishings", "indoor-plants-guide", "gallery-wall-layouts"],
  },
  {
    slug: "industrial",
    name: "Industrial",
    tagline: "Raw materials, urban character",
    excerpt: "Industrial style borrows from converted warehouses: exposed brick, black metal, worn wood and honest, hardworking finishes.",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1600&q=80",
    alt: "An industrial style living space with metal accents, wood and neutral upholstery",
    palette: [
      { name: "Brick Red", hex: "#9C4A38" },
      { name: "Raw Concrete", hex: "#A9A49B" },
      { name: "Aged Oak", hex: "#8A6A4F" },
      { name: "Iron Black", hex: "#232323" },
      { name: "Warm White", hex: "#F3EFE7" },
    ],
    signature: ["Exposed brick or concrete", "Black metal frames", "Reclaimed or aged wood", "Edison-style bulb lighting", "Leather upholstery", "Open shelving and pipe details"],
    sections: [
      {
        h: "From Warehouse to Home",
        body: "Industrial style comes from converted factories and warehouses, where brick walls, steel beams, concrete floors and large windows were left exposed. At home, the look celebrates raw, honest materials and visible construction rather than hiding them. It suits open-plan spaces and loft-style buildings naturally, but single elements, such as black metal shelving or a brick-effect wall, can bring character to ordinary rooms. Balance is everything: too much raw material feels cold and unfinished.",
      },
      {
        h: "Materials: Brick, Metal, Wood, Leather",
        body: "The core palette is brick red, concrete grey, aged wood, black iron and warm white, with leather in tan or brown for softness. Repeat black metal across lighting, shelving and chair frames so pieces relate. Wood should look worn rather than polished, and textiles such as wool, linen and canvas soften hard edges. Avoid mixing too many metal finishes; one dominant metal keeps the scheme coherent. Plants and rugs prevent the room feeling like a workshop.",
      },
      {
        h: "Furniture With a Working Past",
        body: "Look for sturdy, utilitarian furniture: metal-frame shelving, wooden trestle tables, leather sofas, stools and storage that resembles lockers or workshop cabinets. Vintage and reclaimed pieces add authenticity, but check stability, cleanliness and safety before use. Wheels, rivets and exposed joints are typical details. Comfort still counts, so pair a leather sofa with cushions and a throw, and choose dining chairs you can sit in through a long meal.",
      },
      {
        h: "Warm the Raw Edges",
        body: "Industrial rooms need deliberate warmth. Layered lighting with warm bulbs, a large rug, curtains or blinds to soften echo, and upholstered pieces all help. Artwork, books and personal objects stop the space feeling like a themed set. In homes without real brick or concrete, use one feature element rather than faking every surface. The goal is character with comfort, a room that works for relaxing as well as looking striking.",
      },
    ],
    checklist: [
      "Feature one raw material as the hero",
      "Repeat black metal across fittings and frames",
      "Choose aged wood and leather for warmth",
      "Soften with rugs, textiles and plants",
      "Use warm bulbs in metal light fittings",
      "Mix vintage finds with comfortable basics",
      "Avoid faking every surface at once",
    ],
    faqs: [
      {
        q: "Can industrial style work in a normal house?",
        a: "Yes, by borrowing elements rather than copying a warehouse. Black metal shelving, a reclaimed wood table, leather seating and Edison-style lighting bring the character without structural change. Keep walls warm and add textiles, so the room stays comfortable. One or two industrial features per room usually reads better than a full theme.",
      },
      {
        q: "How do I stop industrial rooms feeling cold?",
        a: "Add rugs, curtains, upholstered furniture, warm wood and layered warm lighting. Plants and books soften hard materials, and a warm white or cream base balances grey concrete and black metal. Check acoustics too: soft furnishings reduce echo from hard floors and walls, which makes a room feel calmer immediately.",
      },
      {
        q: "What colours suit industrial interiors?",
        a: "Brick red, concrete grey, charcoal, black, aged wood tones and warm white form the base, with tan leather, olive or rust as accents. Keep colour earthy and muted rather than bright. Repeat your accent in textiles or art so the palette feels deliberate across the room.",
      },
    ],
    relatedRooms: ["living-room", "home-office", "kitchen"],
    relatedArticles: ["flooring-guide", "layered-lighting-guide", "decor-mistakes-to-avoid"],
  },
  {
    slug: "coastal",
    name: "Coastal",
    tagline: "Breezy, bright and by the sea",
    excerpt: "Coastal style captures seaside light with sandy neutrals, sea-glass blues, natural fibres and relaxed, comfortable furniture.",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    alt: "A bright coastal style interior with light furniture and blue accents",
    palette: [
      { name: "Sand", hex: "#E6D7BE" },
      { name: "Sea Glass", hex: "#9FC2B8" },
      { name: "Ocean Blue", hex: "#4A7A96" },
      { name: "Driftwood", hex: "#B4A48E" },
      { name: "Shell White", hex: "#FAF7F0" },
    ],
    signature: ["Sandy neutrals and sea blues", "Natural fibres like jute and linen", "Weathered or whitewashed wood", "Stripes in moderation", "Light, airy curtains", "Relaxed slipcovered furniture"],
    sections: [
      {
        h: "Light First, Theme Last",
        body: "Good coastal style is about light and ease, not seashell collections. Rooms feel bright, breezy and unhurried, with pale walls, natural materials and comfortable furniture you can sink into. The palette echoes sand, sky and sea without literal decoration. Keep windows as open as privacy allows, using sheer or linen curtains that move with air. If a room feels like a beach souvenir shop, it has gone too far; aim for a house near the sea, not a set.",
      },
      {
        h: "Palette: Sand, Shell and Sea",
        body: "Build on shell white, sand and driftwood tones, then layer sea-glass green, soft aqua and deeper ocean blue as accents. Stripes work in cushions, rugs or bedding, but use them in moderation alongside plains and subtle textures. Natural fibres such as jute, sisal, rattan and linen reinforce the shoreline feeling. Weathered or whitewashed wood suits furniture and frames. Repeat blues in small doses across the room so the scheme feels connected.",
      },
      {
        h: "Furniture for Bare Feet",
        body: "Coastal furniture is relaxed: slipcovered sofas in washable cotton or linen, woven chairs, wooden side tables and benches that handle sandy feet and wet towels. Durability matters, especially in real beach homes, so choose fabrics that wash and floors that cope with grit. Keep silhouettes simple and generous rather than formal. Storage baskets for blankets, games and beach gear keep the relaxed look from becoming untidy.",
      },
      {
        h: "Style With Restraint",
        body: "A few well-chosen objects beat themed clutter: a large piece of coastal art or photography, a bowl of collected shells, glass vases in sea tones, a woven pendant light. Plants such as grasses or olive-style trees add softness. Layer throws for cool evenings and keep lighting warm after sunset. The room should smell of fresh air and feel calm, whether or not the sea is actually outside the window.",
      },
    ],
    checklist: [
      "Start with shell white and sandy neutrals",
      "Layer sea-glass and ocean blue accents",
      "Use jute, rattan, linen and weathered wood",
      "Choose washable, relaxed upholstery",
      "Keep window treatments light and airy",
      "Use stripes sparingly with plain textures",
      "Style with a few coastal pieces, not a theme",
    ],
    faqs: [
      {
        q: "How do I avoid coastal style looking themed?",
        a: "Focus on light, palette and natural materials rather than literal seaside ornaments. Choose abstract coastal art, sea-toned textiles and weathered wood, and limit shells, anchors or signs to one or two pieces. If you removed the accessories, the room should still feel breezy and calm from its colours and textures alone.",
      },
      {
        q: "What colours work for coastal rooms?",
        a: "Shell white, sand, driftwood and soft grey form the base, with sea-glass green, aqua and ocean blue as accents. Warmer homes suit sandier tones, while bright rooms can handle deeper blues. Test colours in your light, because coastal blues shift dramatically between north-facing and sun-filled rooms.",
      },
      {
        q: "Can coastal style work away from the sea?",
        a: "Absolutely. The light palette, natural fibres and relaxed furniture suit city apartments and country homes alike, especially rooms that need brightening. Keep references subtle and let comfort lead. A coastal-influenced room should feel like a deep breath, wherever it happens to be located.",
      },
    ],
    relatedRooms: ["bathroom", "living-room", "outdoor-patio"],
    relatedArticles: ["colour-palettes-by-room", "curtains-and-window-treatments", "seasonal-home-refresh"],
  },
  {
    slug: "farmhouse",
    name: "Farmhouse",
    tagline: "Warm, practical and welcoming",
    excerpt: "Farmhouse style blends rustic wood, vintage finds and hardworking comfort into homes that feel gathered around the kitchen table.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
    alt: "A farmhouse style interior with wooden furniture and warm neutral tones",
    palette: [
      { name: "Cream", hex: "#F6EFE2" },
      { name: "Weathered Oak", hex: "#B08D63" },
      { name: "Sage", hex: "#9AA87C" },
      { name: "Barn Red", hex: "#9E4A3C" },
      { name: "Iron", hex: "#33302C" },
    ],
    signature: ["Reclaimed and rustic wood", "Apron-front sinks and shaker cabinets", "Vintage and antique finds", "Woven baskets and natural textiles", "Black iron hardware", "Generous family tables"],
    sections: [
      {
        h: "Comfort With a Working Heritage",
        body: "Farmhouse style draws on rural homes where furniture was sturdy, materials were natural and rooms served family life. Today it means warm wood, cream and sage palettes, vintage pieces and an emphasis on gathering, especially around a generous kitchen or dining table. Modern farmhouse keeps the warmth but edits the clutter, mixing rustic textures with cleaner lines. The look should feel lived-in and welcoming, never like a museum of rural props.",
      },
      {
        h: "Palette and Materials",
        body: "Cream, warm white, weathered oak, sage, soft grey and black iron form the base, with barn red or muted blue as occasional accents. Wood appears in beams, tables, floors and shelving, ideally with visible grain and some wear. Linen, cotton, wool and woven baskets soften the scheme. Shiplap or panelling can add character in moderation, but one feature wall usually suffices. Avoid overly distressed finishes on every piece, which quickly looks artificial.",
      },
      {
        h: "Furniture Built for Gathering",
        body: "Choose a large, sturdy table, comfortable chairs or benches, a deep sofa and storage that displays everyday ceramics and linens. Shaker-style cabinets, open shelving and apron-front sinks are kitchen signatures. Vintage dressers, hutches and sideboards add storage with history. Mix old and new so the room functions for modern life: good lighting, comfortable seating and practical storage matter more than authenticity. Pieces should invite use, not demand careful handling.",
      },
      {
        h: "Style Like a Home, Not a Set",
        body: "Farmhouse styling works best with useful, beautiful objects: stoneware, wooden boards, enamel jugs, fresh or dried flowers and folded linens. A gallery wall of family photos or simple landscape art adds personality. Keep signs and novelty items to a minimum, if any. Seasonal touches, such as branches in autumn or greenery in winter, refresh the room naturally. The table should always look ready for people to sit down together.",
      },
    ],
    checklist: [
      "Build on cream, sage and weathered wood",
      "Choose a generous table for gathering",
      "Mix vintage storage with modern comfort",
      "Use black iron hardware and lighting",
      "Layer linen, wool and woven baskets",
      "Display useful stoneware and linens",
      "Keep novelty signs and props minimal",
    ],
    faqs: [
      {
        q: "What is modern farmhouse style?",
        a: "Modern farmhouse combines rustic wood, vintage finds and warm neutrals with cleaner lines, edited styling and contemporary comfort. It keeps signature elements such as shaker cabinets, apron sinks and black hardware, but avoids heavy distressing and clutter. The result suits both country homes and city houses that want warmth without a full rustic theme.",
      },
      {
        q: "How do I add farmhouse style on a budget?",
        a: "Start with paint in warm cream or sage, second-hand wooden furniture, woven baskets and linen textiles. Open shelving, black hardware swaps and vintage ceramics add character cheaply. Focus spending on the table and seating you use daily, and let smaller finds accumulate gradually from charity shops and markets.",
      },
      {
        q: "Which colours suit farmhouse interiors?",
        a: "Warm cream, soft white, sage green, weathered wood tones and black iron are the foundation, with muted red, dusty blue or mustard as accents. Keep colours slightly desaturated so they feel aged and calm. Test creams carefully, since some turn yellow in warm light or grey in north-facing rooms.",
      },
    ],
    relatedRooms: ["kitchen", "dining-room", "entryway"],
    relatedArticles: ["kitchen-styling-guide", "budget-room-makeover", "gallery-wall-layouts"],
  },
  {
    slug: "japandi",
    name: "Japandi",
    tagline: "Where Japanese calm meets Scandinavian warmth",
    excerpt: "Japandi blends Japanese wabi-sabi simplicity with Scandinavian comfort: natural materials, low furniture and serene, uncluttered rooms.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
    alt: "A serene japandi interior with low wooden furniture and soft neutral tones",
    palette: [
      { name: "Rice Paper", hex: "#F4EFE6" },
      { name: "Bamboo", hex: "#D6BE96" },
      { name: "Clay Grey", hex: "#A89F93" },
      { name: "Moss", hex: "#6E7B5E" },
      { name: "Charcoal Brown", hex: "#3B332C" },
    ],
    signature: ["Low-profile wooden furniture", "Natural imperfect materials", "Muted earthy palette", "Paper and fabric lighting", "Uncluttered serene surfaces", "Handmade ceramics"],
    sections: [
      {
        h: "Two Traditions, One Calm",
        body: "Japandi merges Japanese design principles, including wabi-sabi appreciation of imperfection, with Scandinavian warmth and functionality. Rooms are uncluttered but not stark, with natural materials, low furniture and a muted earthy palette. Craftsmanship matters: joinery, ceramics and textiles show the maker's hand. The style suits people who want minimalism with soul, where every object is chosen slowly and kept for years rather than replaced with trends.",
      },
      {
        h: "Palette of Earth and Timber",
        body: "Warm whites, beige, clay grey, bamboo, walnut and soft black form the base, with moss or muted indigo as quiet accents. Wood tones can be deeper than in Scandinavian rooms, adding grounding contrast. Finishes stay matte and tactile: raw linen, unglazed ceramic, stone, paper and woven grass. Avoid glossy surfaces, bright colours and synthetic-looking materials. Colour should feel like it came from nature, even when it is simply painted plaster.",
      },
      {
        h: "Low, Grounded Furniture",
        body: "Japandi furniture sits low: platform beds, low sofas, floor cushions and benches that keep sightlines open and rooms feeling spacious. Slatted wood, curved edges and visible joinery are typical details. Choose fewer pieces with generous proportions rather than many small items. Storage is closed and calm, often in wood tones that blend with walls. Comfort comes from layered natural textiles, not bulky upholstery, so test seating before committing.",
      },
      {
        h: "Style With Intention",
        body: "Styling is sparse and deliberate: a branch in a handmade vase, one artwork with plenty of empty wall, ceramics grouped by tone. Plants are sculptural rather than abundant, such as a single small tree or trailing stem. Lighting is soft and diffused through paper or fabric shades, creating gentle pools rather than bright glare. Leave negative space around objects so each piece can be appreciated. Rituals, like tea or reading corners, shape the layout.",
      },
    ],
    checklist: [
      "Choose low, grounded wooden furniture",
      "Use a muted earthy palette with matte finishes",
      "Favour handmade ceramics and natural textiles",
      "Keep surfaces uncluttered with closed storage",
      "Diffuse light through paper or fabric shades",
      "Style with single sculptural plants or branches",
      "Leave generous negative space around objects",
    ],
    faqs: [
      {
        q: "How is japandi different from Scandinavian?",
        a: "Japandi is moodier and more grounded, with deeper wood tones, lower furniture, earthier colours and Japanese influences such as slatted wood and wabi-sabi imperfection. Scandinavian design is brighter and paler, built around maximising northern light. Both value natural materials, function and calm, so they blend easily in the same home.",
      },
      {
        q: "Can japandi work in a small space?",
        a: "Very well. Low furniture keeps sightlines open, closed storage reduces clutter, and a muted palette makes rooms feel larger. Choose multi-use pieces such as a storage bench, keep styling sparse, and use diffused lighting to soften corners. The discipline of fewer, better objects suits compact homes naturally.",
      },
      {
        q: "What materials define japandi style?",
        a: "Wood in bamboo, oak and walnut tones, raw linen, cotton, stone, unglazed ceramic, paper and woven natural fibres define the style. Finishes should look and feel natural, with visible grain and slight imperfection. Avoid high gloss, chrome and bright synthetics, which break the calm, crafted atmosphere.",
      },
    ],
    relatedRooms: ["bedroom", "bathroom", "living-room"],
    relatedArticles: ["colour-palettes-by-room", "storage-and-organisation", "textiles-and-soft-furnishings"],
  },
  {
    slug: "luxury",
    name: "Luxury",
    tagline: "Refined materials, quiet confidence",
    excerpt: "Luxury interiors layer rich materials, tailored furniture and considered lighting, favouring quality and proportion over show.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
    alt: "An elegant living room with tailored furniture, marble accents and warm lighting",
    palette: [
      { name: "Ivory", hex: "#F5F0E6" },
      { name: "Champagne", hex: "#D9C29A" },
      { name: "Taupe", hex: "#A79B8D" },
      { name: "Deep Emerald", hex: "#1F4A3E" },
      { name: "Espresso", hex: "#33261D" },
    ],
    signature: ["Rich natural materials like marble and brass", "Tailored upholstered furniture", "Layered statement lighting", "Deep accent colours", "Generous curtains and rugs", "Curated art and objects"],
    sections: [
      {
        h: "Luxury Is Quality, Not Quantity",
        body: "A luxurious room feels considered: materials are rich, proportions generous, lighting layered and nothing looks accidental. It does not require a large budget or a mansion, but it does require editing and patience. Spend where hands and eyes land daily, such as seating, bedding, lighting and door hardware. Quiet luxury avoids logos and excess ornament, letting stone, wood, metal and fabric quality speak. Comfort is the ultimate test: a room nobody relaxes in is not luxurious.",
      },
      {
        h: "Materials With Depth",
        body: "Marble, travertine, walnut, brass, velvet, silk-look textiles, leather and wool bring the tactile richness luxury depends on. Mix matte and polished finishes so the room has light and shadow: honed stone with brushed brass, velvet with linen. Keep the palette controlled, usually ivory, taupe and champagne with one deep accent such as emerald, navy or burgundy. Repeat metals consistently, and let natural veining and grain provide pattern instead of busy prints.",
      },
      {
        h: "Tailored Furniture and Proportion",
        body: "Luxury furniture is well-proportioned, deeply comfortable and finished on all sides, with tailored upholstery, piping or channel details used with restraint. Symmetrical arrangements, paired lamps and matching side tables create hotel-like calm in bedrooms and living rooms. Rugs should be large and plush, curtains full and floor-length. Leave space around pieces so quality can be appreciated. One exceptional chair or artwork often elevates a room more than several average additions.",
      },
      {
        h: "Light and Styling Like a Hotel",
        body: "Layered lighting is the fastest route to a luxurious feel: dimmable ceiling light, table lamps, wall lights and accent light for art. Warm bulbs flatter skin, stone and wood. Style surfaces with books, a tray, fresh flowers and a few sculptural objects, keeping everyday clutter hidden. Scent, crisp bedding and thick towels complete the experience in bedrooms and bathrooms. Small rituals of order, such as a turned-down throw, signal care.",
      },
    ],
    checklist: [
      "Invest in seating, bedding and lighting first",
      "Mix matte and polished rich materials",
      "Keep the palette controlled with one deep accent",
      "Use large rugs and full-length curtains",
      "Arrange key pieces with calm symmetry",
      "Layer dimmable warm lighting at several heights",
      "Hide clutter and style surfaces with restraint",
    ],
    faqs: [
      {
        q: "How can I make a room feel luxurious on a budget?",
        a: "Focus on lighting, textiles and editing. Dimmable warm lamps, full curtains, a larger rug, quality cushions and crisp bedding change how a room feels more than ornaments do. Declutter surfaces, add one statement artwork or mirror, and repeat a metal finish across small details for cohesion. Buy slowly and choose quality over quantity.",
      },
      {
        q: "What colours feel luxurious?",
        a: "Ivory, champagne, taupe and warm grey create a rich base, especially with deep emerald, navy, burgundy or espresso accents. Colour feels luxurious when materials are tactile and lighting is warm. Avoid too many competing brights, and test deep colours in evening light, when luxury rooms are most often enjoyed.",
      },
      {
        q: "Is luxury style the same as glam?",
        a: "Not quite. Glam leans into sparkle, mirrored surfaces, crystal and high contrast, while contemporary luxury is quieter, favouring natural materials, tailored forms and restraint. Both value quality and drama, but luxury rooms usually feel calmer and more timeless, with richness coming from texture and proportion rather than shine alone.",
      },
    ],
    relatedRooms: ["living-room", "bedroom", "dining-room"],
    relatedArticles: ["layered-lighting-guide", "mirrors-in-home-decor", "paint-finishes-explained"],
  },
  {
    slug: "vintage",
    name: "Vintage",
    tagline: "Character with a past life",
    excerpt: "Vintage style mixes genuine older pieces with comfortable modern basics, creating rooms full of story, texture and soul.",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80",
    alt: "A vintage inspired living room with character furniture and warm layered textiles",
    palette: [
      { name: "Aged Cream", hex: "#F1E6D2" },
      { name: "Ochre", hex: "#C9973F" },
      { name: "Dusty Teal", hex: "#5F7F7A" },
      { name: "Rosewood", hex: "#7A4A3A" },
      { name: "Faded Olive", hex: "#8A8B6C" },
    ],
    signature: ["Genuine older furniture", "Patina and worn finishes", "Floral and heritage patterns", "Brass and aged metals", "Collected art and objects", "Mixed wood tones"],
    sections: [
      {
        h: "Collected Over Time",
        body: "Vintage style is built slowly, through markets, charity shops, family pieces and patient hunting. Genuine older furniture brings patina, solid construction and character that new reproductions rarely match. The art is in mixing eras so the room feels collected rather than themed: a mid-century chair beside a farmhouse table, an antique mirror over a modern sofa. Modern basics for comfort, such as a good mattress or supportive sofa, keep the home practical.",
      },
      {
        h: "Palette With Patina",
        body: "Aged cream, ochre, dusty teal, faded olive, rosewood and muted floral tones suit vintage rooms. Colours should look slightly softened by time rather than bright and new. Mixed wood tones are welcome if a unifying element, such as a rug or repeated brass, ties them together. Heritage patterns, including florals, checks and stripes, work in cushions, curtains and upholstery. Keep one or two calm surfaces so patterned and patinated pieces can shine.",
      },
      {
        h: "Buy Well and Check Carefully",
        body: "Inspect vintage furniture for stability, woodworm, smells, damaged joints and unsafe wiring in lamps. Solid wood pieces can often be cleaned, waxed or reupholstered for decades more use. Measure carefully, since older pieces were made for different room sizes and doorways. Mix investment finds with inexpensive treasures, and be patient: the right piece at the right price usually appears for those who keep looking. Avoid buying damaged items you cannot realistically repair.",
      },
      {
        h: "Style Stories, Not Clutter",
        body: "Display collections with intention: grouped ceramics, framed prints, stacked books and objects that carry memories. A gallery wall suits vintage rooms, mixing frames and art sizes. Leave breathing room so individual pieces register. Rotate displays seasonally to enjoy more of what you own without crowding. The best vintage homes feel personal and evolving, where every object prompts a story but the room still functions for daily life.",
      },
    ],
    checklist: [
      "Hunt patiently in markets and charity shops",
      "Check vintage pieces for damage and safety",
      "Mix eras rather than copying one decade",
      "Unify mixed woods with a rug or metal finish",
      "Use faded, patinated colours and patterns",
      "Pair vintage finds with modern comfort basics",
      "Display collections with breathing room",
    ],
    faqs: [
      {
        q: "What counts as vintage furniture?",
        a: "Vintage generally describes pieces at least a few decades old that reflect the design of their era, while antique usually means considerably older. Definitions vary, so focus on quality, condition and character rather than labels. Solid construction, honest materials and a look you love matter more than exact age when furnishing a home.",
      },
      {
        q: "How do I mix vintage with modern pieces?",
        a: "Let modern basics provide comfort and calm backgrounds, then add vintage furniture, lighting and art for character. Repeat a colour or material across old and new pieces to connect them. A vintage sideboard with a modern sofa, or antique mirrors over clean-lined furniture, are classic combinations that work in many rooms.",
      },
      {
        q: "Where should I start with vintage style?",
        a: "Start with one strong piece, such as a dresser, armchair or mirror, and build around it. Add textiles in faded patterns, brass details and collected art gradually. Visiting markets with measurements and a short wish list prevents impulse buys that do not fit your rooms or your life.",
      },
    ],
    relatedRooms: ["living-room", "entryway", "dining-room"],
    relatedArticles: ["gallery-wall-layouts", "wall-art-and-gallery-walls", "budget-room-makeover"],
  },
  {
    slug: "mid-century",
    name: "Mid-Century",
    tagline: "Sculptural forms, warm wood",
    excerpt: "Mid-century design celebrates tapered legs, organic curves and warm walnut, balancing playful colour with functional elegance.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80",
    alt: "A mid-century style living room with a low sofa, wooden furniture and warm tones",
    palette: [
      { name: "Warm White", hex: "#F7F1E5" },
      { name: "Walnut", hex: "#7A5238" },
      { name: "Mustard", hex: "#D9A441" },
      { name: "Teal", hex: "#2E6E6A" },
      { name: "Burnt Orange", hex: "#C4622D" },
    ],
    signature: ["Tapered splayed legs", "Organic curved forms", "Warm walnut and teak", "Bold accent colours", "Geometric patterns", "Sculptural lighting"],
    sections: [
      {
        h: "Design for Post-War Living",
        body: "Mid-century modern emerged from the 1940s to the 1960s, when designers used new materials and manufacturing to create functional, beautiful furniture for smaller homes. Signature forms include tapered legs, curved shells, low credenzas and sculptural chairs. The style balances warmth and playfulness: walnut and teak alongside mustard, teal and burnt orange. It remains popular because the proportions suit modern rooms and the pieces mix easily with contemporary basics.",
      },
      {
        h: "Colour and Pattern",
        body: "Start with warm white or pale walls and wood floors, then add confident accents: mustard cushions, a teal chair, burnt orange art. Geometric and abstract patterns in rugs and textiles are classic, used in moderation so furniture forms stay the focus. Walnut and teak tones anchor the scheme, while black metal and brass add definition. Avoid turning the room into a period set; a few strong pieces with modern comfort reads fresher.",
      },
      {
        h: "Furniture as Sculpture",
        body: "Mid-century furniture is meant to be seen from all sides, with finished backs, elegant legs and honest joinery. A low credenza, lounge chair, surfboard coffee table or dining set with sculpted chairs can define a room. Original pieces hold value but reproductions vary in quality, so check construction, comfort and dimensions. Mix one or two statement pieces with simple contemporary upholstery to keep costs and comfort under control.",
      },
      {
        h: "Light, Art and Plants",
        body: "Sculptural lighting is essential: arc floor lamps, sputnik-style pendants, tripod lamps and globe lights all belong to the era. Abstract art, sunburst mirrors and clocks add period character without clutter. Plants in ceramic or brass planters soften the geometry, especially tall varieties in corners. Keep styling edited, since the furniture already provides visual interest. Warm bulbs and layered light prevent the wood tones from feeling heavy in the evening.",
      },
    ],
    checklist: [
      "Feature tapered legs and curved forms",
      "Anchor the room with walnut or teak tones",
      "Add mustard, teal or burnt orange accents",
      "Choose one or two statement furniture pieces",
      "Use sculptural, era-inspired lighting",
      "Add abstract art and geometric textiles",
      "Mix with modern comfort basics",
    ],
    faqs: [
      {
        q: "What defines mid-century modern style?",
        a: "Clean lines, organic curves, tapered legs, warm woods such as walnut and teak, and functional furniture designed for everyday living. Bold accent colours, geometric patterns and sculptural lighting complete the look. The style comes from roughly the 1940s to 1960s, but its proportions and warmth suit contemporary homes remarkably well.",
      },
      {
        q: "How do I use mid-century style without a theme look?",
        a: "Choose a few strong pieces, such as a credenza or lounge chair, and pair them with simple modern sofas, rugs and lighting. Keep accent colours to cushions and art rather than every surface. Editing is key: the furniture forms provide enough character without period props in every corner.",
      },
      {
        q: "Which rooms suit mid-century furniture best?",
        a: "Living rooms and dining rooms show mid-century pieces best, since credenzas, lounge chairs and dining sets have room to be seen. Home offices also suit the style, with sculptural desks and chairs. Bedrooms work with low wooden frames and warm textiles, provided comfort and storage needs are met.",
      },
    ],
    relatedRooms: ["living-room", "dining-room", "home-office"],
    relatedArticles: ["furniture-arrangement-guide", "colour-theory-for-beginners", "wall-art-and-gallery-walls"],
  },
  {
    slug: "contemporary",
    name: "Contemporary",
    tagline: "Of the moment, made to last",
    excerpt: "Contemporary design reflects current living: soft curves, warm neutrals, natural materials and flexible, comfortable layouts.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    alt: "A contemporary interior with soft curves, warm neutrals and layered textures",
    palette: [
      { name: "Warm Greige", hex: "#D8CFC2" },
      { name: "Soft White", hex: "#F8F5F0" },
      { name: "Clay", hex: "#B98A6E" },
      { name: "Sage", hex: "#9CAF88" },
      { name: "Charcoal", hex: "#353535" },
    ],
    signature: ["Soft curved furniture", "Warm neutral palette", "Natural textured materials", "Open flexible layouts", "Layered ambient lighting", "Large-scale art"],
    sections: [
      {
        h: "Design That Moves With Life",
        body: "Contemporary style describes design of the present moment, so it evolves. Current contemporary rooms favour soft curves, warm neutrals, natural materials and layouts built around how people actually live: open-plan gathering, working from home and flexible family space. It borrows from modern, Scandinavian and japandi influences without copying any one era. The risk is chasing trends; the solution is choosing timeless foundations and updating accents as tastes change.",
      },
      {
        h: "Warm Neutrals and Texture",
        body: "Greige, warm white, clay, sage and charcoal form a calm base that flatters natural light. Texture carries the interest: boucle-style fabrics, linen, limewash-look walls, travertine, oak and woven rugs. Curved sofas, arched mirrors and rounded tables soften architecture. Black appears as punctuation in lighting and frames rather than dominating. Keep the palette connected across open-plan zones so the whole space feels intentional rather than assembled room by room.",
      },
      {
        h: "Furniture for Flexible Living",
        body: "Contemporary furniture prioritises comfort and adaptability: deep sofas, swivel chairs, modular seating and tables that extend for guests. Silhouettes are softer than classic modern pieces, with rounded corners and plush upholstery. Storage is integrated and closed to keep open spaces calm. Choose pieces that can move between rooms as life changes. Quality basics in neutral fabrics outlast trend-led statement furniture and accept new cushions and throws gracefully.",
      },
      {
        h: "Style With Large, Calm Gestures",
        body: "Contemporary styling favours fewer, larger gestures: one oversized artwork, a sculptural floor lamp, a generous plant, stacked coffee-table books. Layered lighting, including concealed or low-level sources, creates evening atmosphere. Personal objects are edited and grouped rather than scattered. Seasonal refreshes come from textiles and greenery, not wholesale redecoration. The room should feel current, comfortable and personal, ready for daily life rather than a photograph.",
      },
    ],
    checklist: [
      "Build on warm neutrals and natural texture",
      "Choose soft curves in key furniture pieces",
      "Plan flexible layouts for work and gathering",
      "Use closed, integrated storage",
      "Make one large art or lighting statement",
      "Layer ambient, task and accent lighting",
      "Update accents seasonally, keep foundations timeless",
    ],
    faqs: [
      {
        q: "What is contemporary style in interior design?",
        a: "Contemporary design reflects current tastes and ways of living, so it changes over time. Today it typically means warm neutrals, soft curves, natural materials, open layouts and layered lighting. It draws on modern, Scandinavian and other influences, but prioritises comfort and flexibility for present-day life over strict period rules.",
      },
      {
        q: "How do I keep contemporary design from dating?",
        a: "Invest in timeless foundations: quality neutral furniture, natural materials, good lighting and a connected palette. Express trends through cushions, throws, art and small objects that are easy to change. Avoid committing large surfaces or expensive pieces to short-lived fads, and choose comfort over novelty every time.",
      },
      {
        q: "Contemporary or modern: which should I choose?",
        a: "Choose modern for crisp lines, cooler neutrals and a defined mid-century-rooted look. Choose contemporary for softer curves, warmer tones and flexible family living. Many homes blend both, using modern structure with contemporary comfort. Your architecture, light and daily routines should guide the balance more than labels do.",
      },
    ],
    relatedRooms: ["living-room", "dining-room", "small-apartment"],
    relatedArticles: ["seasonal-home-refresh", "colour-palettes-by-room", "decor-mistakes-to-avoid"],
  },
];
