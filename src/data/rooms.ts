import type { Room } from "./types";

export const rooms: Room[] = [
  {
    slug: "living-room",
    name: "Living Room",
    tagline: "Where the day gathers and unwinds",
    excerpt: "Plan seating, light and colour so your living room works for conversation, rest and everyday life without feeling crowded.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    alt: "A bright living room with a comfortable sofa, layered cushions and warm natural light",
    palette: [
      { name: "Warm White", hex: "#F5F0E8" },
      { name: "Oatmeal", hex: "#D9C7AE" },
      { name: "Sage", hex: "#9CAF88" },
      { name: "Clay", hex: "#B56545" },
      { name: "Charcoal", hex: "#333333" },
    ],
    sections: [
      {
        h: "Start With How You Actually Live",
        body: "Before choosing a sofa or paint colour, list what the room must do each week: watch films, host friends, read, work, or give children space to play. Rank those uses honestly, because a room designed for occasional entertaining often fails daily life. Keep the main activity closest to the best light and the most comfortable seat. Secondary uses can share furniture, such as a console that becomes a desk. When every object earns its place, the room feels calm rather than staged, and future purchases become far easier to judge.",
      },
      {
        h: "Arrange Seating for Conversation",
        body: "Pull furniture away from the walls and group seats so people can talk without raising their voices. A sofa with two chairs angled inward usually works better than a long row facing a screen. Leave clear walking paths, roughly an arm's length behind chairs where possible, so nobody squeezes past. Anchor the group with a rug large enough for at least the front legs of the main pieces. A coffee table within easy reach of every seat keeps drinks, books and remotes from migrating onto the floor.",
      },
      {
        h: "Layer Light at Three Heights",
        body: "One ceiling light flattens a room and makes evenings feel harsh. Combine overhead light for cleaning and tasks, table or floor lamps at seated eye level for reading, and low accent light near shelves or artwork for atmosphere. Put lamps on opposite sides of the seating group so faces are lit evenly. Warm bulbs suit relaxed spaces, while dimmers let the same room shift from bright morning to quiet evening. Keep switches and lamp controls reachable from the sofa, or the best lighting will simply go unused.",
      },
      {
        h: "Add Texture Before More Colour",
        body: "If a living room feels flat, the problem is often texture rather than colour. Mix smooth upholstery with woven throws, a natural fibre rug, timber side tables and one or two ceramic or metal pieces. Repeat each material at least twice so the room reads as intentional. Cushions in varied sizes break up a plain sofa, but keep enough empty seat for people to sit comfortably. Plants add height and softness in corners, provided they receive suitable light and are not blocking doors, radiators or walkways.",
      },
    ],
    checklist: [
      "Measure the room and doorways before buying large furniture",
      "Group seating for conversation, not only for the screen",
      "Choose a rug that anchors the main furniture group",
      "Add light at ceiling, seated and accent heights",
      "Leave clear walking paths through the room",
      "Mix at least three textures across soft furnishings",
      "Keep one surface free for drinks and everyday items",
    ],
    faqs: [
      {
        q: "How big should a living room rug be?",
        a: "Choose a rug large enough that the front legs of the sofa and main chairs sit on it. This visually connects the seating group and stops furniture looking scattered. In a small room, a rug that nearly fills the seating area often looks larger than a small rug floating in the middle, provided a border of floor remains visible around the edges.",
      },
      {
        q: "What is the best sofa position?",
        a: "Place the sofa where it faces the room's main focal point while keeping conversation comfortable. Avoid pushing every piece against walls if space allows a grouped arrangement. Keep the back of the sofa clear of busy walkways where possible, and check sightlines to windows, artwork and any screen from each seat before committing to the layout.",
      },
      {
        q: "How can I make a living room feel warmer?",
        a: "Add warm-toned lighting, layered textiles and natural materials such as wood, wool and linen. Curtains hung close to the ceiling soften hard edges and help the room feel finished. A few personal objects, books and plants also help. Avoid adding many small decorations at once, since clutter can make a warm scheme feel busy instead of welcoming.",
      },
    ],
    relatedArticles: ["sofa-placement-guide", "layered-lighting-guide", "rug-sizing-guide"],
    relatedStyles: ["modern", "scandinavian", "contemporary"],
  },
  {
    slug: "bedroom",
    name: "Bedroom",
    tagline: "A quiet room built for real rest",
    excerpt: "Design a bedroom around sleep first, then add the storage, light and softness that make mornings calmer too.",
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80",
    alt: "A calm bedroom with layered bedding, bedside tables and soft morning light",
    palette: [
      { name: "Cloud", hex: "#EEF0F2" },
      { name: "Mist Blue", hex: "#A8BCC4" },
      { name: "Warm Sand", hex: "#D6C2A8" },
      { name: "Dusty Rose", hex: "#C4A29A" },
      { name: "Deep Slate", hex: "#3D4A52" },
    ],
    sections: [
      {
        h: "Put Sleep at the Centre",
        body: "A bedroom succeeds when it helps you fall asleep and stay asleep. Start with a supportive mattress, breathable bedding suited to your climate, and pillows that keep your head and neck comfortable. Keep the bed away from direct draughts and noisy walls where possible. Darkening curtains or blinds matter if street light enters early. Reserve the brightest colours and busiest patterns for small accents, so the view from the pillow stays restful and the room signals rest rather than work.",
      },
      {
        h: "Plan Storage Around Routines",
        body: "Think through getting dressed, reading in bed and putting clothes away at night. Wardrobe space should match what you own, with hanging, folded and shoe storage separated so everything is visible. A chair or bench prevents clothes landing on the floor, while a lidded basket hides laundry. Bedside tables need room for a lamp, book, water and phone charging without crowding. If space is tight, wall shelves and under-bed boxes work well, but leave enough clearance to clean underneath easily.",
      },
      {
        h: "Use Soft, Controllable Light",
        body: "Bedrooms need bright light for dressing and gentle light for winding down. A ceiling fitting with a dimmer, plus bedside lamps with shades, covers both needs. Position reading lamps so light falls on the page rather than into your partner's eyes. Warm bulbs feel relaxing in the evening, while daylight from a window helps mornings feel natural. If you wake before dawn, a small low-level light on the route to the bathroom avoids switching on harsh overhead lighting.",
      },
      {
        h: "Keep the Palette Quiet",
        body: "Muted colours tend to suit bedrooms because they recede rather than demand attention. Soft whites, warm greys, pale blues and gentle greens all pair well with natural bedding. Add depth through texture: linen, cotton, a knitted throw and a rug beside the bed. One deeper tone on cushions, artwork or a headboard gives focus without overwhelming the room. Test paint samples beside the bed in morning and evening light, since colours shift noticeably across the day.",
      },
    ],
    checklist: [
      "Prioritise mattress, pillows and breathable bedding",
      "Fit curtains or blinds that darken the room well",
      "Give each side of the bed light and surface space",
      "Match wardrobe storage to the clothes you own",
      "Add a rug where feet land in the morning",
      "Keep work equipment out of sight if possible",
      "Choose a quiet palette and layer texture instead",
    ],
    faqs: [
      {
        q: "Where should the bed go in a bedroom?",
        a: "Place the bed with the headboard against a solid wall where possible, with access from both sides if two people share it. Avoid blocking windows, radiators or wardrobe doors. Facing the door without being directly in line with it often feels comfortable, but room shape and storage needs should decide the final position.",
      },
      {
        q: "How can I make a small bedroom feel bigger?",
        a: "Use light, low-contrast colours, keep furniture legs visible where possible, and avoid oversized pieces that block movement. A mirror can reflect window light, while wall-mounted shelves save floor space. Keep surfaces mostly clear and store seasonal items elsewhere, because visual clutter makes a compact bedroom feel smaller than its measurements suggest.",
      },
      {
        q: "What colours are best for sleep?",
        a: "Soft, muted colours such as warm white, pale blue, sage and gentle grey are popular because they feel calm and work with many bedding choices. Personal preference matters most, so choose tones you find relaxing. Test samples in evening light, and keep strong contrast for small accents rather than large walls beside the bed.",
      },
    ],
    relatedArticles: ["bedroom-sleep-setup", "curtains-and-window-treatments", "textiles-and-soft-furnishings"],
    relatedStyles: ["minimalist", "japandi", "scandinavian"],
  },
  {
    slug: "kitchen",
    name: "Kitchen",
    tagline: "Beautiful, practical and ready to cook",
    excerpt: "Style a kitchen that supports real cooking, with clear work zones, durable surfaces and warmth beyond the cabinets.",
    image: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=80",
    alt: "A welcoming kitchen with timber surfaces, open shelving and everyday cooking items",
    palette: [
      { name: "Porcelain", hex: "#F7F4EE" },
      { name: "Oak", hex: "#C8A87C" },
      { name: "Eucalyptus", hex: "#7D9B8A" },
      { name: "Terracotta", hex: "#C17C5C" },
      { name: "Graphite", hex: "#3A3A3A" },
    ],
    sections: [
      {
        h: "Organise by Work Zones",
        body: "Group the kitchen by task rather than by object type alone. Keep knives, boards and mixing bowls near the main preparation surface, pans near the hob, and dishes near the dishwasher or sink. Everyday items should be reachable without bending or climbing, while rarely used equipment can live higher or further away. Clear counters matter more than perfect cupboards, so give small appliances a defined home and return them after use. A well-zoned kitchen makes cooking faster and tidying far less frustrating.",
      },
      {
        h: "Choose Surfaces You Can Maintain",
        body: "Kitchen materials face heat, water, oils and daily knocks, so beauty must survive real use. Consider how a worktop handles stains, scratches and hot pans, and how much sealing or special cleaning it needs. Matte finishes often hide fingerprints better than high gloss. Floors should offer grip when wet and cope with dropped items. Before committing, take samples home, test them under your lighting, and imagine wiping them after a busy family meal rather than in a showroom.",
      },
      {
        h: "Light Tasks, Not Just the Room",
        body: "Ceiling lights alone cast shadows exactly where you chop and read recipes. Add focused light under wall cabinets or shelves over preparation areas, and make sure the hob and sink are clearly lit. Pendant lights over an island or table add warmth and define where people gather. Use consistent bulb colour across the kitchen so food and finishes look natural. Dimmers help an open-plan kitchen soften in the evening once cooking is finished and the room becomes social.",
      },
      {
        h: "Style With Useful Objects",
        body: "The most convincing kitchen styling is practical: a bowl of fruit, wooden boards leaning by the wall, herbs near the window and a crock of utensils by the hob. Limit open shelves to items you use and can keep dust-free. Repeat one or two materials, such as oak and black metal, across handles, stools and lighting for cohesion. A washable runner softens hard floors and adds colour, but keep it flat and secure so it never becomes a trip hazard.",
      },
    ],
    checklist: [
      "Zone storage around preparation, cooking and washing up",
      "Keep everyday items within easy reach",
      "Choose worktops and floors you can maintain",
      "Add task lighting over counters, hob and sink",
      "Clear counters by giving appliances a home",
      "Style open shelves with items you actually use",
      "Use a secure, washable runner on hard floors",
    ],
    faqs: [
      {
        q: "How can I make a kitchen feel warmer?",
        a: "Add wood, woven textures and warm lighting to balance hard cabinets and stone. A runner, linen tea towels, stools with upholstered seats and a few plants all soften the room. Keep colours connected to adjoining spaces in open-plan homes, and avoid filling every surface, since clear counters still need to look calm.",
      },
      {
        q: "What should stay on kitchen counters?",
        a: "Keep only items used daily, such as a kettle, chopping board or utensil crock, and group them neatly near where they are used. Everything else earns cupboard or drawer space. Clear preparation room beside the hob and sink is more valuable than display space, especially in a small kitchen where surfaces fill quickly.",
      },
      {
        q: "Are open shelves practical in a kitchen?",
        a: "Open shelves work well for everyday dishes and glasses that are used and washed often. They suit lighter, edited collections and need regular dusting. Heavy pans, rarely used equipment and food packaging are usually better behind doors. Keep shelves away from the hob where possible, because cooking grease settles on exposed items.",
      },
    ],
    relatedArticles: ["kitchen-styling-guide", "storage-and-organisation", "flooring-guide"],
    relatedStyles: ["farmhouse", "modern", "scandinavian"],
  },
  {
    slug: "bathroom",
    name: "Bathroom",
    tagline: "Calm, clean and quietly restorative",
    excerpt: "Turn a hardworking bathroom into a calm daily ritual with smart storage, flattering light and moisture-friendly materials.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=80",
    alt: "A serene bathroom with a freestanding bath, pale tiles and natural textures",
    palette: [
      { name: "Stone White", hex: "#F2EFE9" },
      { name: "Pale Aqua", hex: "#B7D3D0" },
      { name: "Sand", hex: "#D8C6A5" },
      { name: "Moss", hex: "#6F8266" },
      { name: "Slate", hex: "#46525A" },
    ],
    sections: [
      {
        h: "Design for Moisture First",
        body: "Bathrooms punish materials that cannot handle steam, splashes and frequent cleaning. Choose paint, flooring, grout and furniture rated for humid rooms, and ventilate properly so moisture leaves instead of settling into walls. Keep timber sealed, metals suitable for wet areas, and textiles easy to wash. Good extraction and a window that opens, where available, protect both the room and your health. Decorative choices last longer when the practical foundations are right, so solve ventilation and waterproofing before styling.",
      },
      {
        h: "Make Storage Disappear",
        body: "Toiletries multiply quickly, so plan closed storage for cleaning products, spare towels and medicines, plus open or tray storage for daily items. A vanity with drawers usually beats a pedestal basin for keeping surfaces clear. Use matching bottles or a simple tray to calm visual noise around the sink. Hooks behind the door, a rail near the shower and a small stool for folded towels all help. Leave some empty shelf space, because storage packed to the edge always looks untidy.",
      },
      {
        h: "Light the Mirror Properly",
        body: "A single ceiling light creates shadows under the eyes, which is unhelpful for shaving or makeup. Lights on both sides of the mirror, or a well-placed fitting above it, give more even illumination. Choose bulbs that render skin tones naturally and add a dimmer or separate low light for baths. Any electrical fittings must be suitable for bathroom zones and installed safely. A mirror large enough for the basin width also reflects light and makes a compact room feel more open.",
      },
      {
        h: "Add Spa Calm Without Clutter",
        body: "A spa feeling comes from order, texture and scent rather than many accessories. Thick towels in one colour, a wooden bath caddy, a plant that tolerates humidity and a single candle can be enough. Keep the bath edge and shower shelf edited to what you use. Natural materials such as stone, bamboo and linen soften tiles and porcelain. Choose one calm colour family and repeat it across towels, mat and accessories so the room feels composed even on busy mornings.",
      },
    ],
    checklist: [
      "Check ventilation and moisture-rated materials first",
      "Provide closed storage for cleaning and spare items",
      "Keep daily toiletries on one tray or shelf",
      "Light both sides of the mirror evenly",
      "Hang towels where air can circulate around them",
      "Choose a washable mat with reliable grip",
      "Edit accessories to a calm, repeated colour family",
    ],
    faqs: [
      {
        q: "How can I make a small bathroom feel larger?",
        a: "Use pale, low-contrast finishes, a large mirror and wall-hung storage where possible so more floor stays visible. Clear glass shower screens interrupt sightlines less than curtains or frosted panels. Keep surfaces edited, store spares elsewhere, and choose one flooring material throughout, since visual breaks make compact bathrooms feel even smaller.",
      },
      {
        q: "What plants suit a bathroom?",
        a: "Plants that enjoy humidity and indirect light, such as ferns, pothos and peace lilies, often suit bathrooms with a window. Check light levels honestly, because a windowless room rarely supports healthy plants for long. Keep pots away from direct shower spray, ensure drainage, and wipe leaves occasionally so dust does not block light.",
      },
      {
        q: "How do I stop bathroom clutter?",
        a: "Give every category a home: daily items on a tray, spares in closed storage, cleaning products together and laundry in a lidded basket. Decant only what you use, discard expired products regularly, and resist keeping duplicates by the sink. A weekly five-minute reset keeps surfaces clear and makes cleaning much faster.",
      },
    ],
    relatedArticles: ["spa-bathroom-guide", "mirrors-in-home-decor", "storage-and-organisation"],
    relatedStyles: ["minimalist", "coastal", "japandi"],
  },
  {
    slug: "dining-room",
    name: "Dining Room",
    tagline: "Meals that linger a little longer",
    excerpt: "Create a dining space that fits your table, your guests and your everyday meals, with light that flatters both food and faces.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80",
    alt: "An inviting dining room with a wooden table, comfortable chairs and pendant lighting",
    palette: [
      { name: "Cream", hex: "#F6EFE3" },
      { name: "Honey Oak", hex: "#B98A5A" },
      { name: "Olive", hex: "#7A7E5A" },
      { name: "Burgundy", hex: "#722F37" },
      { name: "Ink", hex: "#2B2B2B" },
    ],
    sections: [
      {
        h: "Size the Table to the Room",
        body: "Measure the room before falling for a table, and allow space to pull chairs out and walk behind seated guests. A table that fits daily life but extends for visitors suits many homes better than a permanently oversized one. Round tables encourage conversation and ease movement in square rooms, while rectangular tables suit long spaces and bench seating. Check door swings, radiators and serving routes from the kitchen. Comfortable spacing makes even a simple meal feel generous rather than cramped.",
      },
      {
        h: "Choose Chairs People Can Sit In",
        body: "Dining chairs should support a long meal, not just look good in photographs. Test seat height against the table so forearms rest naturally and knees clear the apron underneath. Upholstered seats add comfort and soften sound, while wipeable finishes suit family life. Mixing chair styles can work if seat heights align and one material or colour repeats. Keep spare chairs accessible for guests, but avoid crowding the table daily with seats nobody uses.",
      },
      {
        h: "Hang Light Over the Table",
        body: "A pendant or chandelier centred over the table anchors the room and pools light where food is served. Hang it low enough to feel intimate but high enough that seated guests can see each other across the table. Dimmers are essential, because bright light suits homework and board games while softer light suits dinner. Add wall lights, candles or a lamp on a sideboard for background glow. Avoid a single harsh ceiling fitting that leaves faces in shadow.",
      },
      {
        h: "Style the Table Simply",
        body: "A dining table looks best when it can be used without a major clear-up. Keep a low centrepiece that does not block conversation, such as a bowl, small plant or grouped candles. A runner or placemats protect the surface and add texture. Store serving dishes, napkins and cutlery in a nearby sideboard so setting the table takes minutes. Artwork or a mirror on one wall gives the room identity, especially when the dining area shares space with a kitchen or living room.",
      },
    ],
    checklist: [
      "Measure for chairs pulled out and walking space",
      "Match table shape to room shape and daily use",
      "Test chair height and comfort before buying a set",
      "Centre a dimmable pendant over the table",
      "Keep centrepieces low enough for conversation",
      "Store table linen and serving pieces nearby",
      "Add one focal wall with art or a mirror",
    ],
    faqs: [
      {
        q: "How much space do dining chairs need?",
        a: "Allow enough room behind each chair for a person to stand and walk past comfortably, ideally around a metre from table edge to wall or furniture. Tight rooms can still work with benches or chairs that tuck fully under the table. Test the layout with tape on the floor before buying, including door swings.",
      },
      {
        q: "Should a dining room have a rug?",
        a: "A rug can define the dining area, soften sound and add colour, especially in open-plan spaces. Choose one large enough that chair legs stay on it when pulled out, with a low pile that lets chairs move easily. In homes with young children or frequent spills, a washable or flatweave rug is usually more practical.",
      },
      {
        q: "How do I style a dining table for everyday use?",
        a: "Keep a simple runner, a low bowl or plant and perhaps grouped candles, leaving most of the surface ready for meals or work. Choose items you can move in one trip when guests arrive. Everyday styling should protect the table, add a little texture and never require a full reset before dinner.",
      },
    ],
    relatedArticles: ["furniture-arrangement-guide", "layered-lighting-guide", "wall-art-and-gallery-walls"],
    relatedStyles: ["farmhouse", "mid-century", "contemporary"],
  },
  {
    slug: "home-office",
    name: "Home Office",
    tagline: "Focused work, comfortable hours",
    excerpt: "Build a home office that supports posture, concentration and video calls, then closes down cleanly at the end of the day.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    alt: "A tidy home office with a wooden desk, supportive chair and shelves",
    palette: [
      { name: "Paper White", hex: "#F8F7F4" },
      { name: "Light Oak", hex: "#D3B48C" },
      { name: "Sage Grey", hex: "#A3B0A0" },
      { name: "Denim", hex: "#4A6572" },
      { name: "Charcoal", hex: "#2F3336" },
    ],
    sections: [
      {
        h: "Set Up Ergonomics First",
        body: "Comfort decides whether a home office works for a full day. Choose a chair that supports your lower back, lets feet rest flat and adjusts to desk height. Position the screen roughly an arm's length away, with the top near eye level, and keep keyboard and mouse close so shoulders stay relaxed. A separate keyboard and laptop stand help if you work from a laptop. Small adjustments matter more than expensive accessories, so test the setup over a real working day.",
      },
      {
        h: "Place the Desk for Light and Calls",
        body: "Daylight lifts energy, but direct sun on a screen causes glare and eye strain. Position the desk side-on to a window where possible, with blinds or sheer curtains to control brightness. For video calls, face a soft light source and keep the background tidy and not too personal. Avoid sitting with a bright window directly behind you, which silhouettes your face. A desk lamp with an adjustable arm covers paperwork and darker winter afternoons.",
      },
      {
        h: "Store Work Out of Sight",
        body: "Papers, cables and chargers quickly make a room feel chaotic. Give documents a tray or file box, keep daily tools in one drawer or caddy, and route cables into a box or channel so they disappear. Closed storage suits shared rooms because work can vanish at the end of the day. Label shelves and boxes so tidying takes minutes. A clear desk at the start of work is a small ritual that helps concentration and makes the room easier to clean.",
      },
      {
        h: "Add Personality Without Distraction",
        body: "A home office should feel like yours, not a borrowed cubicle. Artwork, a plant, a rug and a comfortable throw can soften a functional setup. Choose colours that help you focus: many people prefer calm neutrals with one energising accent. Keep inspiring objects in view but move visual clutter behind you or into storage. If the office doubles as a guest room, choose furniture that converts easily and keep bedding stored nearby.",
      },
    ],
    checklist: [
      "Adjust chair, desk and screen for comfortable posture",
      "Position the desk side-on to window light",
      "Add an adjustable lamp for paperwork",
      "Hide cables in a box or channel",
      "Give papers and tools defined storage",
      "Check your video call background and lighting",
      "Create an end-of-day tidy routine",
    ],
    faqs: [
      {
        q: "Where is the best place for a desk at home?",
        a: "Choose a spot with daylight, minimal household traffic and enough room for a proper chair. Side-on to a window usually balances light and glare. If the desk shares a bedroom or living room, a corner with closed storage helps separate work from rest and makes the space easier to reset after hours.",
      },
      {
        q: "How can I make a small home office comfortable?",
        a: "Use a compact but supportive chair, a desk only as deep as you need, and wall shelves instead of floor storage. A laptop stand with separate keyboard improves posture without taking much space. Keep cables managed, surfaces clear and lighting adjustable, because small rooms feel calmer when every item has a defined place.",
      },
      {
        q: "What colours help concentration?",
        a: "Calm neutrals, soft greens and muted blues are popular for focused work, with a stronger accent for energy. Personal response matters, so test colours in your room's light before painting. Keep the wall behind your screen relatively plain, and place artwork where you can enjoy it during breaks without constant distraction.",
      },
    ],
    relatedArticles: ["home-office-ergonomics", "storage-and-organisation", "layered-lighting-guide"],
    relatedStyles: ["minimalist", "scandinavian", "industrial"],
  },
  {
    slug: "entryway",
    name: "Entryway",
    tagline: "A warm welcome, an organised exit",
    excerpt: "Make the first few steps into your home calm and practical, with storage for coats, shoes, keys and daily clutter.",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=80",
    alt: "A neat entryway with a console table, mirror and woven storage baskets",
    palette: [
      { name: "Warm White", hex: "#FAF6EF" },
      { name: "Natural Linen", hex: "#E2D5C0" },
      { name: "Olive", hex: "#7C8461" },
      { name: "Rust", hex: "#A85B3F" },
      { name: "Near Black", hex: "#262626" },
    ],
    sections: [
      {
        h: "Solve the Landing Zone",
        body: "Every entryway needs a place for keys, post, bags and the items you carry daily. A slim console, wall shelf or small cabinet creates that landing zone without blocking the door. Add a tray or bowl for keys so they stop travelling around the house. Hooks at reachable heights handle coats and bags better than a crowded rail. Think about the exact sequence of arriving home, then place storage where your hands naturally want to drop things.",
      },
      {
        h: "Contain Shoes and Coats",
        body: "Shoes and coats are the usual source of entryway chaos. Closed shoe storage looks calmer and keeps dust contained, while open racks suit busy households that need speed. Allow one pair per person by the door and store the rest elsewhere. A bench makes putting shoes on easier and can hide storage inside. Ventilation matters for damp footwear, so avoid sealing wet shoes into airtight boxes. A washable mat inside the door protects floors and defines the threshold.",
      },
      {
        h: "Use a Mirror and Good Light",
        body: "A mirror near the door is practical for last checks and helps bounce light into what is often the darkest part of a home. Hang it where it reflects a window, artwork or a tidy wall rather than clutter. Lighting should be welcoming and bright enough to find keys and read post. A ceiling fitting plus a small lamp on a console works well where space allows. Warm bulbs make the arrival feel friendly, especially on dark winter evenings.",
      },
      {
        h: "Set the Tone for the Home",
        body: "The entryway introduces your home's colours and character, so borrow tones from adjoining rooms for a connected feel. Artwork, a runner, a plant or a favourite object can make a narrow hall feel intentional. Keep the palette simple if space is tight, and let one statement piece do the work. Durable, wipeable finishes matter where bags brush walls and muddy shoes land. A calm, considered entrance also makes leaving home feel more organised.",
      },
    ],
    checklist: [
      "Create a landing zone for keys, post and bags",
      "Provide hooks at practical heights",
      "Limit door-side shoes to everyday pairs",
      "Add a bench or seat if space allows",
      "Hang a mirror that reflects light or art",
      "Use a washable mat inside the door",
      "Choose durable, wipeable wall finishes",
    ],
    faqs: [
      {
        q: "How do I organise a tiny entryway?",
        a: "Use vertical space with hooks, a narrow shelf and a mirror, and keep floor storage slim. Limit coats and shoes by the door to what you use this week. A small tray for keys and a wall-mounted organiser for post prevent piles. Clear the zone weekly, because small entryways show clutter immediately.",
      },
      {
        q: "What should every entryway have?",
        a: "Most entryways benefit from hooks for coats, contained shoe storage, a landing surface for keys and post, a mirror and good lighting. A mat protects flooring and a bench helps with shoes. Adapt the list to your household: dog owners may need lead and towel storage, while families often need school bag hooks.",
      },
      {
        q: "How can I make a dark hallway feel brighter?",
        a: "Use light, warm paint, a mirror positioned to reflect light, and layered lighting rather than one dim ceiling bulb. Pale runners and artwork with light backgrounds help. Keep storage closed or edited so the hall does not feel crowded, and choose bulbs that render colours warmly rather than cold and grey.",
      },
    ],
    relatedArticles: ["storage-and-organisation", "mirrors-in-home-decor", "colour-palettes-by-room"],
    relatedStyles: ["farmhouse", "scandinavian", "vintage"],
  },
  {
    slug: "kids-room",
    name: "Kids Room",
    tagline: "Playful now, flexible as they grow",
    excerpt: "Design a child's room that supports sleep, play and study, with storage children can use and choices that grow with them.",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=80",
    alt: "A cheerful child's bedroom with a cosy bed, storage and soft colours",
    palette: [
      { name: "Soft Cream", hex: "#FFF6E9" },
      { name: "Butter", hex: "#F2D492" },
      { name: "Sky", hex: "#A9C7E8" },
      { name: "Coral", hex: "#E88B7D" },
      { name: "Forest", hex: "#4F6B54" },
    ],
    sections: [
      {
        h: "Plan Zones for Sleep, Play and Study",
        body: "Children use bedrooms for everything, so clear zones help the room work. Keep the bed in the calmest corner, play space where toys can spread without blocking the door, and a desk near daylight as schoolwork grows. A rug defines the play area and softens falls. Reading corners with cushions and a small bookcase encourage quiet time. Zones can be simple and flexible, but each activity needs a home or the whole room becomes storage.",
      },
      {
        h: "Choose Storage Children Can Use",
        body: "Storage only works if children can reach and understand it. Low open boxes, labelled baskets and shelves at child height make tidying achievable. Group toys by type, rotate some out of sight to reduce overwhelm, and keep daily clothes in drawers children can open safely. Anchor tall furniture to the wall and avoid heavy items on high shelves. Involving children in choosing labels and categories makes them more likely to put things away.",
      },
      {
        h: "Pick Colours That Grow Up",
        body: "A calm base of warm white, soft grey or pale colour lets bedding, artwork and toys provide the fun, and those are easy to change as tastes evolve. Add colour through cushions, curtains, a rug and removable wall art rather than committing every wall to a theme. Involve your child in choices within a palette you can live with. Test colours in daylight and evening light, since saturated shades can feel intense in a room meant for sleep.",
      },
      {
        h: "Make It Safe and Easy to Clean",
        body: "Choose washable paint, removable cushion covers and flooring that copes with spills and crafts. Secure cords, anchor furniture, cover sharp corners where needed and keep small items away from younger children. Blackout curtains help sleep in bright months, while a night light can comfort children who dislike the dark. Durable, repairable furniture usually outlasts themed pieces. A room that cleans up quickly leaves more time for play and rest.",
      },
    ],
    checklist: [
      "Create clear sleep, play and study zones",
      "Use low, labelled storage children can reach",
      "Anchor tall furniture securely to walls",
      "Choose a calm base colour that can grow up",
      "Fit blackout curtains for better sleep",
      "Pick washable, durable finishes and fabrics",
      "Rotate toys to reduce clutter and overwhelm",
    ],
    faqs: [
      {
        q: "How do I design a kids room that lasts?",
        a: "Invest in a good bed, storage and lighting, and keep walls and large furniture in flexible colours. Let bedding, art and accessories carry current interests, because they are cheaper and easier to update. Choose furniture that adapts, such as extendable beds or desks that adjust, and leave space for changing hobbies.",
      },
      {
        q: "How much storage does a child's room need?",
        a: "Enough for clothes, toys, books and school items to each have a visible home, with some empty space for growth. If storage is constantly overflowing, editing and rotating items usually helps more than buying bigger furniture. Low, open storage suits young children, while older children may prefer drawers and closed cupboards.",
      },
      {
        q: "What colours work best in a kids room?",
        a: "Soft, cheerful colours with a calm base tend to work well, balancing playfulness with sleep. Warm white, pale yellow, soft blue, sage and muted coral are flexible choices. Let your child help choose accents, and avoid covering every surface in one saturated colour, which can feel overwhelming in a small room.",
      },
    ],
    relatedArticles: ["storage-and-organisation", "colour-theory-for-beginners", "budget-room-makeover"],
    relatedStyles: ["scandinavian", "bohemian", "modern"],
  },
  {
    slug: "outdoor-patio",
    name: "Outdoor Patio",
    tagline: "An extra room under the sky",
    excerpt: "Turn a patio, terrace or balcony into a comfortable outdoor room for eating, relaxing and gathering in every season you can.",
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1600&q=80",
    alt: "A relaxed patio with outdoor seating, plants and warm evening light",
    palette: [
      { name: "Limestone", hex: "#E8E0D0" },
      { name: "Terracotta", hex: "#C07856" },
      { name: "Olive Leaf", hex: "#7A8450" },
      { name: "Sky Blue", hex: "#8FB4C7" },
      { name: "Teak Brown", hex: "#8A6242" },
    ],
    sections: [
      {
        h: "Treat It Like a Room",
        body: "The best patios follow indoor logic: a defined seating area, a surface for drinks, lighting and a sense of enclosure. An outdoor rug, grouped furniture and planters at the edges create boundaries without walls. Decide whether the space is mainly for dining, lounging or both, then size furniture to leave walking room. Shade matters as much as seating, so plan for sun at the times you will actually use the space, not just at midday.",
      },
      {
        h: "Choose Weather-Ready Materials",
        body: "Outdoor furniture must handle sun, rain and temperature swings. Look for frames and fabrics made for exterior use, cushions that dry quickly or store easily, and finishes you can clean without special products. Timber needs periodic care, metal can heat up in strong sun, and woven synthetics vary in quality. Storage boxes or covers extend the life of cushions. In exposed spots, weight and stability matter, because lightweight pieces travel in high winds.",
      },
      {
        h: "Layer Shade, Light and Warmth",
        body: "Comfort extends the hours a patio gets used. Umbrellas, pergolas, shade sails or tall planting soften harsh sun, while string lights, lanterns and solar lamps create evening atmosphere. Outdoor heaters or a fire feature can stretch the season where local rules and safety allow. Keep flames and heaters well away from furniture and planting, and never leave them unattended. A basket of blankets near the door encourages people to stay out after sunset.",
      },
      {
        h: "Plant for Privacy and Scent",
        body: "Plants turn a paved area into a garden room. Tall grasses, small trees in pots and climbing plants screen neighbours and soften fences. Herbs near seating or a barbecue add scent and usefulness, while flowering pots bring seasonal colour. Group pots with similar watering needs and ensure drainage so roots do not rot. Choose plants suited to your climate and light levels, and consider wildlife-friendly varieties that support bees and other pollinators.",
      },
    ],
    checklist: [
      "Define seating and dining zones like indoor rooms",
      "Plan shade for the hours you will use it",
      "Choose furniture and fabrics made for outdoors",
      "Provide storage or covers for cushions",
      "Add layered lighting for evenings",
      "Plant for privacy, scent and seasonal colour",
      "Keep heaters and flames safely positioned",
    ],
    faqs: [
      {
        q: "How can I make a small patio feel bigger?",
        a: "Use folding or stackable furniture, keep the floor pattern simple, and choose pieces with visible legs so the space feels open. Vertical planting and wall-mounted lights save floor area. Limit the colour palette, keep walkways clear, and choose one main function, such as lounging or dining, rather than crowding in both.",
      },
      {
        q: "What furniture lasts outdoors?",
        a: "Furniture made for exterior use, with rust-resistant frames, UV-stable fabrics and cushions that dry or store easily, generally lasts longest. Covers and dry storage help in wet climates. Whatever you choose, check weight for windy spots, comfort for long sits, and how easily surfaces clean after pollen, rain and barbecue smoke.",
      },
      {
        q: "How do I add privacy to a patio?",
        a: "Combine tall planting, trellis with climbers, outdoor screens or a pergola to block key sightlines without enclosing the whole space. Position seating so your back is protected and views face planting or sky. Check local rules for fences and structures, and talk to neighbours where a screen affects shared boundaries.",
      },
    ],
    relatedArticles: ["indoor-plants-guide", "seasonal-home-refresh", "textiles-and-soft-furnishings"],
    relatedStyles: ["coastal", "bohemian", "farmhouse"],
  },
  {
    slug: "small-apartment",
    name: "Small Apartment",
    tagline: "Small footprint, full life",
    excerpt: "Make every metre count with flexible furniture, honest storage and layouts that keep a compact home feeling open.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    alt: "A compact apartment living area with a sofa, shelving and natural light",
    palette: [
      { name: "Bright White", hex: "#FAFAF7" },
      { name: "Pale Ash", hex: "#D8D2C4" },
      { name: "Soft Blue", hex: "#9FB6C3" },
      { name: "Warm Mustard", hex: "#D9A441" },
      { name: "Graphite", hex: "#3C4043" },
    ],
    sections: [
      {
        h: "Give Every Area a Job",
        body: "Small apartments work when each zone has a clear purpose, even without walls. Use rugs, lighting, shelving or a change of furniture direction to separate sleeping, working, eating and relaxing. Avoid duplicating functions, such as a dining table and a desk doing the same job badly. Keep daily routines in mind: where you dress, charge devices, exercise and host a friend. A plan drawn to scale, even on paper, prevents expensive furniture mistakes.",
      },
      {
        h: "Choose Furniture That Flexes",
        body: "Multi-use furniture earns its keep in compact homes: a sofa bed for guests, a drop-leaf or extending table, storage ottomans and nesting side tables. Prioritise pieces you use daily over occasional items that dominate the room. Visible legs, glass or open shelving keep sightlines long. Measure lifts, stairwells and doorways before ordering, and check that drawers and doors open fully in the planned position. One well-chosen larger piece often beats several small, awkward ones.",
      },
      {
        h: "Use Height and Hidden Storage",
        body: "When floor space runs out, walls and the space under furniture become storage. Tall shelving, hooks, over-door organisers and under-bed boxes hold a surprising amount. Keep frequently used items between waist and shoulder height, and store seasonal things up high. Closed storage calms the visual field, so hide the messiest categories behind doors or in matching boxes. Edit possessions honestly, because no storage system fixes owning more than the home can hold.",
      },
      {
        h: "Keep Light and Colour Connected",
        body: "A consistent palette across a small apartment makes separate zones feel like one larger home. Light walls help, but contrast and colour still matter: repeat an accent in cushions, art and textiles to link areas. Mirrors opposite or beside windows spread daylight, while layered lamps prevent dark corners. Curtains hung high and wide make windows feel larger. Keep floors as visible as possible, since uninterrupted flooring is one of the strongest signals of space.",
      },
    ],
    checklist: [
      "Draw a scaled plan before buying furniture",
      "Assign each zone one clear main job",
      "Choose flexible, multi-use furniture",
      "Use wall height and under-bed storage",
      "Hide clutter behind doors or in boxes",
      "Repeat one palette across all zones",
      "Keep floors and walkways as clear as possible",
    ],
    faqs: [
      {
        q: "How can I make a small apartment feel bigger?",
        a: "Keep colours connected, floors visible and furniture scaled to the room. Mirrors and layered lighting spread brightness, while closed storage reduces visual clutter. Choose fewer, better pieces rather than many small ones, and leave breathing room around the main furniture so the eye can travel across the space without constant interruption.",
      },
      {
        q: "What furniture works best in a studio apartment?",
        a: "A comfortable sofa or sofa bed, a flexible table that can dine and work, storage that doubles as room division, and a bed with storage underneath suit many studios. Prioritise daily comfort over occasional hosting, measure carefully, and choose pieces that can move or fold when the room needs to change function.",
      },
      {
        q: "How do I separate living and sleeping areas?",
        a: "Use a rug, shelving unit, curtain, screen or change in lighting to mark the boundary without building walls. Position the bed in the quietest corner and keep bedding colours calm. Storage furniture as a divider is especially useful, because it separates zones while holding clothes, books or work equipment.",
      },
    ],
    relatedArticles: ["small-space-decor-tricks", "rental-friendly-decor", "storage-and-organisation"],
    relatedStyles: ["minimalist", "scandinavian", "modern"],
  },
];
