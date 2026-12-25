import type { WingCategory } from "./types";

export const wingB: WingCategory[] = [
  {
    slug: "home-maintenance",
    name: "Home Maintenance",
    tagline: "Small checks on a steady rhythm that stop big problems early",
    intro: "Good maintenance is less about heroic weekends and more about noticing change early: a stain that grows, a door that starts to stick, a filter that has quietly clogged. This section organises that noticing into seasonal, monthly and annual routines, then goes system by system through plumbing, heating and cooling, roofs and gutters, pests and appliances. Each guide separates simple homeowner checks from work that belongs with a qualified professional, and explains what to record so patterns become obvious. Keep a simple log with dates and photos, and small tasks stay small instead of turning into emergency repairs.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
    alt: "Cleaning and home maintenance supplies arranged beside a sink",
    faqs: [
      {
        q: "How much time does routine home maintenance actually take?",
        a: "Most homes need a short monthly walk-through, a longer seasonal session a few times a year, and one thorough annual review. The monthly pass is mainly looking, listening and testing alarms, while seasonal work covers gutters, filters and outdoor drainage. Spreading tasks this way keeps each session manageable and avoids a single overwhelming weekend."
      },
      {
        q: "What should I write down in a maintenance log?",
        a: "Record the date, what you checked, what you found, and any part or filter size you replaced. Photograph meter readings, appliance labels and any stain or crack you are monitoring, with something for scale. Over a year, that log shows whether a mark is stable or spreading and makes professional visits far more productive."
      }
    ],
    subcategories: [
      {
        slug: "seasonal-maintenance-checklist",
        name: "Seasonal Maintenance Checklist",
        intro: "Each season stresses a house differently, so rotate your focus rather than repeating the same list four times. Before wet or cold weather, clear gutters, check roof flashings from the ground, test outdoor drainage and seal gaps around pipes. Before hot weather, clean cooling filters, shade sun-struck rooms and check window operation. After storms, walk the boundary looking for lifted tiles, fallen branches and blocked drains. Photograph anything questionable and compare it next season before deciding it needs repair.",
        checklist: ["Clear gutters and check downpipes run freely", "Inspect roof, flashings and chimney from ground level", "Test smoke and carbon monoxide alarms", "Check window and door seals for gaps and damage", "Walk the garden for drainage, trees and boundary issues"],
        safety: "Use a stable ladder on firm, level ground and never lean beyond its rails to reach gutters. Leave roof access, chimney work and anything near overhead power lines to qualified professionals.",
        faqs: [
          {
            q: "When is the best time to do seasonal checks?",
            a: "Aim for the changeover weeks before your wettest, coldest or hottest period, while weather still allows outdoor work comfortably. A second quick check after the first major storm of the season catches problems the earlier pass could not predict, such as shifted tiles or drains blocked by washed-down debris."
          },
          {
            q: "What if I rent rather than own my home?",
            a: "You can still do visual checks, test alarms, clean filters you can reach safely and keep vents clear. Report leaks, roof damage, heating faults and pest signs to your landlord promptly in writing, with dated photos. Avoid altering plumbing, electrics or the structure without written permission, however minor the change seems."
          }
        ]
      },
      {
        slug: "monthly-home-checks",
        name: "Monthly Home Checks",
        intro: "A monthly check works because it is short enough to actually happen. Walk the same route each time: alarms, under-sink cupboards, the water heater area, ceilings below bathrooms, window locks, and any corner that has shown damp before. Run taps in little-used rooms to keep traps filled, flush spare toilets, and look for slow drips, musty smells or new insect activity. Note anything that changed since last month, even if it seems trivial, because change is the earliest warning sign.",
        checklist: ["Test smoke and carbon monoxide alarms", "Look under sinks and around toilets for drips", "Run little-used taps and flush spare toilets", "Check ceilings and corners for new stains", "Note meter readings and compare with last month"],
        safety: "Monthly checks are visual only, so keep hands off wiring, gas fittings and sealed appliance panels. If you smell gas, see sparking or find water near electrics, leave the area and contact the relevant emergency service or licensed professional.",
        faqs: [
          {
            q: "Why run taps in rooms I rarely use?",
            a: "Traps under sinks, baths and floor drains hold a plug of water that blocks sewer smells and insects. In unused rooms that water slowly evaporates, so running each tap briefly and flushing the toilet refills the trap. It also reveals stiff valves or slow leaks before a guest visit does."
          },
          {
            q: "How do meter readings help spot problems?",
            a: "A sudden rise in water use with no change in habits can point to a hidden leak, a running toilet or a dripping outdoor tap. Electricity or gas jumps can flag a failing appliance or heating fault. Comparing monthly readings against your own baseline is more useful than any general average."
          }
        ]
      },
      {
        slug: "annual-home-inspection",
        name: "Annual Home Inspection",
        intro: "Once a year, slow down and inspect the whole property as if you were buying it. Start outside with roof lines, gutters, walls, paths and drainage, then work room by room checking floors, windows, ceilings and cupboards. Open the loft hatch if safe, look for daylight through the roof, damp insulation or pest droppings, and review your maintenance log for recurring issues. Sort findings into urgent, plan soon and monitor, then get professional quotes for anything structural, electrical or gas related.",
        checklist: ["Inspect roof, walls, paths and drainage outside", "Check every room for damp, cracks and sticking doors", "Look in the loft for leaks, pests and insulation gaps", "Review appliance ages and service records", "Sort findings into urgent, planned and monitor lists"],
        safety: "Do not walk on roofs, enter confined spaces or disturb material you suspect contains asbestos. Structural movement, gas appliances and consumer unit work require licensed professionals working to local codes.",
        faqs: [
          {
            q: "Should I hire a professional inspector every year?",
            a: "Not necessarily, but a professional inspection is worthwhile after buying, before selling, after major storms, or when your own checks keep finding the same unexplained symptoms. A trained inspector with moisture meters and roof access often spots patterns, such as one leak causing several stains, that room-by-room checks miss."
          },
          {
            q: "What counts as urgent versus monitor?",
            a: "Active leaks, gas smells, electrical faults, sewage problems and anything affecting safe heating or hot water are urgent. Hairline plaster cracks, minor sealant gaps and stable old stains can usually be photographed, dated and monitored. When in doubt, ask a professional rather than guessing about safety-related faults."
          }
        ]
      },
      {
        slug: "plumbing-maintenance",
        name: "Plumbing Maintenance",
        intro: "Plumbing rewards gentle attention: know where your main shut-off valve is, test it occasionally so it does not seize, and keep an eye on flexible hoses under sinks and behind washing machines. Clear slow drains before they block completely, clean tap aerators when flow drops, and insulate exposed pipes where freezing is a risk. Watch water pressure, since persistently high pressure strains joints and appliance valves. Small drips fixed early protect cabinets, floors and ceilings from far costlier water damage.",
        checklist: ["Locate and gently test the main shut-off valve", "Inspect flexible hoses for bulges, rust or fraying", "Clean tap aerators and shower heads", "Clear slow drains before they block fully", "Insulate exposed pipes in cold spaces"],
        safety: "Turn off the water supply and open a tap to relieve pressure before loosening any fitting. Gas water heaters, sealed heating systems and work governed by local plumbing codes belong with licensed plumbers.",
        faqs: [
          {
            q: "How often should flexible hoses be replaced?",
            a: "Follow the manufacturer guidance for your hose type and replace sooner if you see bulging, corrosion, fraying or damp at the crimped ends. These hoses sit under constant pressure, so a failure can flood a room quickly. Note the installation date on a tag so age is never a guess."
          },
          {
            q: "What causes a drain to keep slowing down?",
            a: "Hair, soap residue, grease and food scraps gradually narrow the pipe, and a partial blockage collects more debris each week. Cleaning the trap and using a drain strainer usually helps, but repeated slow drainage across several fixtures can indicate a deeper blockage or venting problem that needs professional diagnosis."
          }
        ]
      },
      {
        slug: "heating-and-cooling-care",
        name: "Heating and Cooling Care",
        intro: "Heating and cooling systems work hardest exactly when failure hurts most, so service them in the quieter shoulder seasons. Clean or replace filters as the manufacturer directs, keep vents and radiators unblocked by furniture, and bleed radiators that stay cold at the top. Check outdoor units for leaves and clearance, listen for new noises, and make sure thermostats read sensibly against a room thermometer. Book professional servicing for gas, oil or refrigerant systems rather than opening sealed components yourself.",
        checklist: ["Clean or replace filters on schedule", "Keep vents, radiators and returns unblocked", "Bleed radiators that are cold at the top", "Clear leaves and debris from outdoor units", "Book professional servicing before peak season"],
        safety: "Never open gas appliances, refrigerant circuits or sealed boiler components yourself. Use licensed heating engineers, keep carbon monoxide alarms working, and follow local codes for servicing and ventilation requirements.",
        faqs: [
          {
            q: "How do I know a filter needs changing?",
            a: "Hold it up to the light: if light barely passes or the surface looks matted with dust, it is restricting airflow. Check more often during pollen season, renovations or if you have shedding pets. A clogged filter makes the system run longer, raises energy use and can strain motors."
          },
          {
            q: "Why is one room always colder than the rest?",
            a: "Common causes include a blocked or closed vent, air trapped in a radiator, poor insulation, or a thermostat located in a warmer room. Check the simple causes first, then note whether the problem follows windy weather or specific times of day. That pattern helps a heating engineer balance the system properly."
          }
        ]
      },
      {
        slug: "roof-and-gutter-care",
        name: "Roof and Gutter Care",
        intro: "Most roof trouble starts at edges and junctions rather than in the middle of a slope. From the ground, look for slipped or cracked tiles, sagging gutter runs, staining below joints and vegetation growing where water should flow. Keep gutters and downpipes clear so water is carried away from walls and foundations instead of spilling over. After storms, check the loft for fresh damp patches. Prompt attention to a small flashing gap prevents the slow rot that turns a repair into a rebuild.",
        checklist: ["Scan roof slopes for slipped or cracked tiles", "Clear gutters and confirm downpipes flow freely", "Check gutter joints for drips and staining", "Trim branches that overhang or rub the roof", "Inspect the loft after heavy rain for damp"],
        safety: "Roof work is a leading cause of serious falls, so inspect from the ground or a window where possible. Use professional roofers for access, fragile surfaces and any work near overhead cables.",
        faqs: [
          {
            q: "How often should gutters be cleaned?",
            a: "Homes under trees usually need cleaning at least twice a year, ideally after leaf fall and again after spring blossom or seed drop. Homes with few nearby trees may need less. Overflowing during rain, plants sprouting in the gutter or staining on the wall below all signal it is overdue."
          },
          {
            q: "Can a small roof leak wait until summer?",
            a: "A temporary cover arranged by a roofer may be sensible, but an unaddressed leak rarely stays small. Water tracks along timbers, soaks insulation and feeds mould far from the entry point. At minimum, get the cause identified promptly so you know whether waiting is genuinely safe."
          }
        ]
      },
      {
        slug: "pest-prevention",
        name: "Pest Prevention",
        intro: "Prevention beats treatment because most pests are simply exploiting food, water and shelter you can remove. Seal gaps around pipes and cables, fit door sweeps, store food in closed containers and fix the drips that give insects a water source. Keep firewood and clutter away from walls, trim vegetation touching the house, and clear fallen fruit promptly. Identify droppings, webs or damage before reaching for sprays, since the right response depends entirely on which pest you actually have.",
        checklist: ["Seal gaps around pipes, cables and vents", "Store food and pet food in closed containers", "Fix drips and clear standing water", "Move firewood and clutter away from walls", "Trim plants touching the house exterior"],
        safety: "Read pesticide labels fully, keep products away from children and pets, and never mix chemicals. For infestations in walls, termites or protected species, use licensed pest professionals and follow local regulations.",
        faqs: [
          {
            q: "What attracts ants into a kitchen?",
            a: "Ants follow scent trails to sugar, grease, pet food and water, entering through gaps too small to notice. Wipe trails with soapy water, clean under appliances, seal the entry point once activity stops, and store sweet foods in sealed jars. Removing the food source usually ends the trail within days."
          },
          {
            q: "How can I tell if noises in the loft are pests?",
            a: "Scratching at night, droppings along beams, shredded insulation and gnawed cables all point to rodents or birds, while daytime scurrying suggests squirrels. Photograph droppings for identification and check for entry gaps at eaves. Never handle droppings barehanded, and call a professional if wiring may be damaged."
          }
        ]
      },
      {
        slug: "appliance-care",
        name: "Appliance Care",
        intro: "Appliances last longer when they can breathe, drain and stay level. Clean refrigerator coils and door seals, empty washing machine filters, run dishwasher cleaning cycles, and descale kettles and coffee machines where water is hard. Leave clearance around dryers and ovens, check hoses and cords for wear, and keep manuals or model numbers in one folder. Note unusual noises, smells or longer cycle times early, because a minor part replaced in time often saves the whole machine.",
        checklist: ["Clean fridge coils, seals and drip trays", "Empty washing machine and dishwasher filters", "Descale kettles and coffee machines as needed", "Check hoses, cords and plugs for damage", "Keep model numbers and manuals together"],
        safety: "Unplug appliances before cleaning filters or reaching into moving parts, and never bypass safety switches. Gas appliances, refrigerant repairs and hardwired electrical work require licensed professionals under local codes.",
        faqs: [
          {
            q: "Why does my washing machine smell musty?",
            a: "Detergent residue, trapped lint and standing water in the door seal feed mould, especially when the door stays shut between washes. Wipe the seal, clean the filter, run a hot empty cycle as the manual allows, and leave the door ajar afterwards. Using less detergent often helps more than stronger products."
          },
          {
            q: "When is repair better than replacement?",
            a: "Consider the appliance age, parts availability, energy use and whether the fault is isolated or one of several. A single failed pump or element on a sound machine usually merits repair, while repeated breakdowns, rusted drums or unavailable parts point the other way. Get a written diagnosis before deciding."
          }
        ]
      }
    ]
  },
  {
    slug: "home-repairs",
    name: "Home Repairs",
    tagline: "Fix the cause, not just the symptom, and know where DIY stops",
    intro: "Repairs go well when you diagnose before you decorate. A stain, crack or sticking door is a symptom, and covering it without finding the cause usually means doing the job twice. This section walks through leaks, walls and ceilings, doors and windows, floors, tile and grout, electrical safety, damp and mould, and genuine emergencies. Each guide explains what a confident homeowner can reasonably tackle, what tools and preparation matter, and where licensed trades and local codes take over. Honest limits protect both your home and your safety.",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=80",
    alt: "Hand tools laid out ready for a home repair job",
    faqs: [
      {
        q: "How do I decide whether a repair is DIY or professional?",
        a: "Ask three questions: could a mistake injure someone, could it cause hidden damage, and does local code require a licensed trade? Painting, filling and simple adjustments usually pass that test, while gas, most electrical work, structural changes and pressurised plumbing often do not. When unsure, a professional assessment is cheaper than undoing a bad repair."
      },
      {
        q: "What basic tools cover most small repairs?",
        a: "A tape measure, spirit level, adjustable spanner, pliers, screwdriver set, utility knife, hammer, drill driver, stud finder and a good torch handle most household jobs. Add painter tape, filler, sealant and spare fixings, and store everything together. Sharp, well kept tools are safer and produce cleaner results than improvised substitutes."
      }
    ],
    subcategories: [
      {
        slug: "fixing-leaks",
        name: "Fixing Leaks",
        intro: "Start every leak by stopping the water, not by reaching for sealant. Turn off the local valve or the main supply, open a tap to drain pressure, then dry the area and watch where moisture first reappears. Many leaks are simple: a perished washer, a loose compression nut, cracked sealant around a bath, or a hose connection that needs reseating. Others, like pinhole corrosion or leaks inside walls, need a plumber. Photograph the source before dismantling so reassembly is not guesswork.",
        checklist: ["Turn off water at the local or main valve", "Dry the area and trace the first moisture", "Check washers, nuts and hose connections", "Replace perished parts rather than overtightening", "Test under pressure and recheck after an hour"],
        safety: "Keep water away from sockets and appliances, and switch off power to affected circuits if water has reached electrics. Pressurised, gas-heated or concealed pipework should be handled by a licensed plumber to local codes.",
        faqs: [
          {
            q: "Why does a leak only appear sometimes?",
            a: "Intermittent leaks often follow use: a bath waste that drips only when full, a shower seal that fails under spray, or a pipe joint that weeps when hot water expands it. Reproduce the conditions deliberately, one fixture at a time, and watch with a dry tissue, which shows moisture sooner than fingertips."
          },
          {
            q: "Can sealant fix a leaking pipe joint?",
            a: "Surface sealant rarely holds against water pressure and can hide continuing damage inside the joint. Proper fixes replace the washer, remake the joint with correct thread seal, or cut out damaged pipe. Sealant has its place around baths and sinks, where it sheds surface water rather than containing pressure."
          }
        ]
      },
      {
        slug: "wall-and-ceiling-repairs",
        name: "Wall and Ceiling Repairs",
        intro: "Most wall repairs are preparation in disguise. Hairline cracks need opening slightly, filling in thin layers and sanding flush, while larger holes in plasterboard need a backing patch so filler has something to grip. Stains must be dry and sealed with a stain-blocking primer or they will bleed through new paint. Before drilling or cutting, check for pipes and cables, and treat recurring cracks that widen or run diagonally as a possible movement issue worth professional assessment rather than repeated filling.",
        checklist: ["Confirm the area is dry and the cause fixed", "Open hairline cracks slightly before filling", "Use backing patches for larger holes", "Apply filler in thin layers, sanding between", "Seal stains with stain-blocking primer before paint"],
        safety: "Use a detector before drilling into walls that may hide cables or pipes, and wear a mask when sanding filler or old paint. Suspected asbestos in textured coatings or boards must be assessed by specialists, never sanded.",
        faqs: [
          {
            q: "Why does filler keep cracking in the same place?",
            a: "Thick filler shrinks as it dries, and cracks over moving joints, such as where plasterboard meets timber, will reopen with seasonal movement. Apply thin layers, use flexible filler or tape on joints, and accept that some locations need a movement joint. Widening cracks, however, deserve structural advice."
          },
          {
            q: "How do I match a textured ceiling finish?",
            a: "Perfect matches are difficult, so test texture products on card first and compare in the same light. Feather the repair edges widely rather than creating a neat rectangle, which draws the eye. Older textured coatings may contain asbestos, so have unknown material tested before scraping or sanding anything."
          }
        ]
      },
      {
        slug: "door-and-window-repairs",
        name: "Door and Window Repairs",
        intro: "Doors and windows usually fail gradually: hinges drop, seals perish, locks stiffen and timber swells with the seasons. Diagnose by watching where the door binds and whether gaps are even, since an uneven gap points to hinge or frame movement rather than the door itself. Tighten hinge screws, lubricate locks with graphite rather than oil, and replace flattened weather seals to cut draughts. For windows, clean tracks, check drainage slots and never force a stuck sash, which can crack glass or distort frames.",
        checklist: ["Check gaps are even around the door", "Tighten hinge screws and adjust where possible", "Lubricate locks with graphite, not oil", "Replace flattened or split weather seals", "Clear window tracks and drainage slots"],
        safety: "Support heavy doors before removing hinge pins, and treat cracked or large glass panes as professional work. Fire doors must never be planed, wedged or fitted with unapproved hardware, as local fire codes govern them strictly.",
        faqs: [
          {
            q: "Why does my door stick only in winter?",
            a: "Timber absorbs moisture from humid indoor air and swells slightly, which matters when clearances were tight to begin with. Improve ventilation, check whether the binding edge is bare unpainted timber, and plane minimally if needed, then seal the edge. Removing too much in winter leaves a draughty gap in summer."
          },
          {
            q: "How can I stop a draughty window without replacing it?",
            a: "Replace perished seals, adjust hinges or latches so the sash pulls closed evenly, and add brush strips or secondary glazing where appropriate. Check that trickle vents still work, since sealing a room completely can create condensation problems. If the frame itself is rotten or distorted, repair options narrow considerably."
          }
        ]
      },
      {
        slug: "floor-repairs",
        name: "Floor Repairs",
        intro: "Floor repairs depend on identifying the material first, because timber, laminate, vinyl and tile each fail differently. Squeaks usually mean movement between board and joist or subfloor, loose laminate joints suggest moisture or an uneven base, and lifting vinyl often traces back to damp or failed adhesive. Fix the cause, match replacement boards from an inconspicuous area if spares are unavailable, and acclimatise new timber in the room before fitting. Keep spare boards from every flooring project for exactly these moments.",
        checklist: ["Identify the flooring material and construction", "Find and fix moisture or movement causes first", "Check subfloor flatness before relaying boards", "Acclimatise replacement timber in the room", "Keep spare boards and matching finish aside"],
        safety: "Wear knee protection and eye protection when cutting or prising boards, and check for pipes or cables before screwing into floors. Old vinyl tiles and adhesives may contain asbestos, so test before disturbing them.",
        faqs: [
          {
            q: "What causes a floorboard to squeak?",
            a: "A squeak is friction: a board moving against a nail, joist or neighbouring board as weight passes over it. Screwing the board firmly to the joist usually cures it, provided you first confirm there are no pipes or cables beneath. Powdered graphite in the joint can quiet minor rubbing between boards."
          },
          {
            q: "Can one damaged laminate plank be replaced?",
            a: "Often yes, either by unclicking rows back to the damaged plank or by cutting it out and gluing in a trimmed replacement. The second method is faster but less strong. Either way, find why it failed first, because moisture damage or a bouncing subfloor will ruin the new plank too."
          }
        ]
      },
      {
        slug: "tile-and-grout-repairs",
        name: "Tile and Grout Repairs",
        intro: "Grout is a sacrificial surface that protects the wall behind, so cracked or missing grout in a shower is a waterproofing problem, not just a cosmetic one. Rake out failed grout to a sound depth, let the substrate dry, then regrout and seal where the manufacturer recommends. A single cracked tile can be cut out and replaced if you have a spare, but widespread cracking suggests movement or a failing substrate. Flexible silicone, not grout, belongs in corners and where tile meets bath or tray.",
        checklist: ["Rake out cracked grout to sound material", "Allow the substrate to dry fully", "Regrout, then seal if recommended", "Use silicone in corners and movement joints", "Keep spare tiles from the original batch"],
        safety: "Wear eye protection and a mask when cutting tiles or raking grout, as fragments and dust are sharp. If tiles sit over suspected asbestos board or crumbling substrate, stop and get specialist advice before removal.",
        faqs: [
          {
            q: "Why does shower grout keep going black?",
            a: "Mould feeds on soap residue in persistently damp grout, especially where ventilation is poor and the surface never fully dries. Clean with a suitable mould treatment, improve extraction, squeegee walls after use, and consider epoxy grout or sealer in problem areas. Recurring mould behind loose grout means water is already behind the tiles."
          },
          {
            q: "How do I remove one cracked tile cleanly?",
            a: "Score and rake out the surrounding grout first so vibration does not crack neighbours, then break the tile from the centre outward with controlled taps. Clean old adhesive back to a flat substrate, bed the replacement evenly, and grout once set. Matching colour and size is easiest with original spares."
          }
        ]
      },
      {
        slug: "electrical-repairs-safety",
        name: "Electrical Repairs Safety",
        intro: "Electrical safety starts with knowing your limits and your consumer unit. Learn which breaker controls which circuit, label them clearly, and test sockets and alarms without opening accessories. Flickering lights, warm sockets, burning smells, repeated breaker trips and buzzing are warnings to stop using the circuit and call an electrician, not invitations to investigate live wiring. Many jurisdictions require licensed electricians for new circuits, bathroom work and consumer unit changes, and require certification that protects you when selling or insuring the home.",
        checklist: ["Label every breaker at the consumer unit", "Test residual current devices as instructed", "Stop using warm, buzzing or damaged sockets", "Keep water and electrics strictly apart", "Use licensed electricians for regulated work"],
        safety: "Never work on live circuits, and treat every conductor as live until proven otherwise with proper testing by a qualified person. Gas and electrical work must follow local codes, permits and certification requirements.",
        faqs: [
          {
            q: "Why does a breaker keep tripping?",
            a: "A breaker trips from overload, a short circuit or an earth fault, and repeated resetting without diagnosis risks overheating wiring. Unplug appliances on that circuit and see whether it holds; if it trips with nothing connected, leave it off and call a licensed electrician. The trip is protection working, not an inconvenience."
          },
          {
            q: "Are plug-in socket testers enough to prove safety?",
            a: "A basic tester can reveal some wiring errors, such as missing earth or reversed polarity, but it cannot measure earth quality, insulation condition or fault protection properly. Treat a pass as limited reassurance, not certification. Formal inspection and testing by a qualified electrician is the reliable route, especially in older homes."
          }
        ]
      },
      {
        slug: "damp-and-mould",
        name: "Damp and Mould",
        intro: "Damp has distinct causes that look similar: condensation on cold surfaces, penetrating rain through defects, plumbing leaks, and rising moisture from the ground. Diagnose by pattern and timing, noting whether patches follow rain, bathing, or cold nights, and whether they sit high, low or behind furniture. Fix the moisture source, improve ventilation and heating balance, then clean mould safely once surfaces dry. Painting over mould without changing conditions simply schedules its return, usually within a single season.",
        checklist: ["Map patches against rain, bathing and cold nights", "Fix leaks, gutter defects and cracked render", "Ventilate bathrooms and kitchens at source", "Move furniture slightly away from cold walls", "Clean mould only after drying the source"],
        safety: "Wear gloves, eye protection and a suitable mask when cleaning mould, ventilate the room, and never mix bleach with other cleaners. Large areas, hidden growth or health symptoms warrant professional remediation and medical advice respectively.",
        faqs: [
          {
            q: "How can I tell condensation from a leak?",
            a: "Condensation favours cold corners, window reveals and walls behind furniture, worsening overnight and in cold spells, often with surface mould. Leaks follow rain or plumbing use and can stain ceilings or one localised patch. A moisture meter helps, but timing notes over a few weeks usually reveal the pattern."
          },
          {
            q: "Does mould-resistant paint solve the problem?",
            a: "It can slow regrowth on a properly prepared, dry surface, but it does not remove moisture. If humidity stays high or water keeps entering, mould will return through or around the coating. Treat paint as the final layer after ventilation, heating and defect repairs have changed the conditions."
          }
        ]
      },
      {
        slug: "emergency-repairs",
        name: "Emergency Repairs",
        intro: "In an emergency, your job is to make the home safe and limit damage, not to complete the repair. Know how to shut off water, electricity and gas supplies before you ever need to, and keep torches, buckets, towels and a basic tool kit accessible. Photograph damage for insurers once everyone is safe, and keep receipts for emergency call-outs. A calm sequence, people first, services isolated, damage contained, professional called, prevents a bad hour from becoming a dangerous one.",
        checklist: ["Know water, gas and electricity shut-off points", "Keep torches, buckets and towels accessible", "Isolate the affected service if safe to do so", "Photograph damage once everyone is safe", "Keep emergency trade contacts in one place"],
        safety: "If you smell gas, see fire or sparking, or suspect structural collapse, leave immediately and call emergency services from outside. Do not re-enter or operate electrical switches until professionals declare it safe.",
        faqs: [
          {
            q: "What should I do first with a burst pipe?",
            a: "Turn off the main water supply, open taps to drain the system, and switch off electricity to any area where water threatens sockets or fittings. Move belongings, contain water with towels and buckets, then call a plumber. Photograph the damage and keep the failed section if your insurer may want evidence."
          },
          {
            q: "How do I find a trustworthy emergency tradesperson?",
            a: "Prepare before an emergency: save licensed local plumbers, electricians and locksmiths recommended by neighbours or trade bodies, and check credentials in calm conditions. During a crisis, confirm call-out terms before work starts, avoid large cash demands upfront, and remember that urgency does not suspend your right to clear pricing."
          }
        ]
      }
    ]
  },
  {
    slug: "kitchen-improvement",
    name: "Kitchen Improvement",
    tagline: "Better cooking, storage and light, with or without a full remodel",
    intro: "Kitchens improve most when layout, storage, lighting and services are planned together rather than bought piecemeal. This section covers full remodeling decisions alongside smaller wins: refacing cabinets, choosing worktops and backsplashes, organising storage, layering light, selecting appliances, stretching a small footprint and understanding basic plumbing. Throughout, the emphasis is on how you actually cook, clean and gather, measured clearances, durable materials and honest sequencing. Gas, electrical and structural changes belong with licensed professionals, but good planning decisions are entirely yours to make well.",
    image: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright kitchen with fitted cabinets and a central work area",
    faqs: [
      {
        q: "Should I remodel fully or improve what I have?",
        a: "If the layout works, cabinets are sound and services are where you need them, refacing, new worktops, lighting and storage upgrades can transform daily use with far less disruption. Full remodeling earns its cost when walls, plumbing or electrics must move, or storage is fundamentally short. Decide from how the room fails you, not from photographs."
      },
      {
        q: "What should be planned first in a kitchen project?",
        a: "Measure accurately, note door and window swings, and map existing plumbing, gas and electrical points before choosing finishes. Then plan storage around your actual cookware and food, set lighting positions, and only then select colours and materials. Services and clearances constrain everything else, so discovering them late is what causes expensive redesigns."
      }
    ],
    subcategories: [
      {
        slug: "kitchen-remodeling",
        name: "Kitchen Remodeling",
        intro: "A successful remodel starts with an honest brief: who cooks, how many gather, what storage is missing and which frustrations matter most. Keep plumbing and gas points in place where possible to control complexity, protect clear walkways between counters and islands, and plan the work triangle around your real habits rather than a diagram. Sequence trades properly, from strip-out and first-fix services to cabinets, worktops, tiling and final connections, and agree how you will cook and wash up during the works.",
        checklist: ["Write a brief based on real cooking habits", "Measure room, doors, windows and services accurately", "Protect walkways and appliance door swings", "Sequence trades from first fix to finishing", "Plan temporary cooking and washing arrangements"],
        safety: "Gas work, new electrical circuits and structural alterations require licensed professionals, permits and compliance with local codes. Never cap gas or move consumer units as a DIY task during a remodel.",
        faqs: [
          {
            q: "How long does a kitchen remodel usually take?",
            a: "Timelines vary with size, structural work and lead times for cabinets and worktops, so get a written schedule from your installer rather than relying on general estimates. The visible fitting stage is only part of it; measuring, ordering, first-fix services and making good all take time. Build contingency for hidden defects found at strip-out."
          },
          {
            q: "Is an island always a good idea?",
            a: "Only if clearances survive it. You need comfortable passage on all working sides, room for appliance doors and drawers to open, and a reason for the island beyond looks, such as prep space, seating or storage. In a tight kitchen, a peninsula or a movable table often works harder than a fixed island."
          }
        ]
      },
      {
        slug: "cabinet-refacing-and-painting",
        name: "Cabinet Refacing and Painting",
        intro: "If cabinet boxes are solid and the layout suits you, new doors, drawer fronts and hardware can renew the whole room. Painting existing doors demands meticulous degreasing, sanding, priming and thin coats, with doors removed and labelled so hinges return to the same holes. Refacing adds new veneer or panels to visible frames for a factory-like finish. Either way, upgrade soft-close hinges and handles at the same time, and test your colour on one door in real kitchen light before committing.",
        checklist: ["Confirm cabinet boxes are sound and square", "Degrease, sand and prime before painting", "Label doors, drawers and hinge positions", "Test colour on one door in kitchen light", "Replace tired hinges and handles together"],
        safety: "Ventilate well when using primers and paints, follow product safety data, and test old paint layers for lead before sanding in older homes. Keep solvents and spray products away from naked flames and food preparation areas.",
        faqs: [
          {
            q: "Will painted cabinets withstand daily kitchen use?",
            a: "Yes, if preparation is thorough and you use a paint system made for cabinets, applied in thin coats with full curing time before heavy use. Most failures trace to grease left on the surface, skipped primer or doors rehung too soon. Keep a small touch-up pot for the inevitable knock."
          },
          {
            q: "When is refacing not worth it?",
            a: "If boxes are water damaged, sagging, badly laid out or too shallow for modern storage, new fronts only decorate the problem. Refacing also makes less sense when you plan to move plumbing or appliances soon. In those cases, saving toward replacement cabinets usually serves you better than a cosmetic layer."
          }
        ]
      },
      {
        slug: "worktops-and-backsplashes",
        name: "Worktops and Backsplashes",
        intro: "Worktops take heat, knives, water and daily abrasion, so choose by how you cook rather than by showroom shine alone. Timber needs oiling and care around sinks, laminate is forgiving and varied, solid surfaces allow seamless joins, and stone demands professional templating and support. Backsplashes should protect the wall behind hob and sink, with sealed junctions where surfaces meet. Always confirm overhangs, cut-out positions and appliance clearances before fabrication, because a templating error cannot be sanded away afterwards.",
        checklist: ["Match material to heat, water and knife habits", "Confirm support for heavy stone surfaces", "Template cut-outs after cabinets are level", "Seal junctions at hob, sink and corners", "Check overhangs against stools and walkways"],
        safety: "Cutting stone and engineered surfaces creates hazardous silica dust, so fabrication belongs in professional workshops with extraction. At home, use eye and respiratory protection for any cutting and follow manufacturer guidance exactly.",
        faqs: [
          {
            q: "Which worktop is easiest to live with?",
            a: "It depends on your tolerance for maintenance. Laminate and solid surfaces forgive everyday spills, timber rewards oiling with warmth but marks near sinks, and stone resists heat while needing sealing depending on type. Choose the care routine you will genuinely keep, not the one you admire in principle."
          },
          {
            q: "How high should a backsplash go?",
            a: "At minimum it should cover the splash zone behind hob and sink, and many kitchens run it to the underside of wall cabinets for a clean, protected wall. Behind a hob, follow appliance clearance guidance for combustible materials. Full-height panels also remove grout lines where grease collects most."
          }
        ]
      },
      {
        slug: "kitchen-storage",
        name: "Kitchen Storage",
        intro: "Good storage puts daily items between knee and shoulder height and banishes rarely used equipment to high or deep zones. Deep drawers beat cupboards for pans and crockery because contents come to you, while pull-out larders, tray dividers and door racks rescue narrow gaps. Audit what you own before buying organisers, group by task such as baking or breakfast, and store heavy items low. Clear containers and labels help, but the real win is a home for everything near where it is used.",
        checklist: ["Audit contents before buying organisers", "Use deep drawers for pans and crockery", "Group items by cooking task, not type alone", "Store heavy items at low level", "Rescue narrow gaps with pull-out storage"],
        safety: "Secure tall units and wall cabinets to suitable fixings, especially in homes with children, and never overload shelves beyond their rating. Keep cleaning chemicals separate from food and out of reach of children and pets.",
        faqs: [
          {
            q: "How do I fix a chaotic corner cabinet?",
            a: "Corner units waste space when items migrate to the back. A carousel, pull-out corner system or simply storing large rarely used items there with a labelled inventory can restore order. Measure the door opening carefully before ordering mechanisms, since many need specific clearances to swing or slide correctly."
          },
          {
            q: "Are open shelves practical in a kitchen?",
            a: "They work well for everyday dishes and glasses used and washed constantly, which keeps dust at bay. They suit less well for occasional items, greasy zones near the hob, or households that dislike visual clutter. A short run of shelves combined with closed cabinets often balances display and practicality."
          }
        ]
      },
      {
        slug: "kitchen-lighting",
        name: "Kitchen Lighting",
        intro: "Kitchens need layers: general ceiling light for moving safely, task light under cabinets so counters are not shadowed by your own body, and softer light for eating or evening use. Position pendants so they illuminate an island without blocking sight lines, put each layer on its own switch or dimmer, and choose bulbs with consistent colour rendering so food looks appetising. Plan wiring before cabinets and tiling, because retrofitting under-cabinet lighting neatly after installation is far harder than first-fix planning.",
        checklist: ["Layer general, task and ambient lighting", "Fit under-cabinet lights over work counters", "Switch or dim each layer separately", "Check pendant heights against sight lines", "Plan wiring before cabinets are installed"],
        safety: "New circuits, bathroom-adjacent work and any wiring in walls should be carried out or certified by a licensed electrician to local codes. Isolate power before changing fittings and never work on live conductors.",
        faqs: [
          {
            q: "Why do my counters always look shadowed?",
            a: "A single central ceiling light puts your body between the light and the worktop, casting exactly the shadow you are trying to avoid. Under-cabinet task lighting in front of the counter edge solves it, as do ceiling spots positioned over the counter run rather than the middle of the room."
          },
          {
            q: "What bulb colour suits a kitchen?",
            a: "Many people prefer a neutral white that renders food colours accurately without feeling clinical, with warmer light over dining areas. Consistency matters more than chasing a perfect number, so match bulbs across a layer and keep spares from the same batch. Dimmers let one room serve cooking and evening moods."
          }
        ]
      },
      {
        slug: "kitchen-appliances",
        name: "Kitchen Appliances",
        intro: "Choose appliances by capacity, fit and serviceability before features. Measure openings including door swings, ventilation gaps and service connections, and check whether a larger fridge or range can physically travel through doors and hallways. Induction hobs need compatible pans and adequate electrical supply, ovens benefit from being at eye level if you bake often, and quiet dishwashers matter in open-plan homes. Keep manuals, register warranties where offered, and plan replacement access so a failed appliance is not trapped behind fixed joinery.",
        checklist: ["Measure openings, swings and delivery routes", "Confirm electrical, gas and water supplies suit", "Match capacity to household cooking patterns", "Check pan compatibility for induction hobs", "Plan access for future repair and replacement"],
        safety: "Gas hobs and ovens must be installed and serviced by licensed gas engineers, and high-load electrical appliances need correctly rated circuits installed to local codes. Never adapt gas fittings or bypass safety devices.",
        faqs: [
          {
            q: "Is induction worth switching to from gas?",
            a: "Induction offers fast, precise control, a cooler kitchen and an easy-clean surface, but needs magnetic pans and a suitable electrical supply. Gas suits some cooking styles and works during power cuts, while demanding ventilation and professional servicing. Cook on both if you can before deciding, ideally with your own pans."
          },
          {
            q: "How much clearance do appliances need?",
            a: "Follow each manufacturer specification exactly, since ventilation gaps protect motors, compressors and surrounding cabinets from heat. Fridges, ovens and dishwashers all have minimum clearances that installers sometimes squeeze. Ignoring them can shorten appliance life, void warranties and create heat damage that only appears months later."
          }
        ]
      },
      {
        slug: "small-kitchen-improvements",
        name: "Small Kitchen Improvements",
        intro: "Small kitchens succeed through discipline: one clear work surface kept free, storage that uses full height, and appliances sized to the room rather than the catalogue. Light, reflective finishes help, but layout matters more, so consider a single-wall run with a movable table, slimline appliances, or removing a door that steals swing space. Hooks, rails and magnetic strips keep tools visible without eating counters. Every item should earn its place, and duplicates are the first thing to release.",
        checklist: ["Protect one clear preparation surface", "Use full-height storage to the ceiling", "Choose slimline appliances where space demands", "Hang tools on rails instead of counters", "Remove duplicates and rarely used gadgets"],
        safety: "Keep escape routes and hob clearances unobstructed even in tight layouts, and never store flammable items above cooking surfaces. Tall storage must be secured so it cannot topple when loaded.",
        faqs: [
          {
            q: "How can a small kitchen feel bigger?",
            a: "Continuous flooring, consistent cabinet colour, good task lighting and clear counters create visual calm that reads as space. Gloss or satin finishes reflect light, while a single bold element, such as a tiled backsplash, gives character without clutter. The biggest change is usually removing things, not adding decorative tricks."
          },
          {
            q: "What layout suits a narrow kitchen?",
            a: "A single-wall or galley layout usually beats an L shape that pinches walkways, provided the passage stays comfortable with oven and dishwasher doors open. In a galley, keep the sink and hob on the same run if possible to avoid carrying hot pans across the walkway. Measure door swings before finalising cabinet positions."
          }
        ]
      },
      {
        slug: "kitchen-plumbing-basics",
        name: "Kitchen Plumbing Basics",
        intro: "Understanding your kitchen plumbing helps you brief professionals and handle minor issues calmly. Know where isolation valves sit for sink, dishwasher and fridge water lines, how the trap under the sink comes apart for clearing blockages, and why waste pipes need a steady fall toward the drain. Dishwashers need correct drain hose height to prevent backflow, and washing machine connections deserve the same hose vigilance as bathrooms. Keep the under-sink cupboard dry and inspectable rather than packed solid.",
        checklist: ["Locate isolation valves for each appliance", "Learn how the sink trap dismantles", "Check waste pipe fall toward the drain", "Confirm dishwasher drain hose height", "Keep under-sink area dry and inspectable"],
        safety: "Turn off water and relieve pressure before loosening fittings, and keep electrics dry at all times. Alterations to waste, supply or gas-connected appliances must meet local plumbing codes and often require licensed plumbers.",
        faqs: [
          {
            q: "Why does my kitchen sink gurgle when the dishwasher runs?",
            a: "Gurgling usually means air is being pulled through the trap because venting is inadequate or a partial blockage is forming downstream. Check the trap and accessible waste run for grease build-up first. Persistent gurgling across fixtures suggests a vent or main drain issue that a plumber should investigate properly."
          },
          {
            q: "Can I move my sink to another wall?",
            a: "Sometimes, but waste pipe fall, distance to the soil stack and floor construction often decide feasibility more than water supply, which is easier to reroute. Long, shallow waste runs block readily. Get a plumber to assess levels before committing cabinetry, because the sink position anchors the whole layout."
          }
        ]
      }
    ]
  },
  {
    slug: "bathroom-improvement",
    name: "Bathroom Improvement",
    tagline: "Dry, warm, well lit rooms that are easy to clean and safe to use",
    intro: "Bathrooms concentrate water, steam, electrics and slippery surfaces in a small footprint, so improvement is as much about waterproofing and ventilation as about finishes. This section covers remodeling, small-room planning, showers and baths, toilets and basins, tiling, ventilation, accessible design and storage. The recurring principles are simple: keep water where it belongs, move moist air out, light faces without glare, and choose surfaces you can clean. Plumbing, electrical and structural work must follow local codes, with licensed professionals handling regulated tasks.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=80",
    alt: "Modern bathroom with bath, basin and tiled walls",
    faqs: [
      {
        q: "What matters most in a bathroom renovation?",
        a: "Waterproofing, ventilation and correct falls to drains matter more than any visible finish, because failures hide behind tiles and damage the structure quietly. After that come layout clearances, safe electrics, heating and lighting. Choose beautiful materials by all means, but budget first for the layers nobody photographs and everybody depends on."
      },
      {
        q: "How can I refresh a bathroom without full renovation?",
        a: "Regrouting, resealing around bath and shower, replacing a tired mirror and lighting, updating taps where connections allow, and adding proper storage can change daily experience considerably. Deep cleaning, decluttering and new textiles help too. Address mould, leaks and ventilation first, or cosmetic work will sit on top of active problems."
      }
    ],
    subcategories: [
      {
        slug: "bathroom-remodeling",
        name: "Bathroom Remodeling",
        intro: "Plan a remodel around water routes first: where waste pipes run, whether a shower tray can achieve proper fall, and how walls and floors will be waterproofed before tiling. Keeping toilet and soil pipe positions usually simplifies everything, while moving them needs professional assessment of gradients and venting. Agree a strip-out inspection point, because rot, leaks or outdated wiring often hide behind old fittings. Sequence first-fix plumbing and electrics, waterproofing, tiling, then sanitaryware, and protect the rest of the home from dust and water throughout.",
        checklist: ["Map waste routes and soil pipe position first", "Specify waterproofing before choosing tiles", "Agree a strip-out inspection for hidden damage", "Sequence services, tiling, then sanitaryware", "Confirm clearances around every fitting"],
        safety: "Bathroom electrics, gas heating and soil pipe alterations are regulated in most jurisdictions and require licensed professionals working to local codes. Never compromise waterproofing or ventilation to save time during a remodel.",
        faqs: [
          {
            q: "How long will I be without a bathroom?",
            a: "It depends on scope, drying times for screeds and waterproofing, and whether hidden damage appears at strip-out, so ask your contractor for a staged schedule rather than a single promise. If it is your only bathroom, agree daily reconnection of toilet and washing facilities where feasible before work begins."
          },
          {
            q: "Should I tile walls fully or only splash zones?",
            a: "Full-height tiling gives a cohesive, easy-clean finish and protects walls in steamy rooms, but costs more and makes future access harder. Tiling splash zones with quality moisture-resistant paint elsewhere is practical and lighter in feel. Either way, shower enclosures need complete waterproofing behind the tile, not just tile itself."
          }
        ]
      },
      {
        slug: "small-bathroom-ideas",
        name: "Small Bathroom Ideas",
        intro: "Small bathrooms work when every fitting is sized honestly and sight lines stay open. Wall-hung basins and toilets reveal floor area, large mirrors borrow light, and a walk-in shower with a single glass screen feels calmer than a bulky cubicle. Pocket or outward-opening doors reclaim swing space, while recessed niches store bottles without protruding shelves. Keep the palette coherent, use one flooring material throughout, and resist squeezing in a bath if a generous shower serves your household better.",
        checklist: ["Choose wall-hung fittings to reveal floor", "Use a large mirror to borrow light", "Consider a single glass shower screen", "Recess storage niches into walls", "Check door swing against fittings"],
        safety: "Compact layouts must still respect electrical zones, safe clearances and slip-resistant flooring. Glass screens and mirrors need correct toughened specification and secure fixing by competent installers.",
        faqs: [
          {
            q: "Can a small bathroom still have a bath?",
            a: "Yes, if a shorter or narrower bath fits with safe access and the household genuinely uses it. Measure tap positions, door swing and standing room for showering over the bath if that is the plan. A cramped bath nobody enjoys is worse than a comfortable shower used daily."
          },
          {
            q: "What colours suit a tiny bathroom?",
            a: "Light, warm neutrals with consistent tones across walls, floor and fittings make boundaries less obvious, while one deeper accent, such as a vanity or tile band, adds depth. Texture matters as much as colour, since flat white everywhere can feel stark under bathroom lighting. Test samples in the room light."
          }
        ]
      },
      {
        slug: "showers-and-baths",
        name: "Showers and Baths",
        intro: "Choose between shower and bath by household routine, space and water pressure, then detail the installation properly. Showers need correct tray fall, sealed screen junctions, a thermostatic valve for stable temperature and waterproofing that extends beyond the obvious splash zone. Baths need solid support, accessible waste connections and sealed rims that flex without cracking. Check hot water capacity for large baths and rainfall heads, and confirm your system pressure suits the fittings before ordering anything.",
        checklist: ["Confirm water pressure suits chosen fittings", "Specify thermostatic temperature control", "Ensure tray or bath falls drain correctly", "Waterproof beyond the visible splash zone", "Seal rims and screen junctions carefully"],
        safety: "Thermostatic protection helps prevent scalding, especially for children and older users. Electric showers and pumped systems involve regulated electrical and plumbing work for licensed professionals under local codes.",
        faqs: [
          {
            q: "Why is my shower pressure disappointing?",
            a: "Causes include low mains pressure, a gravity-fed system with little head height, scaled shower heads, kinked hoses or a valve specified for higher pressure than you have. Measure pressure properly before buying pumps or new fittings, because the correct remedy depends entirely on which system supplies your home."
          },
          {
            q: "How do I stop water escaping a shower screen?",
            a: "Check seals along the tray and wall profiles, confirm the tray falls toward the drain rather than the screen, and replace perished bottom seals. Water often escapes at corners where silicone has split. Dry the area, test with a controlled spray, and reseal only once surfaces are clean and dry."
          }
        ]
      },
      {
        slug: "toilets-and-basins",
        name: "Toilets and Basins",
        intro: "Toilets and basins reward attention to the unglamorous details: solid fixing, correct waste fall, accessible isolation valves and cistern parts you can actually replace later. Wall-hung frames need proper support within the wall, close-coupled toilets need floor and wall surfaces that let them sit level, and basins need tap holes, waste types and bottle traps matched before ordering. A slow-filling cistern, running overflow or rocking pan should be fixed promptly, since small faults waste water and damage floors quietly.",
        checklist: ["Confirm waste position and fall before ordering", "Fit accessible isolation valves", "Choose cisterns with replaceable parts", "Match basin, taps and waste type together", "Fix rocking pans and running overflows promptly"],
        safety: "Sewage connections and soil pipe alterations must meet local plumbing codes and are best handled by licensed plumbers. Wear gloves when working on toilet wastes and disinfect the area thoroughly afterwards.",
        faqs: [
          {
            q: "Why does my toilet keep running after flushing?",
            a: "Usually the flush valve seal is worn or fouled, the fill valve is set too high, or debris prevents the mechanism closing fully. Turn off the isolation valve, inspect and clean or replace the faulty part with a compatible one. Continuous running wastes significant water and can mask itself as a faint hiss."
          },
          {
            q: "Are wall-hung toilets strong enough?",
            a: "Yes, when the concealed frame is correctly fixed to a suitable wall or floor structure and rated for the load. Problems arise from weak studwork, missing fixings or tiled boxing built without support. Have the frame installed to manufacturer instructions and keep access to the cistern for future maintenance."
          }
        ]
      },
      {
        slug: "bathroom-tiling",
        name: "Bathroom Tiling",
        intro: "Bathroom tiling succeeds or fails beneath the surface. Walls and floors must be flat, sound and waterproofed in wet zones, with tile adhesive and grout matched to the substrate and tile type. Plan layout from the most visible corner so cuts fall symmetrically, keep grout joints consistent, and use flexible silicone at corners, around trays and where tile meets sanitaryware. Large tiles need flatter substrates and fuller adhesive coverage, especially on floors, or they will crack or sound hollow underfoot.",
        checklist: ["Prepare flat, sound, waterproofed substrates", "Match adhesive and grout to tile and substrate", "Plan layout from the most visible corner", "Achieve full adhesive coverage on floors", "Use silicone at corners and movement joints"],
        safety: "Cutting tiles produces sharp fragments and dust, so wear eye and respiratory protection and cut outdoors or with extraction where possible. Check for hidden pipes and cables before drilling tiled walls for accessories.",
        faqs: [
          {
            q: "Do I need waterproofing if tiles are waterproof?",
            a: "Tiles shed most water, but grout and junctions are not a complete waterproof barrier, so wet zones need a tanking membrane or board system behind them. Water that reaches plasterboard or timber causes swelling, mould and eventual tile failure. Waterproofing is cheap insurance compared with stripping a failed shower."
          },
          {
            q: "Why are my floor tiles cracking?",
            a: "Common causes are movement in a timber floor, voids in adhesive beneath the tile, or an unsuitable tile for the load. Hairline cracks following grout lines suggest substrate movement, while a single cracked tile may hide a void. Lifting one tile for inspection usually reveals which problem you have."
          }
        ]
      },
      {
        slug: "bathroom-ventilation",
        name: "Bathroom Ventilation",
        intro: "Steam that lingers feeds mould, peels paint and swells joinery, so ventilation is a building-protection system, not a comfort extra. An extractor fan ducted to outside, sized for the room and run during and after showers, outperforms an open window in most weather. Humidity-sensing or timer controls remove reliance on memory, and a gap under the door lets replacement air enter. Clean fan grilles and check ducts for sagging or blockages, because a fan moving no air is merely making noise.",
        checklist: ["Duct extractors to outside, never into lofts", "Size the fan for the room volume", "Use timer or humidity controls", "Allow replacement air under the door", "Clean grilles and check ducts regularly"],
        safety: "Fans in bathroom zones must meet electrical safety ratings and be installed by licensed electricians to local codes. Never duct moist air into roof spaces, where it condenses and damages timbers unseen.",
        faqs: [
          {
            q: "How long should the fan run after a shower?",
            a: "Long enough for mirrors to clear and surfaces to feel dry, which timer or humidity controls judge better than memory. If condensation still streams down walls half an hour later, the fan may be undersized, ducted poorly or starved of replacement air. Investigate airflow rather than simply extending run time indefinitely."
          },
          {
            q: "Is opening the window enough ventilation?",
            a: "In mild weather with a good cross-draught it can help, but in cold months people close windows quickly and steam remains. A properly ducted extractor works regardless of weather and security. Combining both is ideal, with the fan as the dependable baseline and the window as a bonus."
          }
        ]
      },
      {
        slug: "accessible-bathrooms",
        name: "Accessible Bathrooms",
        intro: "Accessible design serves everyone: step-free showers with proper drainage, grab rails fixed into solid backing, lever taps, non-slip flooring and clear turning space make bathing safer at every age. Plan rail positions around the individual rather than a diagram, provide seating that is stable and drained, and keep controls reachable from outside the spray. Good lighting without glare, contrasting edges on steps or seats, and thermostatic temperature limits complete a room that supports independence without looking institutional.",
        checklist: ["Provide step-free shower access with drainage", "Fix grab rails into solid wall backing", "Fit lever taps and reachable controls", "Choose slip-resistant flooring throughout", "Limit water temperature thermostatically"],
        safety: "Grab rails are only as strong as their fixings, so anchor them into structure, not tile or plasterboard alone. Electrical, plumbing and structural adaptations should follow local accessibility and building codes with licensed professionals.",
        faqs: [
          {
            q: "Where should grab rails be positioned?",
            a: "Positions depend on the user height, strength, transfer method and room layout, so assess with the person who will use them, ideally with occupational therapy input. Common locations include beside the toilet, inside the shower and at bath entry. Mark positions, test reach while seated, then fix into solid backing."
          },
          {
            q: "Can an accessible bathroom still look stylish?",
            a: "Absolutely. Contemporary rails, wall-hung fittings, large-format slip-resistant tiles and a frameless shower screen read as premium design rather than adaptation. Planning accessibility from the start, instead of bolting it on later, is what produces rooms that are both beautiful and genuinely easy to use every day."
          }
        ]
      },
      {
        slug: "bathroom-storage",
        name: "Bathroom Storage",
        intro: "Bathroom storage must survive humidity while keeping daily items reachable and cleaning products safely separated. Mirrored cabinets hide toiletries at face height, vanity drawers organise better than deep cupboards, and recessed niches keep shower bottles off the tray. Ventilate closed storage where possible, avoid storing medicines in steamy rooms, and give towels air to dry between uses. Audit contents honestly, because bathrooms accumulate half-used products that crowd out the few things used every day.",
        checklist: ["Use mirrored cabinets at face height", "Prefer vanity drawers over deep cupboards", "Recess shower niches for bottles", "Separate cleaning products from toiletries", "Give towels space and air to dry"],
        safety: "Secure wall cabinets and tall units to suitable fixings, keep medicines and chemicals locked away from children, and respect electrical zones when fitting illuminated mirrors, using licensed electricians where codes require.",
        faqs: [
          {
            q: "Where should medicines be stored?",
            a: "Most medicines prefer cool, dry conditions, which a steamy bathroom rarely provides, so a bedroom drawer or kitchen cupboard away from heat is usually better. Follow label storage instructions, keep original packaging for expiry dates, and always store medicines locked or out of reach where children visit or live."
          },
          {
            q: "How do I stop vanity drawers becoming cluttered?",
            a: "Divide drawers by routine, morning, evening, hair, first aid, and give each category a tray or box that limits how much can accumulate. Keep only current products in the bathroom and store spares elsewhere. A five-minute sort each season prevents the slow return of half-used bottles."
          }
        ]
      }
    ]
  }
];
