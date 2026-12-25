import type { Transformation } from "./types";

export const transformations: Transformation[] = [
  {
    slug: "small-living-room-reset",
    title: "Small Living Room Reset",
    room: "Living room",
    excerpt: "A conceptual plan for making a compact living room feel calmer and larger through layout, scale, light and storage choices, without structural changes.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    alt: "Compact living room with sofa, rug and layered decor",
    kind: "Conceptual plan",
    before: "The starting problem is a small living room where oversized seating blocks the window, a tiny rug floats under the coffee table, and storage spills across every surface. Dark corners, trailing cables and furniture pushed flat against walls make circulation awkward, while mixed colours and small decorative objects create visual noise. The room feels crowded even when tidy, and there is nowhere comfortable for guests to sit or put a drink.",
    plan: [
      "Measure the room and tape furniture footprints on the floor, testing a layout that keeps the window clear and leaves a direct walking route from door to seating.",
      "Choose a correctly sized rug that sits under the front legs of seating, connecting the conversation area and stopping furniture from looking scattered around the edges.",
      "Replace one bulky piece with lighter framed seating or a storage ottoman, keeping seat comfort generous while reducing visual weight and adding hidden storage for blankets.",
      "Hang curtains higher and wider than the window so fabric stacks on wall, daylight enters freely, and the ceiling line feels taller from the doorway.",
      "Layer lighting with a floor lamp, table lamp and dimmable ceiling light, placing warm light at seated height rather than relying on one harsh overhead fitting.",
      "Edit surfaces to a few larger objects, corral cables and remotes in closed storage, and repeat two or three colours across cushions, art and textiles for calm."
    ],
    palette: [
      { name: "Warm white", hex: "#F5F0E8" },
      { name: "Soft sage", hex: "#A8B5A0" },
      { name: "Clay", hex: "#C08552" },
      { name: "Deep teal", hex: "#2F5D5A" },
      { name: "Natural oak", hex: "#C8A87C" }
    ],
    lessons: [
      "Scale matters more than quantity: fewer, correctly sized pieces make small rooms feel larger.",
      "A rug that connects seating is the fastest way to make a layout look intentional.",
      "Light at seated height flatters people and rooms more than a single ceiling fitting.",
      "Closed storage calms visual noise faster than adding more decorative objects."
    ]
  },
  {
    slug: "rental-bedroom-refresh",
    title: "Rental Bedroom Refresh",
    room: "Bedroom",
    excerpt: "A conceptual plan for a calmer rental bedroom using reversible changes: bedding, lighting, curtains, art and storage that leave walls and floors undamaged.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright apartment bedroom and living space with neutral decor",
    kind: "Conceptual plan",
    before: "The starting problem is a rental bedroom with magnolia walls, a bare bulb, thin curtains that leak morning light, and clothes stored in open piles because the wardrobe is too small. The bed sits awkwardly against a wall, bedside surfaces hold chargers and clutter, and nothing can be painted or drilled without permission. Sleep suffers, mornings feel chaotic, and the room never quite feels personal or restful.",
    plan: [
      "Agree what is reversible with the landlord in writing, then focus spending on items that move with you: bedding, lamps, curtains, rug and freestanding storage.",
      "Layer the bed with breathable sheets, a washable duvet cover and two pillow types, choosing a calm palette that works with existing walls and flooring.",
      "Add blackout curtains or a removable blackout liner on the existing pole, checking weight limits, and secure cords safely away from the bed and children.",
      "Use plug in bedside lamps with warm bulbs and shades at shoulder height, routing cables neatly so they do not trail across pillows or walkways.",
      "Create storage with under bed boxes, a slim rail or drawer unit, and a laundry basket with a lid, giving every clothing category a defined home.",
      "Lean large art safely or use permitted removable fixings within weight limits, add a washable rug where feet land, and keep surfaces mostly clear."
    ],
    palette: [
      { name: "Soft ivory", hex: "#F7F3EC" },
      { name: "Dusty blue", hex: "#8FA6B8" },
      { name: "Warm taupe", hex: "#B8A99A" },
      { name: "Muted terracotta", hex: "#C47A5A" },
      { name: "Charcoal", hex: "#3A3A3A" }
    ],
    lessons: [
      "Reversible changes can transform sleep and mood without risking a rental deposit.",
      "Blackout, warm bedside light and clear surfaces matter more than decorative extras.",
      "Storage that matches clothing categories ends open piles faster than bigger wardrobes.",
      "Spend on portable quality you will keep, not fixes tied to someone else property."
    ]
  },
  {
    slug: "dark-hallway-brightening",
    title: "Dark Hallway Brightening",
    room: "Hallway",
    excerpt: "A conceptual plan for lifting a windowless hallway with paint tone, mirrors, layered light, runner choice and storage that keeps the route clear and safe.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright interior space with pale walls and reflective surfaces",
    kind: "Conceptual plan",
    before: "The starting problem is a narrow hallway with no natural light, scuffed mid tone walls, a single dim ceiling bulb and shoes, coats and post collecting along the route. Doors open into clutter, the floor feels cold and echoing, and guests get a gloomy first impression. Dark artwork and a heavy runner absorb what little light exists, while trailing cables and loose mats create trip hazards in the busiest path through the home.",
    plan: [
      "Clear the route completely, then assign closed storage for shoes, coats and post so the hallway works as circulation first and storage second.",
      "Paint walls and ceiling in a warm pale tone with a washable finish, keeping skirting and doors crisp so light bounces rather than disappearing into scuffs.",
      "Layer light with a brighter ceiling fitting on a dimmer, plus plug in or professionally wired wall lights where permitted, avoiding bare bulbs at eye level.",
      "Hang a large mirror opposite a doorway or light source, anchored securely into suitable fixings, to reflect light and give a last check before leaving.",
      "Choose a low pile washable runner with a non slip pad, in a mid tone pattern that hides footprints without darkening the whole passage.",
      "Add one large piece of art or a gallery of pale mounts, a slim console only if width allows, and hooks at heights every household member can reach."
    ],
    palette: [
      { name: "Warm white", hex: "#FAF6EF" },
      { name: "Pale stone", hex: "#D8CFC2" },
      { name: "Soft brass", hex: "#B08D57" },
      { name: "Sage green", hex: "#9CAF9B" },
      { name: "Ink navy", hex: "#2E3A4A" }
    ],
    lessons: [
      "Hallways need circulation and storage discipline before any decorative styling.",
      "Warm pale paint plus layered light beats one brighter bulb every time.",
      "Mirrors help only when they reflect light or a view, not clutter.",
      "Runners must be non slip, washable and patterned enough to hide daily footprints."
    ]
  },
  {
    slug: "kitchen-shelf-styling-plan",
    title: "Kitchen Shelf Styling Plan",
    room: "Kitchen",
    excerpt: "A conceptual plan for open kitchen shelves that stay useful and calm, balancing everyday dishes, storage jars, cookbooks and a little greenery without grease traps.",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
    alt: "Styled interior shelves with ceramics and soft textiles",
    kind: "Conceptual plan",
    before: "The starting problem is open kitchen shelving crowded with mismatched mugs, dusty appliances, half empty packets and decorative items that collect cooking grease. Everyday plates sit too high to reach safely, heavy jars crowd shelf edges, and nothing has a consistent home, so cooking involves searching and stacking. The shelves look busy in photographs and worse in daily use, while cleaning them feels like a major project nobody wants to start.",
    plan: [
      "Empty shelves completely, clean grease and dust, check brackets and fixings are secure, and be honest about what belongs in cupboards, drawers or donation boxes.",
      "Group by use: everyday plates and bowls at reachable height, glasses near the sink or dishwasher, and less used serving pieces higher or elsewhere.",
      "Decant dry goods into a limited set of labelled, airtight jars with wide mouths, keeping quantities realistic so food stays fresh and shelves stay calm.",
      "Repeat materials and colours across ceramics, wood and glass, leaving breathing space between groups so shelves read as composed rather than crammed.",
      "Keep heavy items low and away from edges, never store cleaning chemicals with food, and keep shelves clear of hob heat, steam and splash zones.",
      "Add one plant away from cooking grease, a small stack of cookbooks you actually use, then photograph the result and remove anything that looks like clutter."
    ],
    palette: [
      { name: "Cream ceramic", hex: "#F3EDE2" },
      { name: "Warm wood", hex: "#B98A5E" },
      { name: "Olive green", hex: "#7A8450" },
      { name: "Terracotta", hex: "#C06B4A" },
      { name: "Matte black", hex: "#2B2B2B" }
    ],
    lessons: [
      "Open shelves work only for items used and washed frequently enough to stay clean.",
      "Grouping by use and repeating materials creates calm faster than buying decor.",
      "Breathing space is a styling tool, not wasted storage waiting to be filled.",
      "Heavy, hot and chemical items need safety rules that override any photograph."
    ]
  },
  {
    slug: "home-office-corner-plan",
    title: "Home Office Corner Plan",
    room: "Home office",
    excerpt: "A conceptual plan for a productive work corner in a shared room, with ergonomic setup, cable control, storage and a visual boundary that helps switch off.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    alt: "Desk and chairs arranged for working in a bright room",
    kind: "Conceptual plan",
    before: "The starting problem is a laptop on a dining table or bedroom corner, with cables trailing across the floor, paperwork mixing with household clutter, and a chair that hurts after an hour. Video calls show laundry and unmade beds, glare hits the screen at midday, and work never feels finished because equipment stays visible all evening. Storage is scattered, sockets are overloaded with adapters, and posture, focus and rest all suffer quietly.",
    plan: [
      "Claim a defined corner near daylight but side on to windows, taping desk and chair footprints to test walkways, door swings and radiator clearance.",
      "Set desk, chair and screen heights together: feet supported, elbows relaxed, screen at comfortable eye level, using a riser or monitor arm within load limits.",
      "Add task lighting aimed at paperwork without screen glare, plus warm ambient light for evening, keeping controls simple and cables out of chair wheel paths.",
      "Install cable trays, a suitable socket extension without overloading, and labelled chargers, so the floor stays clear and cleaning does not disconnect equipment.",
      "Use closed storage for paperwork, devices and stationery, a pinboard or shelf for current work only, and a backdrop that looks calm on video calls.",
      "Create a shutdown ritual: laptop closed or stored, chair tucked, desk cleared, and a rug, curtain or screen marking the boundary between work and home."
    ],
    palette: [
      { name: "Soft white", hex: "#F6F4F0" },
      { name: "Warm grey", hex: "#A9A29A" },
      { name: "Forest green", hex: "#33523F" },
      { name: "Natural beech", hex: "#D2B48C" },
      { name: "Slate blue", hex: "#5B7186" }
    ],
    lessons: [
      "Ergonomics is a system: desk, chair, screen and light must be set together.",
      "Cable control is safety, cleaning and calm, not just visual tidiness.",
      "Closed storage and a shutdown ritual protect rest in shared rooms.",
      "Side daylight usually beats facing a window for screens and video calls."
    ]
  },
  {
    slug: "patio-evening-plan",
    title: "Patio Evening Plan",
    room: "Patio",
    excerpt: "A conceptual plan for a patio that works after sunset, with layered outdoor lighting, comfortable seating, planting, warmth and weather honest storage.",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    alt: "Relaxed seating area with cushions and warm evening tones",
    kind: "Conceptual plan",
    before: "The starting problem is a patio used only on sunny afternoons, with hard chairs, one harsh security light, cushions stored indoors, and plants that look sparse once daylight fades. The route from kitchen door to seating crosses uneven slabs and trailing hoses, drinks have nowhere stable to sit, and evenings end early because the space feels cold, dark and unfinished. Neighbours overlook the seating, yet screening ideas have never been tested against wind or rules.",
    plan: [
      "Map sun, shade, wind and neighbour sight lines across the day, then place seating where evening light and shelter actually make people want to linger.",
      "Choose weather suited seating with real back support, side tables for drinks, and cushion storage that keeps textiles dry without carrying them through the house.",
      "Layer outdoor rated lighting: warm festoon or wall lights where permitted, solar markers for steps, and candles in stable holders away from fabrics and plants.",
      "Add planting in lightweight, well drained pots for scent and screening, securing tall items against wind and checking lease or building rules before fixings.",
      "Create warmth with throws, an outdoor rug that dries properly, and any heater only where manufacturer clearances, ventilation and local rules allow safe use.",
      "Clear and level the walking route, coil hoses, check slab trip hazards, and keep electrics outdoor rated and protected, using qualified professionals for wired work."
    ],
    palette: [
      { name: "Warm stone", hex: "#D9C7B2" },
      { name: "Olive", hex: "#80865A" },
      { name: "Terracotta", hex: "#BC6C4A" },
      { name: "Deep navy", hex: "#2C3E55" },
      { name: "Cream", hex: "#F4EBDD" }
    ],
    lessons: [
      "Evening use is designed with light, warmth and seating comfort, not just daytime looks.",
      "Outdoor textiles live or die by dry storage and honest weather ratings.",
      "Screening must survive wind, rules and neighbours, not just a mood board.",
      "Safe routes, stable tables and protected electrics matter more after dark."
    ]
  }
];
