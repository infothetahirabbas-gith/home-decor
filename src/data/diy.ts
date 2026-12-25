import type { DiyProject } from "./types";

export const diyProjects: DiyProject[] = [
  {
    slug: "paint-a-room-like-a-pro",
    title: "Paint a Room Like a Pro",
    excerpt: "A calm, methodical approach to preparation, cutting in and rolling that gives walls an even finish without drips, lap marks or paint on the trim.",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80",
    alt: "Freshly painted living room with neutral walls and simple furniture",
    difficulty: "Beginner",
    time: "One full day plus drying time between coats",
    materials: ["Interior wall paint in your chosen finish", "Primer for bare or patched areas", "Painter tape for trim and edges", "Dust sheets or drop cloths", "Filler for small holes and cracks", "Sugar soap or mild wall cleaner", "Sandpaper in medium and fine grades"],
    tools: ["Roller frame with medium pile sleeves", "Angled sash brush for cutting in", "Paint tray with liners", "Extension pole for ceilings and high walls", "Putty knife or filling knife", "Step ladder with a stable platform", "Stir sticks and a paint can opener"],
    safety: "Ventilate the room well and follow the paint label for drying times, protective gloves and disposal of leftover paint. Sanding creates dust, so wear a suitable mask and eye protection, and keep dust away from food and children. In older homes, old paint layers may contain lead, so test before sanding or scraping and seek qualified professional advice and follow local codes if lead is suspected. Use a stable ladder and never overreach.",
    steps: [
      "Remove furniture or group it in the centre, cover floors and furniture with dust sheets, and take down curtains, pictures and switch plates where you can do so safely.",
      "Wash walls with sugar soap or mild cleaner to remove grease and dust, rinse with clean water, then let surfaces dry fully before filling or sanding anything.",
      "Fill holes and cracks with filler, slightly proud of the surface, allow it to dry as directed, then sand smooth and wipe away dust with a damp cloth.",
      "Tape skirting boards, window frames and door trim carefully, pressing tape edges down firmly so paint cannot creep underneath and spoil the crisp line you want.",
      "Prime bare plaster, filler patches and any stained areas, because unprimed patches absorb paint differently and can show through as dull flashing on the finished wall.",
      "Cut in around ceilings, corners and trim with an angled brush, working one wall at a time so the brushed edge stays wet when you roll into it.",
      "Roll paint in a loose W pattern, then fill in with light vertical strokes, keeping a wet edge and avoiding pressing hard, which causes roller marks and uneven coverage.",
      "Let the first coat dry fully as the label directs, inspect under good light, touch up missed spots lightly, then apply a second coat for depth and durability.",
      "Remove tape while the final coat is still slightly tacky, pulling it back on itself slowly, then clean brushes promptly and store leftover paint sealed and labelled."
    ],
    troubleshooting: [
      { problem: "Roller marks and lap lines show on the wall.", fix: "You likely let edges dry or pressed too hard. Lightly sand, then recoat the whole wall keeping a wet edge and using gentle, even pressure." },
      { problem: "Paint peels or bubbles over old paint.", fix: "The surface was probably greasy, damp or incompatible. Scrape loose areas, clean, sand, prime with a bonding primer and repaint once fully dry." },
      { problem: "Tape pulled paint off the trim.", fix: "Use low tack tape, apply it to fully cured paint only, and remove it slowly at a low angle while the new coat is still slightly tacky." }
    ],
    faqs: [
      { q: "Do I always need two coats of paint?", a: "Usually yes, especially over a different colour or patched walls. One coat can look patchy in changing daylight and wears faster. Two thinner coats give better coverage, truer colour and a more durable finish than one thick coat applied heavily." },
      { q: "Should I paint the ceiling or walls first?", a: "Paint the ceiling first, then walls, then trim. This order means any ceiling drips land on unfinished walls, and you can cut wall colour neatly up to the finished ceiling line. Trim last gives the sharpest final edge overall in most rooms." }
    ]
  },
  {
    slug: "limewash-effect-wall",
    title: "Create a Limewash Effect Wall",
    excerpt: "Soft, cloudy movement and a matte mineral look for a feature wall, achieved with crosshatch brushwork and patience rather than complicated equipment or specialist skills.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80",
    alt: "Textured neutral wall behind an armchair and side table",
    difficulty: "Intermediate",
    time: "Half a day plus drying time between coats",
    materials: ["Limewash paint or limewash effect paint", "Mineral or bonding primer if the maker requires it", "Painter tape for edges and trim", "Dust sheets for floors and furniture", "Filler for cracks and holes", "Clean water for thinning and rinsing", "Lint free cloths for softening edges"],
    tools: ["Large block brush or limewash brush", "Paint tray or wide bucket", "Stir stick for keeping pigment mixed", "Step ladder with a stable platform", "Sandpaper in fine grade", "Putty knife for filling", "Spray bottle with clean water"],
    safety: "True limewash is alkaline while wet, so wear gloves and eye protection, protect skin, and follow the product label exactly for mixing, application and disposal. Ventilate the room and keep children and pets away until surfaces are dry. Sanding old paint creates dust and older homes may have lead paint, so test before disturbing layers and get qualified professional advice under local codes where lead is possible. Use a stable ladder and avoid overreaching.",
    steps: [
      "Choose one feature wall and test your colour on a large board first, because limewash dries lighter and looks different in morning, afternoon and artificial light.",
      "Clean the wall, fill cracks, sand patches smooth and remove dust, since limewash is thin and will highlight bumps, ridges and poorly repaired damage underneath.",
      "Tape trim, ceilings and adjoining walls, cover the floor, and apply the primer the manufacturer specifies, because limewash needs the correct absorbent base to bond properly.",
      "Mix the paint thoroughly and keep stirring during use, since mineral pigment settles quickly and unstirred paint gives uneven colour strength across the wall surface.",
      "Load the block brush lightly, remove excess on the tray edge, and apply paint in loose crisscross strokes, working in manageable sections while edges remain wet.",
      "Vary stroke direction and pressure deliberately to build cloudy movement, but avoid going back over drying areas repeatedly, which can lift pigment and create muddy patches.",
      "Let the first coat dry fully, expecting it to look paler and patchier than the finished result, then judge coverage before deciding how strong the second coat should be.",
      "Apply the second coat with the same crosshatch movement, softening harsh edges with a barely damp cloth where needed, then remove tape carefully once the surface allows."
    ],
    troubleshooting: [
      { problem: "The finish looks streaky rather than cloudy.", fix: "Strokes were probably too straight or the brush was overloaded. Add another light coat using shorter crisscross strokes and less paint on the brush." },
      { problem: "White powder rubs off on hands.", fix: "The coating may be underbound or applied over an unsuitable surface. Check the product guidance, allow full curing time, and consider the maker recommended sealer." },
      { problem: "Colour dried much lighter than expected.", fix: "Limewash almost always lightens as it dries. Test a deeper shade on a board, view it in your room light, and recoat rather than adding pigment yourself." }
    ],
    faqs: [
      { q: "Can limewash go over ordinary painted walls?", a: "Often yes, but only with the primer system the manufacturer specifies for previously painted surfaces. Limewash needs to grip and absorb correctly. Skipping primer risks peeling, patchiness and powdering, so always follow the product instructions for your exact wall type." },
      { q: "Is limewash suitable for bathrooms?", a: "It can suit low splash areas if the product is rated for humid rooms and sealed as directed, but it is not a substitute for tiles or waterproofing in showers. Check the label carefully and keep direct water away from the finish." }
    ]
  },
  {
    slug: "peel-and-stick-backsplash",
    title: "Install a Peel and Stick Backsplash",
    excerpt: "A renter friendly kitchen refresh using adhesive tiles, careful measuring and clean cuts, with honest notes on heat, steam and surfaces where it will not last.",
    image: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=80",
    alt: "Kitchen worktop and tiled splashback area with cooking utensils",
    difficulty: "Beginner",
    time: "Half a day for a small kitchen run",
    materials: ["Peel and stick backsplash tiles", "Degreaser or sugar soap cleaner", "Painter tape for layout guides", "Silicone sealant suitable for kitchens", "Spare tiles for cuts and mistakes", "Lint free cloths", "Rubbing alcohol for final surface wipe if maker allows"],
    tools: ["Tape measure and pencil", "Spirit level", "Utility knife with fresh blades", "Metal straight edge ruler", "Cutting mat or scrap board", "Scissors for thin flexible tiles", "Smoothing tool or clean roller"],
    safety: "Check the tile maker heat limits before placing anything near a hob, oven or kettle steam, and keep required clearances from heat sources. Never cover electrical outlets, switches or gas fittings, and do not move or alter wiring or plumbing yourself; use a qualified professional and follow local codes for any electrical or gas work. Cut away from your body on a stable surface, ventilate when using cleaners or sealant, and keep blades stored safely.",
    steps: [
      "Measure each wall section carefully, sketch the layout including outlets and corners, and order spare tiles because pattern matching and angled cuts always waste more than expected.",
      "Clean the wall thoroughly with degreaser to remove cooking film, rinse, dry fully, and repair any loose paint, because adhesive fails quickly on greasy or flaky surfaces.",
      "Dry lay tiles on the worktop in order, checking pattern flow and where cuts will fall, so narrow slivers do not end up in the most visible places.",
      "Mark a level starting line with painter tape, since worktops are rarely perfectly level and your first row decides whether every following row looks straight.",
      "Peel back a small section of backing first, align the tile to your guide, then smooth from the centre outward to push out air bubbles as you go.",
      "Butt tiles tightly or follow the maker grout line spacing consistently, checking level every few tiles and adjusting early before adhesive grabs too firmly to move.",
      "Cut around outlets and edges by marking from the back where possible, scoring with a sharp blade against a straight edge, and test fitting before removing backing.",
      "Finish edges with a thin bead of kitchen silicone where tiles meet the worktop, smoothing it with a damp finger or tool for a neat, wipeable seal."
    ],
    troubleshooting: [
      { problem: "Tiles lift at the corners after a few days.", fix: "Grease, steam or a textured wall is usually the cause. Clean again, press firmly, warm gently only if the maker allows, and replace tiles that will not bond." },
      { problem: "Rows drift and grout lines stop matching.", fix: "Stop early, check your starting line with a level, and correct within the next row. Small adjustments spread across several tiles look far less obvious." },
      { problem: "Bubbles appear under flexible tiles.", fix: "Lift the nearest edge slowly and smooth again from the centre outward. Pricking bubbles can leave visible holes, so repositioning is usually the cleaner fix." }
    ],
    faqs: [
      { q: "Will peel and stick tiles damage rental walls?", a: "They are designed to remove more cleanly than real tiles, but removal can still lift weak paint, especially after heat and steam exposure. Test a hidden tile first, keep your landlord permission in writing, and budget time for gentle removal later." },
      { q: "Can I use them behind a cooker?", a: "Only if the manufacturer explicitly rates the product for that heat exposure and clearance. Many adhesive tiles soften, discolour or release near hobs. When in doubt, keep them on cooler splash areas and use a heat safe material behind cooking zones." }
    ]
  },
  {
    slug: "build-a-picture-ledge",
    title: "Build a Picture Ledge",
    excerpt: "A slim timber ledge that lets you rotate prints and small objects without new holes, built from simple boards with secure fixings into the wall structure.",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=80",
    alt: "Framed artwork leaning on a shelf against a wall",
    difficulty: "Beginner",
    time: "Two to three hours plus paint drying time",
    materials: ["Pine or similar board for the base", "Narrow strip for the front lip", "Wood screws suitable for the board thickness", "Wall plugs matched to your wall type", "Wood glue", "Sandpaper in medium and fine grades", "Paint, stain or clear finish", "Wood filler for screw heads"],
    tools: ["Tape measure and pencil", "Hand saw or mitre saw", "Drill and drill bits", "Stud finder for framed walls", "Spirit level", "Screwdriver or driver bits", "Clamps or a helper for holding boards", "Safety glasses and dust mask"],
    safety: "Wear eye protection and a dust mask when cutting and sanding, and clamp boards securely so they cannot kick or slip. Before drilling, check for hidden electrical cables and pipes with a suitable detector and knowledge of your home layout; never drill blindly near outlets or plumbing. Use fixings rated for your wall type and the load, anchor into studs or masonry where possible, and get qualified professional help if you are unsure about structure or local codes.",
    steps: [
      "Decide the ledge length and depth by measuring your largest frame, allowing enough depth for frames to lean safely without overhanging the front lip of the ledge.",
      "Cut the base board and front lip to length, checking cuts are square, then sand all faces and edges smooth, especially the lip your hands will touch.",
      "Glue and screw the front lip to the base from underneath or behind, keeping screw heads hidden, and wipe away squeezed out glue before it dries hard.",
      "Fill any visible screw holes, let filler dry, sand flush, then paint, stain or seal the ledge on all sides so moisture cannot warp the timber later.",
      "Mark the fixing line on the wall with a level, locate studs or solid masonry, and check for hidden cables and pipes before drilling any holes at all.",
      "Drill pilot holes through the back of the ledge, hold it level against the wall with help or clamps, and mark fixing points accurately through those holes.",
      "Drill the wall, insert plugs suited to the wall material where needed, then screw the ledge firmly home, checking level again before tightening every fixing fully.",
      "Load frames gradually, heaviest pieces closest to fixings, lean them at a slight angle, and step back to balance heights, spacing and colours across the whole ledge."
    ],
    troubleshooting: [
      { problem: "The ledge slopes slightly to one side.", fix: "Loosen fixings, recheck with a longer level, pack behind the low end if the wall is uneven, then retighten while a helper holds it true." },
      { problem: "Frames slide forward and topple.", fix: "The lip may be too low or the base too shallow. Deepen the ledge, raise the lip, or add small non slip pads under frame bottoms." },
      { problem: "Fixings feel loose in plasterboard.", fix: "Standard plugs are not enough for loaded ledges. Move fixings into studs or use rated hollow wall anchors, and reduce the load until it feels solid." }
    ],
    faqs: [
      { q: "How much weight can a picture ledge hold?", a: "It depends on board thickness, bracket free span, wall material and fixing quality, so there is no safe universal number. Anchor into studs or masonry, use rated fixings, load gradually, and keep heavy frames near fixing points rather than mid span." },
      { q: "What depth works best for frames?", a: "Most picture ledges work well when the base is deep enough for frames to lean back slightly without slipping. Measure your thickest frame, add breathing room, and avoid very deep ledges that project awkwardly into walkways or above seating or walkways." }
    ]
  },
  {
    slug: "upcycle-a-dresser",
    title: "Upcycle a Dresser",
    excerpt: "Rescue a sturdy secondhand dresser with cleaning, repairs, careful sanding and a fresh painted finish that respects the piece rather than hiding every mark of age.",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80",
    alt: "Living room with wooden furniture and soft neutral decor",
    difficulty: "Intermediate",
    time: "A weekend including drying time between coats",
    materials: ["Furniture paint or primer and topcoat system", "Degreaser or sugar soap cleaner", "Wood filler for dents and old handle holes", "Sandpaper in coarse, medium and fine grades", "Painter tape for drawer edges", "New or cleaned existing handles and screws", "Wax, varnish or clear topcoat if your paint needs it", "Dust sheets and lint free cloths"],
    tools: ["Screwdriver for handles and hardware", "Random orbit sander or sanding block", "Angled brush and small foam roller", "Putty knife for filler", "Dust mask and safety glasses", "Vacuum with brush attachment", "Tack cloth or damp microfibre cloth"],
    safety: "Work with ventilation, wear a dust mask and eye protection when sanding, and follow paint and stripper labels for gloves, fumes and disposal. Older furniture may have lead paint, so test suspect coatings before sanding and seek qualified professional advice and follow local codes if lead is found; never dry sand lead paint. Check the piece is stable, repair loose joints before painting, and keep chemicals away from children, pets and food areas.",
    steps: [
      "Inspect the dresser for wobble, loose joints, sticking drawers and damaged veneer, because paint will not fix structural problems and repairs are easier before any finishing begins.",
      "Remove drawers, handles and hardware, label drawer positions with tape, and store screws in a labelled container so reassembly does not become a guessing game later.",
      "Clean every surface with degreaser to remove polish, wax and hand oils, rinse, and let the piece dry fully, since paint over grease will peel and fisheye.",
      "Fill dents and unwanted handle holes, let filler dry, then sand the whole piece to key the surface, working through grades and keeping edges crisp but not sharp.",
      "Vacuum and wipe away all dust, tape drawer sides if you want them unpainted, and apply a bonding primer where the paint maker recommends it for glossy surfaces.",
      "Apply thin coats of paint with a brush for details and a small roller for flat panels, laying off lightly in one direction to minimise visible brush marks.",
      "Let each coat dry fully, sand very lightly with fine paper between coats, remove dust, and build coverage gradually rather than flooding details with one thick coat.",
      "Add a protective topcoat or wax if your paint system needs it, refit drawers and handles once cured, and allow full curing time before loading drawers heavily."
    ],
    troubleshooting: [
      { problem: "Paint peels off in sheets.", fix: "The surface was likely greasy, waxy or too glossy. Strip loose paint, clean thoroughly, sand to key, use a bonding primer and repaint in thin coats." },
      { problem: "Drawers stick after painting.", fix: "Paint build up on runners or drawer sides is common. Sand contact edges lightly, wax wooden runners, and avoid painting drawer sides thickly in future coats." },
      { problem: "Brush marks look heavy on flat panels.", fix: "Thin coats, a better brush and light final strokes help. Sand lightly once dry and apply a final coat with a foam roller for a smoother finish." }
    ],
    faqs: [
      { q: "Do I need to strip old paint completely?", a: "Not always. Sound paint can often be cleaned, sanded and primed, which saves time and dust. Strip only where coatings are failing, very thick, or hiding detail. Always test older coatings for lead before aggressive sanding or stripping begins in every case." },
      { q: "How long before I can use the dresser?", a: "Dry to touch is not the same as fully cured. Follow the paint maker curing guidance, handle gently at first, and avoid stacking heavy items or closing drawers tightly until the finish has hardened properly for everyday use without marking." }
    ]
  },
  {
    slug: "hang-curtains-higher-and-wider",
    title: "Hang Curtains Higher and Wider",
    excerpt: "Raise and extend your curtain rod so windows look taller, daylight is not blocked by fabric stacks, and the whole room feels calmer and more considered.",
    image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright living room with tall windows and soft furnishings",
    difficulty: "Beginner",
    time: "One to two hours including measuring and steaming",
    materials: ["Curtain rod or track longer than the window", "Brackets and finials to suit the rod", "Wall plugs matched to your wall type", "Curtains with enough width for fullness", "Curtain rings or hooks if needed", "Filler for old bracket holes", "Touch up paint for filled holes"],
    tools: ["Tape measure and pencil", "Spirit level", "Drill and suitable bits", "Stud finder and cable detector", "Screwdriver", "Step ladder with a stable platform", "Steamer or iron for creases"],
    safety: "Use a stable ladder on a flat floor, work with a helper for long rods, and never stand on furniture to reach brackets. Before drilling, check for hidden electrical cables and pipes, especially above windows where lintels and wiring routes vary. Use fixings rated for the wall type and curtain weight, anchor into studs or masonry where possible, and seek qualified professional help if the wall structure is uncertain or local codes affect the work.",
    steps: [
      "Measure the window width and height, then plan the rod to extend beyond each side so open curtains stack mostly on wall, not over the glass and daylight.",
      "Mark bracket positions higher than the frame, closer to the ceiling where proportions allow, keeping both sides level and clear of coving, vents and opening window parts.",
      "Check marked points for studs, masonry, cables and pipes, adjust bracket positions to solid fixing where possible, and confirm the rod length still suits the new spacing.",
      "Drill pilot holes, insert correct plugs for the wall material, and screw brackets firmly home, testing each one with a firm pull before hanging anything heavy.",
      "Fit the rod or track, check it sits level and secure in brackets, then hang curtains and spread fullness evenly so pleats fall in regular, relaxed folds.",
      "Adjust curtain length so hems just kiss the floor or sit neatly at sill level, avoiding pooling fabric in busy walkways, near heaters or where doors swing.",
      "Steam or press creases out once curtains are hanging, train folds with soft ties for a day if needed, then fill and touch up old bracket holes."
    ],
    troubleshooting: [
      { problem: "Curtains still block much of the window.", fix: "The rod is probably too short or brackets sit too close to the frame. Extend the rod further into the wall so stacks clear the glass." },
      { problem: "The rod sags in the middle.", fix: "Long or heavy curtains need a centre support bracket. Add one into solid fixing, or choose a sturdier rod rated for the span and fabric weight." },
      { problem: "Hems look uneven across the window.", fix: "Check the rod is level first, then measure hem to floor at several points. Floors often slope, so adjust each curtain individually for a level appearance." }
    ],
    faqs: [
      { q: "How high above the window should the rod go?", a: "As high as proportions and ceiling details allow, while leaving room for brackets and finials. Raising the rod draws the eye upward and makes ceilings feel taller, but avoid crowding coving or leaving an awkward small gap above the frame." },
      { q: "How wide should curtains be compared with the window?", a: "Curtains need generous fullness to look soft rather than stretched flat. Measure the rod length, not just the glass, and choose fabric width that still folds nicely when closed. Very skimpy curtains look mean and block light poorly at night." }
    ]
  },
  {
    slug: "create-a-gallery-wall",
    title: "Create a Gallery Wall",
    excerpt: "Plan a balanced arrangement of frames on paper first, then hang with consistent spacing so mixed sizes and subjects feel intentional rather than accidental.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80",
    alt: "Wall with framed pictures arranged above a desk area",
    difficulty: "Beginner",
    time: "Half a day including planning and hanging",
    materials: ["Frames in mixed or matching sizes", "Prints, photos or artwork", "Mounts or mats for breathing room", "Picture hooks or screws rated for frame weight", "Wall plugs matched to your wall type", "Painter tape for layout marking", "Paper for templates", "Felt pads for frame backs"],
    tools: ["Tape measure and pencil", "Spirit level or laser level", "Hammer or drill depending on fixings", "Stud finder and cable detector", "Scissors for paper templates", "Step ladder with a stable platform", "Microfibre cloth for glass"],
    safety: "Use fixings rated for each frame weight and your wall type, anchoring heavy pieces into studs or masonry rather than relying on adhesive strips alone. Check for hidden electrical cables and pipes before drilling or hammering, and never hang heavy glass frames above beds or seating where a fall could injure someone. Use a stable ladder, handle glass carefully, and get qualified professional help if wall structure is uncertain or local codes apply.",
    steps: [
      "Gather frames and artwork, clean glass, fit mounts, and decide a loose theme such as colour palette, subject or frame finish to hold varied pieces together visually.",
      "Trace each frame onto paper, cut out templates, label them, and tape templates to the wall so you can rearrange spacing and balance without making holes.",
      "Anchor the arrangement around one larger piece near eye level, then build outward, keeping gaps fairly consistent so the whole grouping reads as one composed shape.",
      "Step back often and photograph the layout, because a phone photo reveals lopsided weight, awkward gaps and colour clashes more clearly than standing close to the wall.",
      "Mark fixing points through the templates, checking each frame hanging hardware position, since wire, sawtooth and D rings all sit at different heights on the frame back.",
      "Check marks for cables, pipes and studs, drill or hammer fixings suited to the wall, and hang the largest frames first to lock the structure of the arrangement.",
      "Hang remaining frames, level each one, add felt pads to lower corners to protect paint and reduce shifting, then adjust spacing by eye from across the room."
    ],
    troubleshooting: [
      { problem: "The arrangement feels lopsided.", fix: "Visual weight is uneven, often from one dark or large piece. Move heavier looking frames toward the centre or balance them with similar weight opposite." },
      { problem: "Frames keep tilting after hanging.", fix: "Single wire fixings rotate easily. Use two D rings or two hooks for larger frames, add felt pads, and check the wall hook sits level and secure." },
      { problem: "Gaps look inconsistent up close.", fix: "Measure gaps between frame edges rather than centres, adjust one row at a time, and accept tiny variation in handmade frames while keeping overall rhythm steady." }
    ],
    faqs: [
      { q: "Should all frames match on a gallery wall?", a: "No, mixed frames can look collected and personal, but repeat something for cohesion, such as black finishes, warm wood tones, white mounts or a limited colour palette. Total randomness usually reads as clutter rather than a deliberate collection on the wall." },
      { q: "How high should the centre of the arrangement be?", a: "Aim for the visual centre around standing eye level in living areas, lower above sofas or beds so it relates to furniture. Avoid floating the grouping near the ceiling, which disconnects it from the room and the people using it." }
    ]
  },
  {
    slug: "refresh-kitchen-cabinets-with-paint",
    title: "Refresh Kitchen Cabinets With Paint",
    excerpt: "A thorough degrease, proper primer and patient thin coats can transform sound cabinet doors, provided you respect curing time and the limits of painted finishes.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
    alt: "Elegant interior with fitted cabinetry and warm lighting",
    difficulty: "Intermediate",
    time: "Three to five days allowing drying and curing time",
    materials: ["Cabinet or furniture paint system", "Bonding primer for glossy or laminate doors", "Degreaser suitable for kitchen cabinets", "Sandpaper in medium and fine grades", "Painter tape and dust sheets", "Wood filler for dents and old handle holes", "New or cleaned handles and screws", "Lint free cloths and tack cloth"],
    tools: ["Screwdriver or drill driver", "Labelled containers for hinges and screws", "Small foam rollers and angled brushes", "Sanding block or random orbit sander", "Dust mask and safety glasses", "Sawhorses or a protected work table", "Vacuum with brush attachment"],
    safety: "Ventilate well, wear a dust mask and eye protection when sanding, and follow paint, primer and cleaner labels for gloves, fumes and disposal. Kitchens contain electrical outlets, appliances, gas and water services, so never paint over sockets, vents or safety labels, and do not disconnect appliances or alter services yourself. Use a qualified professional for electrical, gas or plumbing work and follow local codes. Older painted cabinets may contain lead paint, so test before sanding.",
    steps: [
      "Photograph the kitchen, label every door and drawer, then remove doors, drawers and hardware, storing hinges and screws in labelled containers matched to each cabinet opening.",
      "Clean doors, drawer fronts and frames thoroughly with degreaser, paying attention to areas near handles and the hob, then rinse and dry, because kitchen grease ruins paint adhesion.",
      "Fill dents and unwanted handle holes, let filler dry, sand all surfaces to key the finish, and vacuum and wipe away dust before any primer touches the cabinets.",
      "Apply bonding primer in thin, even coats, especially on laminate, melamine or glossy factory finishes, and let it dry fully before lightly sanding and removing dust again.",
      "Paint frames in place with careful taping around worktops, walls and appliances, keeping paint off hinges, runners, seals and any electrical fittings or ventilation openings nearby.",
      "Paint doors flat on a protected table using a brush for profiles and a foam roller for flat areas, laying off lightly to reduce marks and avoid runs.",
      "Apply additional thin coats with light sanding between them, inspecting under good light, and resist handling doors early because soft paint fingerprints and sticks to frames easily.",
      "Refit hardware and doors only after the maker curing guidance, adjust hinges so gaps look even, and treat the finish gently for the first weeks of use."
    ],
    troubleshooting: [
      { problem: "Paint scratches off near handles.", fix: "Grease remained or curing was rushed. Clean, sand back damaged areas, prime with bonding primer, repaint thinly and allow full cure before regular use." },
      { problem: "Doors stick to frames when closed.", fix: "Paint was still soft or applied too thickly on edges. Let doors cure open, sand contact edges lightly, and add small clear bumpers to reduce contact." },
      { problem: "Roller texture looks orange peel rough.", fix: "Use a finer foam roller, thinner coats and light pressure. Sand smooth once dry, remove dust, and apply a final coat in cooler, less draughty conditions." }
    ],
    faqs: [
      { q: "Can I paint laminate kitchen cabinets?", a: "Often yes if the laminate is sound, thoroughly degreased, sanded to key it and coated with a suitable bonding primer. Peeling, swollen or heat damaged laminate will not become durable with paint, so repair or replace those doors first instead." },
      { q: "How long does painted cabinet finish last?", a: "It depends on preparation, paint quality, curing and how hard the kitchen is used. Well prepared cabinets can look good for years, but edges near handles and sinks need gentle cleaning and occasional touch ups rather than harsh scrubbing or steam." }
    ]
  },
  {
    slug: "make-a-reading-nook",
    title: "Make a Reading Nook",
    excerpt: "Turn an underused corner into a comfortable place to read with the right chair, layered light, a small surface and textiles that invite you to stay.",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1600&q=80",
    alt: "Comfortable armchair in a calm corner of a room",
    difficulty: "Beginner",
    time: "Half a day to arrange, longer if painting or shelving",
    materials: ["Comfortable chair with supportive back and arms", "Cushion and throw in washable fabrics", "Small side table or stool", "Rug or mat to define the corner", "Books, basket or low shelf for current reads", "Curtain or blind for glare control if needed", "Wall art or a plant for a finished feel"],
    tools: ["Tape measure for chair and table fit", "Floor lamp or plug in wall light", "Spirit level if hanging art or shelves", "Drill and fixings if mounting shelves", "Stud finder and cable detector", "Steamer for throw and cushion covers", "Vacuum for preparing the corner"],
    safety: "Keep lamp cables out of walkways and away from chair legs where they can be pinched or tripped over, and never overload outlets or run cables under rugs. Plug in lighting is beginner friendly, but new wired lighting, outlets or switches are electrical work for a qualified professional under local codes. If mounting shelves, anchor into studs or masonry with rated fixings, check for hidden cables and pipes, and keep heavy books low and stable.",
    steps: [
      "Choose a corner with pleasant natural light but no harsh glare on pages, checking morning and evening light so the nook works at the times you actually read.",
      "Measure the space and place a chair you can sit in for an hour comfortably, testing seat height, back support and arm height with a real book in hand.",
      "Add a rug or mat under the chair front legs to define the zone, soften sound and stop the corner feeling like leftover furniture pushed against a wall.",
      "Position a small table within easy reach for a drink, glasses and current book, keeping the surface clear enough that it does not become a dumping ground.",
      "Layer lighting with a floor lamp or plug in wall light aimed over your shoulder onto the page, avoiding bare bulbs in your eyeline that cause glare and fatigue.",
      "Add a cushion for lower back support and a washable throw for warmth, choosing textures that feel good against skin and colours that calm rather than shout.",
      "Finish with low storage for a few current books, one piece of art or a plant, then sit and read for twenty minutes and adjust anything that annoys you."
    ],
    troubleshooting: [
      { problem: "The chair looks good but hurts after twenty minutes.", fix: "Seat depth, back angle or cushion support is wrong for you. Add a lumbar cushion, raise feet on a stool, or swap the chair for one you tested longer." },
      { problem: "Light creates glare on pages or screens.", fix: "Move the lamp behind and beside your shoulder, use a shaded bulb, angle blinds, and avoid positioning the chair facing a bright window directly." },
      { problem: "The corner keeps collecting clutter.", fix: "Give books and chargers a defined basket or shelf, keep the table mostly empty, and return finished books elsewhere weekly so the nook stays inviting." }
    ],
    faqs: [
      { q: "What chair works best for a reading nook?", a: "The best chair supports your back, lets feet rest flat or on a stool, and has arms at a height that supports elbows while holding a book. Test it seated for several minutes, because showroom comfort and hour long comfort differ greatly." },
      { q: "Can a reading nook work in a small room?", a: "Yes, if you choose a compact chair, a slim table and wall mounted or floor lighting that does not eat floor space. Defining the corner with a small rug and keeping storage vertical helps it feel intentional rather than squeezed in." }
    ]
  },
  {
    slug: "balcony-garden-makeover",
    title: "Balcony Garden Makeover",
    excerpt: "Create a green, usable balcony with lightweight planters, honest checks on weight and drainage, and plants chosen for your actual light and wind conditions.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=80",
    alt: "Hands tending green plants in pots outdoors",
    difficulty: "Beginner",
    time: "One day to set up, then seasonal planting and care",
    materials: ["Lightweight pots with drainage holes", "Potting mix suited to containers", "Plants matched to your light and climate", "Saucers or trays to protect the floor", "Slow release fertiliser or liquid feed", "Mulch such as bark or gravel", "Outdoor rug or deck tiles if permitted", "Watering can with a fine rose"],
    tools: ["Tape measure for balcony layout", "Hand trowel and gloves", "Secateurs for pruning", "Brush and dustpan for soil spills", "Watering can or hose where allowed", "Plant labels and marker", "Kneeling pad for comfort"],
    safety: "Check your lease, building rules and local codes before adding heavy planters, fixings, screens or deck tiles, and never overload a balcony structure; wet soil is far heavier than dry. Keep drainage from dripping onto neighbours below, secure tall items against wind, and never lean or climb on railings. Use qualified professionals for structural, electrical or waterproofing concerns, keep outdoor electrics rated and protected, and wash hands after handling soil and fertiliser.",
    steps: [
      "Observe sun, shade and wind across a full day, note where water pools after rain, and check building rules on weight, drainage, railings and visible screening before buying anything.",
      "Measure the balcony and plan zones for seating, planting and walking, keeping the door swing clear and leaving access to drains, outlets and any building maintenance points.",
      "Choose lightweight containers with drainage holes and saucers, grouping larger pots in corners and using vertical space only where fixings are permitted and safely anchored.",
      "Fill pots with container potting mix, leaving a watering gap below the rim, and plant at the same depth plants sat in their nursery pots to avoid stem rot.",
      "Select plants for your real conditions, mixing evergreen structure, seasonal flowers and herbs you will use, and avoid thirsty plants if you travel often without watering help.",
      "Water thoroughly after planting until it drains, add mulch to reduce evaporation, label plants with care needs, and group pots together to create humidity and shelter from wind.",
      "Add a small seat, outdoor cushion storage and soft lighting only where permitted and weather rated, then live with the layout for a week before adding more."
    ],
    troubleshooting: [
      { problem: "Plants wilt despite regular watering.", fix: "Pots may be too small, roots pot bound, or wind is drying foliage fast. Check soil moisture deep in the pot, repot larger, mulch and shelter from wind." },
      { problem: "Water stains the balcony floor or drips below.", fix: "Use saucers, raise pots on feet, water slowly in smaller amounts, and empty excess after rain. Persistent drainage problems need building management advice, not sealant experiments." },
      { problem: "Leaves scorch on a sunny balcony.", fix: "Reflected heat from walls and floors is intense. Move sensitive plants to afternoon shade, choose heat tolerant varieties, water early and mulch to cool roots." }
    ],
    faqs: [
      { q: "How much weight can a balcony hold?", a: "There is no safe universal figure because structures, age and local codes vary. Check your lease and building management guidance, favour lightweight containers, spread loads, and seek qualified professional advice before adding large planters, water features or heavy tiles or structures." },
      { q: "Which plants suit a windy balcony?", a: "Compact, flexible plants with small leaves usually cope better than tall, brittle specimens. Secure pots, group plants for shelter, avoid top heavy containers near railings, and choose varieties rated for your climate and exposure by a local nursery before buying." }
    ]
  }
];
