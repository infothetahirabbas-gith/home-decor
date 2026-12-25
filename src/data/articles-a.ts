import type { Article } from "./types";

export const articlesA: Article[] = [
  {
    slug: "colour-theory-for-beginners",
    title: "Colour Theory for Beginners: Build a Palette That Works",
    category: "Colour",
    excerpt: "A calm, confident colour scheme is rarely an accident. Learn how to pick an anchor colour, balance proportions, and test shades in your own light before you commit.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80",
    alt: "Living room with a sofa, cushions and artwork in a coordinated colour palette",
    readMinutes: 7,
    sections: [
      {
        h: "Start with one anchor colour",
        body: "Begin with something you already own and love, such as a rug, a piece of art, or a favourite cushion, and pull your palette from it. That anchor gives you a ready made set of colours that already work together, which is far easier than choosing from a paint chart in isolation. Pick one dominant colour from it, one supporting colour, and one small accent. Write the three down and keep the list with you when shopping, so every new purchase has to earn its place against the palette rather than competing with it.",
      },
      {
        h: "Use the 60-30-10 balance",
        body: "A useful rule of thumb is to let roughly 60 percent of a room be your main colour, 30 percent a secondary colour, and 10 percent an accent. In practice the main colour is usually walls, flooring, and large furniture, the secondary appears in curtains, rugs, and upholstery, and the accent shows up in cushions, lamps, and small objects. The proportions do not need measuring. They simply stop every colour shouting at the same volume, which is the most common reason a room feels busy even when each colour is lovely alone.",
      },
      {
        h: "Check warm and cool undertones",
        body: "Two whites or two greys can clash because one leans warm, with yellow or pink underneath, and the other leans cool, with blue or green underneath. Hold samples side by side in daylight and look at the edges where they meet. If one suddenly looks dirty or icy next to the other, their undertones disagree. Keeping undertones in the same family across paint, flooring, and large fabrics makes a room feel intentional. A deliberate contrast can work, but it should be a choice, not a surprise discovered after painting.",
      },
      {
        h: "Test colour in your own light",
        body: "Paint a generous sample, at least the size of an A3 sheet, on two different walls, and live with it for a full day. North facing rooms tend to cool colours down, while strong afternoon sun can make pale shades almost disappear. Check the sample in morning light, at midday, and under your evening lamps, because artificial light shifts colour again. It is also worth painting the sample on card so you can move it next to flooring, curtains, and furniture before deciding. Small swatches are guidance only, never proof.",
      },
      {
        h: "Repeat colour to connect rooms",
        body: "A home feels cohesive when colours reappear in different rooms at different strengths. Your living room accent might become the main colour in a hallway, or the bedroom cushions might echo the kitchen tiles. Repeating a colour at least three times within one room also helps: once at eye level, once lower down, and once in a small detail. This repetition is what makes a scheme look planned rather than assembled by chance, and it lets you change one room without the whole home feeling disconnected.",
      },
    ],
    checklist: [
      "Choose one anchor item and pull three colours from it",
      "Assign each colour a role: main, secondary, or accent",
      "Check undertones of paint, flooring, and fabric side by side",
      "Paint large samples on two walls and view them morning to night",
      "Repeat the accent colour at least three times in the room",
      "Keep a photo of your palette on your phone for shopping",
      "Buy small accent items last, once the big surfaces are settled",
    ],
    faqs: [
      {
        q: "How many colours should one room have?",
        a: "Three main colours plus neutrals is a comfortable starting point for most rooms. Neutrals such as white, wood tones, and natural fibres do not need to count toward the three, but they still have undertones worth checking. If a room feels flat, add texture in the same colours before adding a fourth colour.",
      },
      {
        q: "Why does my paint look different at home than in the shop?",
        a: "Shop lighting is brighter and usually cooler than home lighting, and a small swatch surrounded by other colours reads differently from a whole wall. The colour also reflects onto itself across a room, which deepens it. That is why a large sample on your own wall, checked at different times of day, is the only reliable test.",
      },
      {
        q: "Can I mix warm and cool colours in one room?",
        a: "Yes, and a small amount of contrast often stops a scheme feeling one note. The trick is proportion: let one temperature dominate, perhaps in the walls and large furniture, and use the other in smaller amounts such as cushions, art, or a lamp. Problems start when warm and cool neutrals split the big surfaces evenly.",
      },
    ],
    related: ["colour-palettes-by-room", "paint-finishes-explained", "decor-mistakes-to-avoid"],
  },
  {
    slug: "layered-lighting-guide",
    title: "Layered Lighting: Ambient, Task and Accent Explained",
    category: "Lighting",
    excerpt: "One ceiling light rarely flatters a room. Layering ambient, task, and accent lighting gives you control over mood, comfort, and how colours and textures actually look.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1600&q=80",
    alt: "Warm table lamp glowing beside a sofa in a softly lit living room",
    readMinutes: 6,
    sections: [
      {
        h: "Ambient light sets the base level",
        body: "Ambient lighting is the general light that lets you move around safely and see the whole room. It usually comes from ceiling fittings, pendants, or recessed lights, and it works best when it is even rather than a single bright point in the middle. A dimmer switch is the single most useful upgrade here, because the level you want for cleaning is not the level you want for watching a film. If you can only change one thing, make the main light dimmable and warm in tone.",
      },
      {
        h: "Task light goes where the work is",
        body: "Task lighting is focused light for a specific job: reading, cooking, applying makeup, or working at a desk. Place it close to the task and aim it so it does not cast your own shadow across the surface. A reading lamp beside a chair should sit roughly at shoulder height when seated, with the shade low enough to shield the bulb from your eyes. Under cabinet lights in a kitchen and a desk lamp angled from the side opposite your writing hand follow the same principle.",
      },
      {
        h: "Accent light creates depth and focus",
        body: "Accent lighting highlights something worth looking at, such as artwork, a textured wall, open shelves, or a plant. It is the layer most homes are missing, and it is what stops a room looking flat in the evening. A picture light, a small spotlight, or even a candle on a side table can do the job. Keep accent light modest in brightness: it should draw the eye gently, not compete with the main light or create harsh pools and deep shadows around it.",
      },
      {
        h: "Mind colour temperature and glare",
        body: "Bulb colour is measured in kelvin. As guidance, around 2700K feels warm and relaxing for living rooms and bedrooms, while 3000K to 4000K feels crisper for kitchens, bathrooms, and workspaces. Mixing very different temperatures in one room can look accidental, so keep bulbs within a room in the same family. Glare matters just as much: if you can see a bare bulb from where you sit, add a shade, choose a frosted bulb, or reposition the fitting until the light source is hidden.",
      },
      {
        h: "Plan lighting in triangles",
        body: "In a living room, a simple approach is to place three light sources at different heights around the seating area, forming a loose triangle: perhaps a floor lamp in one corner, a table lamp beside the sofa, and a smaller lamp or candle across the room. Varied heights stop the flat, top down look of a single ceiling light. Put lamps on separate switches or smart plugs if you can, so you can lower the overall level in stages as the evening goes on.",
      },
    ],
    checklist: [
      "Make the main ceiling light dimmable if possible",
      "Add a task light wherever you read, cook, or work",
      "Choose one feature to highlight with accent lighting",
      "Keep bulb colour temperature consistent within each room",
      "Hide bare bulbs from seated eye level to cut glare",
      "Place living room lamps at three different heights",
      "Check the room at night and adjust before buying more fittings",
    ],
    faqs: [
      {
        q: "How many light sources does a living room need?",
        a: "As a starting point, aim for the ceiling light plus two or three lamps at different heights. That combination covers general light, reading light, and atmosphere without overcrowding the room. Larger or open plan rooms may need a source in each zone, such as one near seating and one near a dining table.",
      },
      {
        q: "What bulb colour suits a bedroom best?",
        a: "Warm light around 2700K is usually the most restful choice for a bedroom, especially in bedside lamps used in the last hour before sleep. If you also get dressed or apply makeup in the room, a second, slightly cooler light near the mirror can help with colour accuracy without changing the whole scheme.",
      },
      {
        q: "Are recessed ceiling lights enough on their own?",
        a: "Rarely. Recessed lights give even general light but tend to flatten faces, fabrics, and artwork, and they offer little control over mood. Adding table or floor lamps at lower heights introduces the shadows and highlights that make a room feel comfortable in the evening, even if the ceiling lights stay as they are.",
      },
    ],
    related: ["bedroom-sleep-setup", "home-office-ergonomics", "mirrors-in-home-decor"],
  },
  {
    slug: "rug-sizing-guide",
    title: "Rug Sizing Guide: The Rules That Make a Room Feel Finished",
    category: "Layout",
    excerpt: "A rug that is too small is one of the most common decorating mistakes. Use these simple sizing rules to anchor furniture properly in living rooms, bedrooms, and dining spaces.",
    image: "https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1600&q=80",
    alt: "Living room seating arranged around a large rug that anchors the furniture",
    readMinutes: 6,
    sections: [
      {
        h: "The front legs rule for living rooms",
        body: "In a living room, the rug should be large enough that at least the front legs of the sofa and chairs sit on it. This visually ties the seating together into one conversation area instead of leaving pieces floating around a small island. If the budget allows, all legs on the rug looks even more settled, with a border of bare floor around the edge. When in doubt, size up: a slightly large rug reads as generous, while a slightly small one reads as a mistake.",
      },
      {
        h: "Leave a border of floor",
        body: "As guidance, leave roughly 30 to 45 cm of bare floor between the rug edge and the walls in a typical room. That border frames the rug and stops the room feeling carpeted wall to wall by accident. In a very small room the border can shrink to around 15 to 20 cm, and a rug that nearly fills the floor can actually make the space feel bigger by reducing visual breaks. Measure the room, subtract the border twice, and shop to that footprint.",
      },
      {
        h: "Bedroom rugs should greet your feet",
        body: "In a bedroom, the rug should extend at least 45 to 60 cm beyond each side of the bed, so your feet land on something soft when you get up. The common layout places a large rug under the lower two thirds of the bed, with the headboard area left on bare floor. A smaller runner on each side also works and can suit narrower rooms. What rarely works is a small rug floating at the foot of the bed, disconnected from everything.",
      },
      {
        h: "Dining rugs must fit the chairs",
        body: "Under a dining table, the rug needs to extend at least 60 cm beyond the table edge on all sides, so chairs stay on the rug even when pulled out for sitting down. Chairs catching on a rug edge is annoying and wears both the rug and the chair legs. If the room cannot fit a rug that large with a floor border to spare, consider skipping the dining rug entirely. A too small rug under a table causes more problems than bare floor ever will.",
      },
      {
        h: "Tape it out before you buy",
        body: "Before ordering, mark the rug size on the floor with painter tape or newspaper and live with the outline for a day. Sit in every seat, open doors, and check walkways: main routes through a room ideally keep around 75 to 90 cm of clear width. Taping also reveals whether the rug will sit awkwardly under a door swing or halfway across a threshold. Five minutes with tape prevents the most common and most expensive rug regret, which is simply the wrong size.",
      },
    ],
    checklist: [
      "Measure the room and the furniture footprint before shopping",
      "Keep front legs of sofa and chairs on the living room rug",
      "Leave roughly 30 to 45 cm of floor border where space allows",
      "Extend bedroom rugs 45 to 60 cm beyond each side of the bed",
      "Allow 60 cm beyond the dining table edge for pulled out chairs",
      "Tape the outline on the floor and test doors and walkways",
      "Size up when torn between two sizes",
    ],
    faqs: [
      {
        q: "Can a rug be too big for a room?",
        a: "Yes, mainly when it leaves no floor border at all or runs under doors and thresholds awkwardly. In most living rooms, though, people err on the small side rather than the large side. If the front legs rule is satisfied and a modest border remains, the size is probably working, even if it feels bold at first.",
      },
      {
        q: "Should a rug go under a sofa completely?",
        a: "It can, and all legs on the rug gives the most settled look in larger rooms. In smaller rooms, front legs on and back legs off is perfectly fine and lets you use a smaller, more affordable rug. The key is that the sofa and rug overlap enough to look connected rather than accidentally touching.",
      },
      {
        q: "How do I choose a rug for an open plan space?",
        a: "Treat each zone as its own room and give the seating area its own rug, sized by the front legs rule. Keep a clear walkway of bare floor between zones so the layout reads clearly. Using rugs in related colours or materials across zones ties the whole space together without needing one enormous rug.",
      },
    ],
    related: ["sofa-placement-guide", "flooring-guide", "furniture-arrangement-guide"],
  },
  {
    slug: "sofa-placement-guide",
    title: "Sofa Placement: Layouts for Every Living Room Shape",
    category: "Layout",
    excerpt: "Where the sofa goes decides how the whole living room works. Match the layout to your room shape, protect walkways, and set comfortable distances for conversation and television.",
    image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1600&q=80",
    alt: "Sofa and armchairs arranged facing each other in a bright living room",
    readMinutes: 7,
    sections: [
      {
        h: "Start with the focal point",
        body: "Every living room works better with one clear focal point, whether that is a fireplace, a window view, a piece of art, or the television. Arrange the main sofa to face it or sit at a comfortable angle to it, then place secondary seating to support conversation. Rooms with two competing focal points on opposite walls often end up with furniture lined up like a waiting room. If both matter, choose the one you use most in the evening and let the other be secondary.",
      },
      {
        h: "Float the sofa when the room allows",
        body: "Pushing every piece against the walls makes a room feel larger on paper but often leaves an empty, echoing middle and seats too far apart for conversation. In medium and large rooms, pulling the sofa even 20 to 30 cm off the wall, or floating it fully with a console table behind, creates a defined seating zone. In a small room, against the wall may genuinely be the right answer. The test is whether people can talk comfortably without raising their voices.",
      },
      {
        h: "Layouts for common room shapes",
        body: "In a square room, an L shape of sofa plus one armchair, or two sofas facing each other, usually works well. In a long narrow room, place the sofa along the long wall and chairs at the far end to avoid a corridor feel, or float the sofa across the width to divide the room into two zones. In an open plan space, the back of the sofa can act as a soft divider between living and dining areas. Keep the layout symmetrical only if the room itself is.",
      },
      {
        h: "Get the distances right",
        body: "As guidance, leave 40 to 45 cm between the sofa edge and the coffee table, close enough to reach a drink without leaning, far enough for legs. Seats facing each other work best roughly 2 to 2.5 metres apart, near enough for conversation, far enough not to feel crowded. For television, a common rule is a viewing distance of about one and a half to two and a half times the screen diagonal. Measure your actual room before assuming a layout fits.",
      },
      {
        h: "Protect walkways and door swings",
        body: "Map the routes people actually walk: from door to kitchen, from sofa to hallway, around the coffee table. Main walkways should keep around 75 to 90 cm of clear width, and no route should force people to squeeze sideways past a sofa arm. Check that doors open fully without hitting furniture, and that nobody has to cross directly in front of the television to reach a seat. A layout that looks perfect but fights daily movement will annoy you within a week.",
      },
    ],
    checklist: [
      "Name one main focal point and orient the sofa to it",
      "Try floating the sofa off the wall before committing",
      "Match the layout to the room shape, not to a showroom photo",
      "Leave 40 to 45 cm between sofa and coffee table",
      "Keep facing seats roughly 2 to 2.5 metres apart",
      "Keep main walkways 75 to 90 cm clear",
      "Check every door swing and daily route on foot",
    ],
    faqs: [
      {
        q: "Should a sofa always face the television?",
        a: "Only if television is the room main evening activity. Many households prefer seating arranged for conversation, with the television to the side and viewed at a slight angle. The honest test is how you actually spend evenings. Arrange for that, rather than for how the room might look in a photograph.",
      },
      {
        q: "How far should a sofa be from the wall?",
        a: "In a small room, flush against the wall is fine and sometimes necessary. In a larger room, pulling the sofa 20 to 30 cm forward softens the line and stops cushions crushing against the wall, while floating it fully can define a zone in open plan spaces. Let conversation distance be the deciding factor.",
      },
      {
        q: "What size sofa suits a small living room?",
        a: "Measure the wall or zone first, then leave at least 30 cm of breathing room at each end if possible, so the sofa does not look wedged in. Slim arms and raised legs make a sofa read smaller than a deep, low design of the same width. Always check the delivery route, including door widths and stair turns.",
      },
    ],
    related: ["rug-sizing-guide", "furniture-arrangement-guide", "small-space-decor-tricks"],
  },
  {
    slug: "curtains-and-window-treatments",
    title: "Curtains and Window Treatments: Height, Width and Fabric",
    category: "Textiles",
    excerpt: "Curtains hung well make ceilings feel higher and windows feel larger. Get the height, width, fullness, and fabric right and even simple panels look tailored.",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
    alt: "Dining area with tall windows dressed in light, full length curtains",
    readMinutes: 6,
    sections: [
      {
        h: "Hang curtains high",
        body: "The most reliable curtain trick is to hang the rod as high as practical, ideally 15 to 20 cm above the window frame, or closer to the ceiling if the gap is small. This draws the eye upward and makes both the window and the ceiling feel taller. Panels should then fall to just touch the floor, or hover about 1 cm above it for easy cleaning. Curtains that end at the sill in a living room tend to look unfinished, unless a radiator or piece of furniture genuinely blocks the drop.",
      },
      {
        h: "Go wider than the window",
        body: "Extend the rod roughly 20 to 30 cm beyond the window frame on each side, so open curtains stack against the wall rather than covering the glass. This lets in maximum daylight and makes the window itself look wider. In a tight corner or beside a wardrobe, extend as far as the space allows on the free side and accept a smaller stack on the tight side. Width matters as much as height: a narrow rod with panels bunched over the glass shrinks the whole window.",
      },
      {
        h: "Fullness is what looks expensive",
        body: "Flat, stretched fabric is what makes curtains look cheap, whatever they cost. As guidance, total curtain width should be about one and a half to two times the rod length, so the fabric falls in soft folds even when closed. Sheer panels can take even more fullness. If ready made panels are too narrow, adding an extra panel each side usually looks better than stretching two thin ones. Fullness also improves insulation and light blocking, because folds trap air and overlap gaps.",
      },
      {
        h: "Choose fabric for the job",
        body: "Match fabric to what the room needs. Bedrooms usually want blackout or heavily lined curtains for sleep, living rooms often suit a medium weight fabric that filters light without darkening the room, and kitchens and bathrooms need fabrics that tolerate humidity and frequent washing. Linen and linen look fabrics drape beautifully but crease and can fade in strong sun. Velvet adds warmth and sound softening in larger rooms but feels heavy in a small, bright space. Lining protects almost any fabric and improves the hang.",
      },
      {
        h: "Layer for light control",
        body: "Layering a sheer or voile panel with heavier curtains gives you three settings: sheers closed for daytime privacy with soft light, heavy curtains closed for evening warmth and darkness, and everything open for full daylight. A double rod or a separate track makes this easy. Blinds can play the same role, with a roller or Roman blind inside the frame and curtains outside it. Layering is especially useful for street facing rooms, where privacy and daylight are both needed at the same time.",
      },
    ],
    checklist: [
      "Hang the rod 15 to 20 cm above the frame, or near the ceiling",
      "Extend the rod 20 to 30 cm beyond each side of the window",
      "Buy total width of one and a half to two times the rod length",
      "Let panels just touch the floor or hover about 1 cm above",
      "Choose lining or blackout fabric where sleep matters",
      "Add sheers or a blind layer for daytime privacy",
      "Steam or press panels after hanging so folds fall cleanly",
    ],
    faqs: [
      {
        q: "Should curtains touch the floor?",
        a: "In most living rooms and bedrooms, yes: panels that just touch the floor or hover about 1 cm above it look finished and tailored. A slight puddle of extra fabric suits formal rooms but collects dust and complicates cleaning. Sill length curtains make sense mainly where a radiator, desk, or kitchen counter sits under the window.",
      },
      {
        q: "How wide should curtains be compared with the window?",
        a: "Aim for total fabric width of roughly one and a half to two times the rod length, and make the rod itself wider than the window by about 20 to 30 cm each side. Together these give soft folds when closed and let open panels clear the glass, so the window looks bigger and the room stays brighter.",
      },
      {
        q: "Are blackout curtains worth it outside bedrooms?",
        a: "They can be, in media rooms, nurseries, or any space used for daytime naps and shift work sleep. In ordinary living rooms, a lined medium weight curtain usually gives enough glare control with a softer look. If heat gain is the problem, a light coloured lining facing the glass helps reflect summer sun.",
      },
    ],
    related: ["textiles-and-soft-furnishings", "bedroom-sleep-setup", "layered-lighting-guide"],
  },
  {
    slug: "wall-art-and-gallery-walls",
    title: "Wall Art: Scale, Height and Placement That Looks Intentional",
    category: "Walls",
    excerpt: "Art hung too small and too high is a classic decorating slip. Use scale and height rules, plan gallery walls on the floor first, and connect pieces to the furniture below.",
    image: "https://images.unsplash.com/photo-1576502200916-3808e07386a5?auto=format&fit=crop&w=1600&q=80",
    alt: "Framed artwork arranged above a console in a calm, neutral room",
    readMinutes: 6,
    sections: [
      {
        h: "Scale art to the furniture below",
        body: "Art above a sofa, bed, or console should span roughly two thirds of the furniture width, so the piece and the furniture read as one composition. A single small print centred over a long sofa looks lost, however beautiful it is. If you love small pieces, group several of them to reach that overall width, keeping gaps consistent at around 5 to 8 cm. Scaling up is usually the fix people resist and then wish they had done sooner, because larger art simplifies everything around it.",
      },
      {
        h: "Hang at eye level, then adjust for furniture",
        body: "As a starting point, hang the centre of a piece around 145 to 150 cm from the floor, roughly average eye level. Above furniture, the bottom edge should sit about 15 to 25 cm above the sofa back or headboard, close enough to feel connected, high enough to avoid heads and cushions. These two rules sometimes conflict, and when they do, the furniture relationship wins. Art floating high above a sofa with a large empty gap is the most common hanging mistake in living rooms.",
      },
      {
        h: "Plan gallery walls on the floor first",
        body: "Lay every frame on the floor or tape paper templates to the wall before making a single hole. Start with the largest piece slightly off centre, then build outward, balancing dark and light frames, portrait and landscape shapes. Keep spacing consistent, around 5 to 8 cm between frames, because even gaps are what make an eclectic mix look deliberate. Photograph the arrangement on your phone; looking at a small image reveals lopsided areas that are hard to spot at full size.",
      },
      {
        h: "Mix frames with one unifying thread",
        body: "Gallery walls can mix frame styles successfully if something repeats: one frame colour appearing several times, a consistent mat colour, or a shared subject or palette across the art. Without any thread, the wall reads as storage rather than curation. Mats deserve attention too, because a generous mat makes a small print look more important and gives busy art breathing room. In a calm room, matching frames with varied art usually works; in a lively room, varied frames with a tight palette can carry it.",
      },
      {
        h: "Consider leaning, shelves, and ledges",
        body: "Not everything needs a hook. Large pieces leaned on a console or mantel, layered with a smaller frame in front, look relaxed and are easy to change. Picture ledges let you rotate art, books, and objects without new holes, which suits renters and anyone who rearranges often. Keep leaning art secure, especially in homes with children or pets, and avoid leaning heavy glass pieces where they could slide. The goal is a wall that looks chosen, and flexibility often helps you get there.",
      },
    ],
    checklist: [
      "Size art to about two thirds of the furniture width below",
      "Centre single pieces around 145 to 150 cm from the floor",
      "Leave 15 to 25 cm between sofa back and frame bottom",
      "Plan gallery layouts on the floor or with paper templates",
      "Keep frame gaps consistent at roughly 5 to 8 cm",
      "Repeat one frame colour, mat colour, or palette thread",
      "Photograph the layout small to spot imbalance before drilling",
    ],
    faqs: [
      {
        q: "How high should art hang above a sofa?",
        a: "Leave about 15 to 25 cm between the top of the sofa back and the bottom of the frame. That gap connects the art to the furniture without crowding seated heads. If the piece is very large, its centre may sit above standard eye level, which is fine as long as the relationship to the sofa looks deliberate.",
      },
      {
        q: "Can I mix different frame colours in one gallery wall?",
        a: "Yes, provided something else unifies the arrangement, such as consistent spacing, a repeated mat colour, or art that shares a palette. Repeating each frame colour at least twice also helps it look chosen. Random single frames in many finishes with uneven gaps is the combination that tends to look accidental.",
      },
      {
        q: "What if my art is too small for the wall?",
        a: "Group several small pieces to reach roughly two thirds of the furniture width, add generous mats and larger frames, or hang the piece in a narrower spot such as beside a door or above a small console. Moving a beloved small print to a hallway or reading corner often suits it better than enlarging the arrangement around it.",
      },
    ],
    related: ["gallery-wall-layouts", "mirrors-in-home-decor", "decor-mistakes-to-avoid"],
  },
  {
    slug: "indoor-plants-guide",
    title: "Indoor Plants: Light, Placement and Easy-Care Choices",
    category: "Plants",
    excerpt: "Plants fail more often from wrong light than from neglect. Read your rooms honestly, place plants where they can thrive, and choose forgiving varieties while you build the habit.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=80",
    alt: "Collection of green indoor plants in pots near a bright window",
    readMinutes: 6,
    sections: [
      {
        h: "Read the light before you buy",
        body: "Most indoor plants want bright, indirect light, which in practice means near a window but out of harsh midday sun. A simple test: if you can read a book comfortably in a spot during the day without a lamp, many houseplants will manage there. South and west facing windows give the strongest light and can scorch delicate leaves, while north facing rooms suit shade tolerant plants. Be honest about each room rather than buying for the light you wish you had, because no watering schedule fixes darkness.",
      },
      {
        h: "Choose forgiving plants first",
        body: "While building the habit, choose plants known for tolerating missed waterings and ordinary room light, such as pothos, snake plant, ZZ plant, and spider plant. These forgive a holiday and a dim corner better than fashionable but fussy varieties. Buy healthy specimens with firm leaves and no yellowing, and check the undersides of leaves for pests before bringing a plant home. One thriving plant teaches you more, and looks better, than five struggling ones bought in a single enthusiastic trip.",
      },
      {
        h: "Water by checking, not by calendar",
        body: "Overwatering kills more houseplants than underwatering. Push a finger about 3 to 5 cm into the soil; if it feels dry at that depth, water thoroughly until it drains from the bottom, then empty the saucer so roots are not sitting in water. If the soil is still moist, wait. Pots must have drainage holes, or use a plain nursery pot inside a decorative outer pot so excess water can be poured away. Needs change with season, so the finger test beats any fixed weekly routine.",
      },
      {
        h: "Place plants at varied heights",
        body: "A group of plants at different heights looks like a collection, while a row of identical pots on a windowsill looks like a queue. Combine a tall floor plant, a medium plant on a stand or side table, and a trailing plant on a shelf, keeping odd numbers such as three or five in a group. Odd groupings tend to read as natural rather than formal. Keep leaves clear of radiators and cold draughts, and rotate pots a quarter turn every few weeks so growth stays even.",
      },
      {
        h: "Use pots and stands as decor",
        body: "Pots are part of the room design, so choose them with the same palette discipline as cushions. Repeating one pot material, such as terracotta or matte ceramic, across a room ties varied plants together. A plant stand lifts greenery into the sightline and fills an empty corner without new furniture. Just keep the practical layer in place: drainage, a saucer or tray to protect floors, and enough space around the plant to water and prune without moving half the room.",
      },
    ],
    checklist: [
      "Test each spot with the reading light check before buying",
      "Start with forgiving plants such as pothos or snake plant",
      "Inspect leaves, including undersides, for pests in the shop",
      "Water only when soil is dry 3 to 5 cm down",
      "Use pots with drainage and empty saucers after watering",
      "Group plants in odd numbers at varied heights",
      "Rotate pots regularly and keep leaves off radiators",
    ],
    faqs: [
      {
        q: "Which indoor plants suit a low light room?",
        a: "Snake plant, ZZ plant, pothos, and cast iron plant are among the more shade tolerant common choices, though all of them grow faster and look fuller with more light. Low light means a few metres from a window, not a windowless room. In a truly dark space, rotate plants in from brighter rooms or choose good quality faux greenery.",
      },
      {
        q: "Why are my plant leaves turning yellow?",
        a: "Yellowing most often points to watering problems, especially soil that stays wet, but it can also follow a move, cold draughts, or natural shedding of older leaves. Check soil moisture first, confirm the pot drains freely, and review whether the plant sits near a radiator or a frequently opened door before changing anything else.",
      },
      {
        q: "How often should I repot houseplants?",
        a: "Check once a year, ideally in spring. Repot when roots circle tightly inside the pot, push through drainage holes, or water runs straight through dry, compacted soil. Move up only one pot size, roughly 3 to 5 cm wider, because a much larger pot holds excess wet soil around the roots and invites rot.",
      },
    ],
    related: ["seasonal-home-refresh", "small-space-decor-tricks", "spa-bathroom-guide"],
  },
  {
    slug: "storage-and-organisation",
    title: "Storage and Organisation: Calm Rooms Start With a Place for Everything",
    category: "Organisation",
    excerpt: "Tidy rooms are usually well designed rather than constantly cleaned. Give everyday items a home near where they are used, hide visual noise, and build storage into the layout.",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=80",
    alt: "Neatly organised shelves and storage boxes in a calm, tidy room",
    readMinutes: 7,
    sections: [
      {
        h: "Store things where they are used",
        body: "The golden rule of organisation is to keep items close to where they are used: keys and post by the door, chargers where devices rest overnight, cleaning supplies in the room they serve. Storage that requires a trip to another floor will be bypassed, and the item will live on a surface instead. Walk through a normal day and note where clutter gathers. Those piles are not a discipline problem; they are a map showing exactly where storage is missing or too far away.",
      },
      {
        h: "Closed storage calms a room",
        body: "Open shelves display, closed storage conceals, and most rooms need more of the second than people expect. Baskets, boxes with lids, and cupboard doors hide the visual noise of cables, paperwork, toys, and half used supplies. As guidance, keep open shelving for items that are genuinely attractive or used daily, and give everything else a closed home. A room can hold exactly the same possessions and feel twice as calm simply because fewer of them are on show at once.",
      },
      {
        h: "Use vertical space and dead corners",
        body: "Walls above doors, the sides of wardrobes, under bed space, and the dead corner behind a door are all storage waiting to happen. Tall shelving suits items used rarely, with everyday things between knee and shoulder height where they are easy to reach. Under bed boxes work well for out of season clothes and spare bedding. Measure before buying containers, including the height available, because storage that does not quite fit creates a new clutter problem of its own. Measure twice, buy once, and label what goes where.",
      },
      {
        h: "Give surfaces a landing strip",
        body: "Every home needs one deliberate landing strip: a tray or shallow bowl near the entrance for keys, wallet, and post, sized to what actually arrives each day. When the landing strip is defined, the rest of the surfaces can stay clear, and leaving the house stops involving a search. The same idea works in kitchens, where one tray can corral oils and utensils beside the hob, and in bedrooms, where a small dish ends the scatter of jewellery and coins across the dresser.",
      },
      {
        h: "Edit before you organise",
        body: "Organising items you do not use just moves the problem into nicer boxes. Before buying storage, sort one category at a time, such as cables, paperwork, or bathroom supplies, and remove duplicates, broken items, and things kept from guilt. The one in, one out habit then protects the system: a new item earns its place by replacing something. Review high traffic zones every few months, because storage needs drift as routines change, and small adjustments keep the whole system working.",
      },
    ],
    checklist: [
      "Note where clutter gathers and add storage at those spots",
      "Keep everyday items close to where they are used",
      "Prefer closed storage for visual noise, open for display",
      "Use under bed, over door, and corner space deliberately",
      "Create one landing strip tray near the entrance",
      "Edit duplicates and unused items before buying containers",
      "Measure spaces, including height, before buying boxes",
    ],
    faqs: [
      {
        q: "How do I stop surfaces becoming clutter magnets?",
        a: "Give the items that land there a closer, easier home: a tray by the door, a basket for chargers, a hook where bags actually get dropped. Surfaces attract clutter when the proper storage is farther away or harder to use. Once the alternative is genuinely convenient, most people, including guests, use it without thinking.",
      },
      {
        q: "Are matching storage boxes worth it?",
        a: "Matching containers help visually because they reduce the number of colours and shapes your eye has to process, which makes shelves feel calmer. They are not essential, though. Start with lids, labels, and sensible grouping, and upgrade the most visible storage first if you want the unified look without replacing everything at once.",
      },
      {
        q: "Where do I start if the whole home feels disorganised?",
        a: "Start with the entrance, because it affects every arrival and departure, then the room you spend the most waking time in. Work one category or one surface at a time and finish it completely before moving on. Small finished zones build momentum and teach you what storage your routines actually need before you spend on bigger systems.",
      },
    ],
    related: ["small-space-decor-tricks", "home-office-ergonomics", "budget-room-makeover"],
  },
  {
    slug: "budget-room-makeover",
    title: "The Budget Room Makeover: Maximum Change, Minimum Spend",
    category: "Budget",
    excerpt: "A room can feel transformed without replacing the furniture. Rearrange first, spend on the surfaces you touch and see most, and save where nobody will notice the difference.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright, simply furnished living room with a sofa, rug and houseplants",
    readMinutes: 6,
    sections: [
      {
        h: "Rearrange before you buy anything",
        body: "The highest value makeover step costs nothing: empty the room mentally and rebuild the layout around how you actually use it. Move the sofa to face the focal point, pull furniture off the walls if the room allows, and steal a side table or lamp from another room before buying new. Photograph the result and live with it for a few days. Many rooms feel tired mainly because the layout drifted, and a deliberate arrangement makes existing pieces look chosen again rather than merely present.",
      },
      {
        h: "Spend first on paint and light",
        body: "If money is limited, spend first where coverage is greatest. Paint changes every wall at once and is usually the largest visual shift for the smallest outlay, especially when you do the preparation properly. Next, look at lighting: a secondhand lamp, a warmer bulb, or a dimmer changes how the whole room feels every evening. After that, textiles you touch daily, such as cushion covers and a throw, deliver more perceived change than a new ornament. Save statement purchases until these foundations are right.",
      },
      {
        h: "Shop your own home and secondhand",
        body: "Walk the whole home with fresh eyes before shopping. Art from a hallway, a chair from a bedroom, or a rug rolled up in storage may solve the room problem for free, and moving pieces between rooms refreshes both spaces. For gaps, secondhand shops and marketplace listings reward patience, particularly for solid wood furniture, mirrors, and lamps, which often need only cleaning or a new shade. Measure your space and doorways first, and keep a list of exact sizes on your phone.",
      },
      {
        h: "Upgrade details people touch",
        body: "Small hardware carries an outsized impression of quality. Replacing tired cabinet handles, a flimsy curtain rod, or mismatched picture frames can make existing furniture look intentional. The same applies to lampshades, which date a lamp faster than its base, and to cushion inserts, where a plump insert makes an ordinary cover look tailored. Choose one finish, such as matte black or brushed brass, and repeat it across the room so the details read as a scheme rather than a series of accidents.",
      },
      {
        h: "Set a sequence and stop on time",
        body: "Decide the order of work before starting: layout, paint, lighting, textiles, then accessories. This sequence prevents the classic budget trap of buying decorative objects for a room whose walls and lighting still undermine them. Keep a running list of what remains and what each item must do, and pause when the room works, even if the list is unfinished. A makeover that stops at comfortable and coherent beats one that overspends chasing a photograph. Live in the result for a month before judging what is truly missing.",
      },
    ],
    checklist: [
      "Rearrange the layout and borrow pieces from other rooms first",
      "Spend first on paint, then lighting, then everyday textiles",
      "Check secondhand options for wood furniture, mirrors, and lamps",
      "Measure the room and doorways and keep sizes on your phone",
      "Upgrade handles, lampshades, and cushion inserts for impact",
      "Repeat one metal finish across the room for cohesion",
      "Work in sequence and stop when the room feels coherent",
    ],
    faqs: [
      {
        q: "What single change makes the biggest difference on a budget?",
        a: "Paint usually wins, because it covers the largest surface area in the room and resets the mood completely, provided preparation and colour testing are done properly. If painting is not possible, lighting comes next: adding a lamp or two at lower heights changes how the room feels every single evening for relatively little outlay.",
      },
      {
        q: "How do I avoid a makeover looking cheap?",
        a: "Fewer, larger, well chosen items look better than many small bargains. Keep the palette tight, repeat materials and finishes, hang curtains high and wide, and size rugs and art generously. These proportion decisions cost little or nothing, and they are what separate a thoughtful budget room from a cluttered one.",
      },
      {
        q: "Should I replace the sofa or work around it?",
        a: "Work around it first. A throw, new cushion covers with plump inserts, and a better layout can carry a sound sofa for years, freeing budget for paint, lighting, and a properly sized rug. Replace the sofa when comfort or structure has genuinely failed, not simply because the fabric colour feels dated.",
      },
    ],
    related: ["rental-friendly-decor", "storage-and-organisation", "decor-mistakes-to-avoid"],
  },
  {
    slug: "rental-friendly-decor",
    title: "Rental-Friendly Decor: Big Impact, Zero Damage",
    category: "Renting",
    excerpt: "Renting does not have to mean living with bland rooms. Use removable, reversible changes that add colour, light, and personality while protecting your deposit.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    alt: "Rental apartment living room styled with rugs, plants and soft furnishings",
    readMinutes: 6,
    sections: [
      {
        h: "Know your lease before you start",
        body: "Read the tenancy agreement for rules on painting, picture hooks, and alterations, and photograph every room on move in day so existing marks are documented. Many landlords allow small nail holes or even painting with permission, especially for longer tenancies, and asking politely costs nothing. Where the answer is no, design around it rather than risking the deposit. Knowing exactly what is permitted turns decorating from guesswork into a clear brief, and it protects you when the tenancy ends. Keep copies of any permission with your lease.",
      },
      {
        h: "Use textiles to carry the colour",
        body: "When walls must stay neutral, let textiles do the decorating. A large rug defines the seating area and covers flooring you dislike, curtains on a tension rod soften windows without new fixings, and cushion covers, throws, and bedding carry your palette from room to room. Because textiles move with you, money spent here is rarely wasted. Choose a palette that suits your furniture rather than the rental walls, so the scheme still works in the next home. That portability is the real rental advantage.",
      },
      {
        h: "Hang art without holes",
        body: "Adhesive picture strips suit lightweight frames and come away cleanly when used exactly as directed, including waiting the recommended time before hanging and pulling the tab slowly at removal. For heavier pieces, lean art on consoles, mantels, and shelves, or use a picture ledge resting on furniture. A large leaning mirror adds light and scale without fixings, provided it is stable and away from busy walkways. Test adhesive products in a hidden spot first, because paint quality in rentals varies.",
      },
      {
        h: "Fix lighting without an electrician",
        body: "Rental ceiling lights are often harsh and badly placed, but plug in lamps solve most of it. Table and floor lamps at varied heights create the layered effect, and plug in wall lights or corded pendants can hang from adhesive hooks where weight allows. Swapping a lampshade you own for the landlord fitting, and storing the original safely, is another reversible upgrade. Warm bulbs around 2700K flatter neutral rental walls far more than cool white ones. Small changes, repeated every evening, add up quickly.",
      },
      {
        h: "Make temporary upgrades reversible",
        body: "Peel and stick tiles, removable wallpaper, and contact film can transform a splashback, a cupboard front, or a single wall, but quality and removal vary widely. Test a small area, keep spare material for repairs, and photograph the original surface underneath. Swapping cabinet handles and storing the originals in a labelled bag is a classic low risk change. The test for every rental upgrade is simple: can you return the room to its original state in an afternoon, with no trace?",
      },
    ],
    checklist: [
      "Read the lease and photograph rooms on move in day",
      "Ask permission before painting or drilling, and keep the reply",
      "Carry colour with rugs, curtains, cushions, and bedding",
      "Use adhesive strips only within their stated weight limits",
      "Lean large art and mirrors where fixings are not allowed",
      "Layer plug in lamps instead of changing ceiling fittings",
      "Store original handles and shades in a labelled bag",
    ],
    faqs: [
      {
        q: "Can I paint a rental property?",
        a: "Only with written permission, unless your lease clearly allows it. Many landlords agree to neutral or easily repainted colours, sometimes on condition you repaint before leaving. Get the agreement, including who pays for paint and the required finish, in writing, and keep it with your tenancy documents for the end of the lease.",
      },
      {
        q: "Do adhesive picture strips damage walls?",
        a: "Used correctly on sound paint, they usually remove cleanly, but weak or freshly painted surfaces can still lift. Follow the weight limits, press and wait as directed, and remove by pulling the tab slowly along the wall, never outward. Testing one strip in a hidden area first is cheap insurance for your deposit.",
      },
      {
        q: "How do I make a rental feel like mine quickly?",
        a: "Start with the senses and the sightlines: a rug underfoot, warm lamp light in the evening, your own bedding and towels, and art or photographs where you will see them daily. These reversible layers change how the home feels within a weekend, long before any bigger project, and they all travel with you when you move.",
      },
    ],
    related: ["budget-room-makeover", "wall-art-and-gallery-walls", "small-space-decor-tricks"],
  },
  {
    slug: "seasonal-home-refresh",
    title: "Seasonal Home Refresh: Small Swaps for Every Season",
    category: "Seasonal",
    excerpt: "You do not need a new room four times a year. A few deliberate swaps in textiles, scent, light, and natural materials keep a home feeling in step with the season.",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80",
    alt: "Cosy armchair with cushions and a throw beside a window in soft daylight",
    readMinutes: 5,
    sections: [
      {
        h: "Swap textiles, not furniture",
        body: "Textiles are the fastest seasonal lever. In warmer months, lighter cushion covers, a cotton or linen throw, and paler bedding make rooms feel cooler and brighter. As temperatures drop, bring back wool or fleece throws, heavier cushion fabrics, and an extra bed layer. Keep a single storage box per season so the swap takes an afternoon, and wash items before storing them so they come out fresh. Changing only the fabrics your skin touches delivers most of the seasonal feeling.",
      },
      {
        h: "Adjust light with the daylight",
        body: "Seasonal light changes how every colour in a room reads. In winter, when daylight is short and weak, add lamp light earlier in the evening, clean windows and shades so available light is not wasted, and consider a mirror opposite a window to bounce what light there is. In summer, sheer curtains soften glare while keeping rooms bright, and moving a reading chair toward the window makes the most of long evenings. Small shifts in lamp placement can follow the season too.",
      },
      {
        h: "Bring in seasonal natural materials",
        body: "A bowl of pinecones, a vase of branches, fresh herbs on a kitchen sill, or a simple wreath connects a room to the time of year without themed clutter. Choose one or two natural touches per main room and let them be generous in scale rather than scattered. Foraged items should be clean, dry, and checked for insects before coming indoors. Rotating a single vase through the year, branches in spring, greenery in summer, seed heads in autumn, keeps the habit simple and inexpensive.",
      },
      {
        h: "Refresh scent and the entryway",
        body: "Scent is a seasonal signal people notice immediately. Lighter citrus or green scents suit warmer months, while warmer spice or wood notes suit colder ones, whether from candles, diffusers, or simply cooking and fresh air. The entryway deserves a seasonal reset too: hooks and a basket for hats, gloves, and umbrellas in winter, a clear landing strip and lighter mat in summer. When the entrance works for the season, the whole home feels more under control from the first step inside.",
      },
      {
        h: "Use the changeover to maintain the home",
        body: "Tie seasonal swaps to small maintenance jobs so nothing drifts for years. Rotate and vacuum under rugs, wash cushion covers and throws, clean lamp shades, check plant positions as light changes, and test that windows and doors still close smoothly. Spring suits a deeper edit of storage, while autumn suits checking draughts and adding warmth before heating season. A short checklist repeated each season keeps the home comfortable and prevents the slow build up of small annoyances. None of it needs to take more than an afternoon.",
      },
    ],
    checklist: [
      "Keep one labelled storage box of off season textiles",
      "Swap cushion covers, throws, and bedding weight by season",
      "Clean windows and shades to maximise available daylight",
      "Add one or two generous natural touches per main room",
      "Change scent with the season, lightly rather than heavily",
      "Reset the entryway for coats, umbrellas, or summer clutter",
      "Pair each changeover with rug, plant, and draught checks",
    ],
    faqs: [
      {
        q: "How much should a home change between seasons?",
        a: "Less than most people think. Textiles, one or two natural touches, scent, and lighting adjustments deliver most of the effect. Furniture, art, and the core palette can stay put, which keeps the home feeling like itself. If a seasonal change needs new storage to contain it, it has probably gone too far.",
      },
      {
        q: "What is the cheapest seasonal refresh?",
        a: "Rearranging what you own: move cushions and throws between rooms, rotate art, bring a plant to a brighter spot, and clear surfaces that accumulated clutter. Washing textiles and cleaning windows also change how a room feels at almost no cost. A single vase of seasonal branches or greenery finishes the effect.",
      },
      {
        q: "How do I store seasonal decor without clutter?",
        a: "Give each season one box with a fixed size, and let the box set the limit: new items come in only when something else leaves. Store textiles clean and fully dry, label boxes by season and room, and keep them somewhere reachable, because storage that requires a ladder rarely gets used.",
      },
    ],
    related: ["indoor-plants-guide", "textiles-and-soft-furnishings", "storage-and-organisation"],
  },
  {
    slug: "paint-finishes-explained",
    title: "Paint Finishes Explained: Matte, Eggshell, Satin and Gloss",
    category: "Paint",
    excerpt: "The same colour looks and performs differently in every finish. Match sheen to the room, the surface, and how much cleaning it must survive, and test before committing.",
    image: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=1600&q=80",
    alt: "Freshly painted room with smooth walls and simple, light furniture",
    readMinutes: 6,
    sections: [
      {
        h: "Matte hides flaws, shows marks",
        body: "Matte, sometimes called flat, has almost no shine, which makes it forgiving on imperfect walls and ceilings because it does not reflect light across bumps and patches. Colours look deep and velvety in matte, which suits bedrooms and living rooms. The trade off is durability: matte marks more easily and can polish shiny where it is scrubbed. Modern washable mattes have improved this, but in busy hallways and around light switches, expect to touch up more often than with a higher sheen.",
      },
      {
        h: "Eggshell is the all rounder",
        body: "Eggshell has a soft, low sheen, roughly like the shell it is named after, and it is the finish many decorators default to for walls. It reflects a little light, so colours read slightly brighter than in matte, and it wipes clean more readily, which suits living rooms, bedrooms, and dining spaces. Eggshell still hides minor imperfections reasonably well. If you are choosing one finish for most walls in a home and feel unsure, eggshell is usually the balanced answer.",
      },
      {
        h: "Satin suits woodwork and busy rooms",
        body: "Satin has a noticeable but smooth sheen and stands up well to cleaning, making it a common choice for skirting boards, doors, window frames, and kitchen or bathroom walls. The slight shine highlights the shape of mouldings and panelled doors, which is often exactly what woodwork needs. On large flat walls, satin will show roller marks and patching more than eggshell, so preparation matters. Keep the sheen consistent across connected woodwork so doors and frames read as one scheme. Consistency here quietly lifts the whole room.",
      },
      {
        h: "Gloss is a deliberate statement",
        body: "Gloss is highly reflective, very durable, and completely unforgiving of poor preparation: every dent, brush mark, and dust nib shows. Used deliberately, it can look superb on a front door, a staircase handrail, or panelled woodwork in a period home, where the shine emphasises craftsmanship. On whole walls it is rarely the right call in ordinary rooms, because reflections fight with art, screens, and lamplight. If you love the look, test gloss on one door first and live with it before extending.",
      },
      {
        h: "Match finish to room and surface",
        body: "As guidance: ceilings in matte, most walls in matte or eggshell, kitchens and bathrooms in a moisture resistant eggshell or satin, and woodwork in satin or gloss. Hallways and children rooms benefit from washable finishes even at a slight cost to softness. Remember that sheen changes perceived colour, with higher sheen usually reading darker and richer, so sample the actual finish, not just the colour. View samples at an angle to the light, because sheen differences show most when light rakes across the surface.",
      },
    ],
    checklist: [
      "Use matte on ceilings and forgiving bedroom walls",
      "Default to eggshell for most living space walls",
      "Choose satin for woodwork, kitchens, and bathrooms",
      "Reserve gloss for deliberate features such as doors",
      "Sample the exact finish, not only the colour",
      "View samples at an angle to check sheen and flaws",
      "Prep thoroughly, because higher sheen shows every defect",
    ],
    faqs: [
      {
        q: "Which paint finish is best for living room walls?",
        a: "Eggshell suits most living rooms, balancing a soft look with reasonable wipeability. Matte gives a deeper, calmer effect and hides wall flaws better, but marks more easily. Homes with children, pets, or heavy traffic often prefer a washable matte or eggshell, accepting slightly more sheen in exchange for easier cleaning.",
      },
      {
        q: "Why does the same colour look different in two finishes?",
        a: "Sheen changes how light leaves the surface. Matte scatters light, so colour looks softer and lighter, while satin and gloss reflect more directly, making the same colour read deeper and richer. Lighting angle matters too, which is why samples should be checked on the actual wall, in the actual finish, morning and evening.",
      },
      {
        q: "Can I use wall paint on woodwork, or the reverse?",
        a: "It is better to use products made for the surface. Woodwork paints are formulated to level smoothly, resist knocks, and flex slightly with timber movement, while wall paints prioritise coverage and a soft finish. Using wall paint on doors and skirting usually leads to chipping and a finish that marks quickly.",
      },
    ],
    related: ["colour-theory-for-beginners", "colour-palettes-by-room", "budget-room-makeover"],
  },
];
