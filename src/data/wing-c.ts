import type { WingCategory } from "./types";

export const wingC: WingCategory[] = [
  {
    slug: "flooring",
    name: "Flooring",
    tagline: "Choose a floor for how the room is actually used",
    intro: "A good floor has to suit the room, the subfloor beneath it, and the way people move through the space every day. Hardwood brings warmth and can be refinished, laminate and vinyl offer practical surfaces for busy households, tile handles water well, and carpet softens bedrooms and stairs. Before choosing a finish, check moisture, level, door clearances, heating, and how the new surface will meet adjoining rooms. These guides explain each material, its preparation, and the questions to settle before boards, tiles, or carpet are ordered.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
    alt: "Bright interior with wooden flooring and modern furniture",
    faqs: [
      { q: "How do I choose flooring for a busy family home?", a: "Start with the rooms that take the most wear, then match the surface to water, pets, grit, and cleaning habits. Vinyl and laminate suit many halls and kitchens, tile works where water is frequent, and hardwood rewards rooms where refinishing matters. Always check subfloor condition and manufacturer guidance before committing to a product." },
      { q: "Can new flooring go over an existing floor?", a: "Sometimes, if the existing surface is sound, dry, flat, and firmly fixed, and the added height will not foul doors or thresholds. Loose tiles, damp boards, springy areas, and uneven patches should be repaired first. Follow the new product instructions, because some warranties require removal of old coverings or a specific underlay." },
    ],
    subcategories: [
      {
        slug: "hardwood-flooring", name: "Hardwood Flooring",
        intro: "Solid and engineered hardwood differ mainly in construction. Solid boards are one piece of timber and can usually be sanded more times, while engineered boards have a real wood surface over layered backing that copes better with seasonal movement. Choose species, plank width, grade, and finish for the light and traffic in the room. Acclimatise boards as directed, plan the board direction, and leave the expansion gap the manufacturer specifies around every fixed edge.",
        checklist: ["Confirm solid or engineered construction suits the room", "Check subfloor moisture, level, and fixing method", "Order enough boards for cuts, waste, and future repairs", "Plan board direction, thresholds, and expansion gaps", "Agree finish, maintenance products, and curing time"],
        safety: "Cutting and sanding timber creates dust, so use extraction, eye protection, and a suitable respirator. Check for hidden pipes and cables before fixing boards, and keep finish products away from ignition sources.",
        faqs: [
          { q: "Is engineered hardwood real wood?", a: "Yes, the walking surface is real timber, bonded to a layered core that improves stability. The thickness of that top layer affects how many times it can be refinished. Ask for the wear layer specification rather than judging by total board thickness alone, and check which finishes the manufacturer allows." },
          { q: "Why do hardwood boards need an expansion gap?", a: "Timber expands and contracts as indoor humidity changes through the year. A perimeter gap, later covered by skirting or trim, gives boards room to move without buckling or forcing joints apart. The required gap depends on room size and product, so follow the installation instructions rather than guessing." },
        ],
      },
      {
        slug: "laminate-flooring", name: "Laminate Flooring",
        intro: "Laminate is a layered board with a printed decorative surface and a hard wearing top coat, usually installed as a floating click together floor. It suits living rooms, bedrooms, and some kitchens, but standing water at joints remains its weak point unless the product is specifically rated for wet areas. Judge samples by texture, bevel, plank size, and sound underfoot. A suitable underlay, flat subfloor, and careful staggering of joints matter as much as the pattern.",
        checklist: ["Check water rating and room suitability on the label", "Measure flatness and repair dips before laying underlay", "Choose underlay approved for the laminate and subfloor", "Stagger end joints and plan the first row carefully", "Keep spare boards from the same batch for repairs"],
        safety: "Wear eye protection when cutting boards and control dust with extraction or outdoor cutting where practical. Keep offcuts and packaging clear of walkways, and use knee pads during long periods of fitting.",
        faqs: [
          { q: "Can laminate be used in a bathroom?", a: "Only choose laminate for a bathroom if the manufacturer explicitly rates that exact product for the use and installation method. Sealed joints, correct underlay, and prompt drying of spills are essential. In many bathrooms, tile or waterproof vinyl gives a more forgiving surface around baths, showers, and basins." },
          { q: "Why does laminate sound hollow in places?", a: "A hollow sound often points to dips in the subfloor, unsuitable underlay, or boards bridging over uneven areas. Minor sound is normal for a floating floor, but springy movement suggests poor support. Lifting a section to inspect flatness is better than adding extra underlay layers that may damage joints." },
        ],
      },
      {
        slug: "vinyl-and-lvt-flooring", name: "Vinyl and LVT Flooring",
        intro: "Vinyl ranges from sheet flooring to luxury vinyl tiles and planks, known as LVT, in click or glue down formats. It is valued in kitchens, bathrooms, halls, and utility rooms because many products resist water and feel warmer than tile. The subfloor must still be smooth, since bumps and board joints can show through. Compare wear layer, texture, bevel, slip guidance, and whether the product suits underfloor heating before choosing a stone or wood effect.",
        checklist: ["Decide between sheet, click LVT, and glue down LVT", "Prepare a smooth, dry, and stable subfloor", "Check heating limits and adhesive compatibility", "Plan pattern direction and transitions to other rooms", "Confirm cleaning products that will not damage the surface"],
        safety: "Adhesives and levelling compounds need ventilation and the protective equipment stated on their labels. Use a sharp blade with a straight edge away from your body, and check for hidden services before trimming or fixing trims.",
        faqs: [
          { q: "What is the difference between vinyl sheet and LVT?", a: "Sheet vinyl comes in a roll and can cover many rooms with few seams, which helps where water is a concern. LVT comes as planks or tiles that click together or are glued down, making individual replacement easier. Both need a well prepared subfloor and product specific installation guidance." },
          { q: "Can LVT go over existing tiles?", a: "It may be possible if tiles are firmly bonded, level, and grout lines are filled so they do not show through. Loose, cracked, or damp areas must be repaired first. Check added floor height at doors and appliances, and confirm the LVT manufacturer allows installation over that surface." },
        ],
      },
      {
        slug: "tile-flooring", name: "Tile Flooring",
        intro: "Ceramic and porcelain floor tiles give a hard, water resistant surface for bathrooms, kitchens, halls, and conservatories. Porcelain is generally denser and often chosen for heavier wear or outdoor rated ranges, while natural stone needs sealing and more considered care. Success depends on a rigid, flat substrate, correct adhesive, movement joints where required, and a layout that avoids awkward slivers at edges. Large format tiles demand especially careful levelling and full adhesive coverage.",
        checklist: ["Confirm tile rating for floor use and wet areas", "Check substrate rigidity, flatness, and waterproofing needs", "Dry lay the pattern to balance cuts at every edge", "Select adhesive and grout for tile type and heating", "Plan movement joints, trims, and threshold heights"],
        safety: "Tile cutting produces sharp edges and silica containing dust, so use wet cutting or extraction and suitable respiratory protection. Tiles are heavy, so lift in small loads and protect knees when working on hard substrates.",
        faqs: [
          { q: "Why do floor tiles crack after installation?", a: "Cracking often follows movement in the substrate, voids under the tile, incorrect adhesive, or impact on an unsupported corner. A tile that sounds hollow may not be fully bedded. Replacing one tile without correcting the cause can lead to repeat failure, so inspect the base before relaying the area." },
          { q: "Do tiled floors need sealing?", a: "Glazed ceramic and most porcelain tiles usually do not need sealing on the face, although grout may benefit from a suitable sealer. Natural stone such as limestone, slate, and marble generally needs sealing before and after grouting. Always test products on an offcut and follow the tile supplier guidance." },
        ],
      },
      {
        slug: "carpet", name: "Carpet",
        intro: "Carpet adds warmth, softness, and sound absorption, making it a natural choice for bedrooms, landings, and stairs. Wool, nylon, polypropylene, and blends behave differently in resilience, stain resistance, and feel, while pile style affects how footprints and vacuum marks show. Underlay is part of the system, not an optional extra, and the correct type depends on traffic and whether the carpet is stretch fitted or glued. Measure carefully around stairs, alcoves, and door swings.",
        checklist: ["Choose fibre and pile for traffic, pets, and cleaning", "Select underlay suited to the room and fitting method", "Measure stairs, landings, and pattern repeats accurately", "Plan seams away from doorways and heavy traffic lines", "Check door clearance and gripper or adhesive requirements"],
        safety: "Carpet knives and gripper pins are sharp, so cut away from the body and keep tools controlled. Heavy rolls should be moved by enough people with a clear route, and old carpet dust should be vacuumed before disposal.",
        faqs: [
          { q: "Which carpet pile hides footprints best?", a: "A dense cut pile with some texture or a loop pile generally shows footprints less than a smooth, plain saxony finish. Colour variation also helps in busy rooms. Take samples home and view them in daylight and evening light, because pile direction changes how the same carpet appears." },
          { q: "Can carpet be fitted without underlay?", a: "Some carpets are designed for direct glue down fitting, particularly in commercial settings, but most domestic stretch fitted carpet needs underlay for comfort, insulation, and wear. Skipping it can shorten carpet life and affect guarantees. Ask the fitter which system the chosen carpet is made for before ordering." },
        ],
      },
      {
        slug: "underfloor-heating", name: "Underfloor Heating",
        intro: "Underfloor heating can be a water based system connected to a boiler or heat pump, or an electric mat or cable system, usually as a supplement or main heat source depending on design. Floor finish, insulation below, room heat loss, and controls all affect performance. Tile and stone transfer heat readily, while wood, laminate, vinyl, and carpet each have temperature and resistance limits. Design the system before flooring is chosen, not after boards or tiles have been ordered.",
        checklist: ["Calculate room heat loss and required output first", "Confirm floor finish temperature and resistance limits", "Insulate below the system where the design requires it", "Plan thermostat, sensor, manifold, and zone positions", "Pressure test or electrically test before covering the system"],
        safety: "Electric systems and new heating circuits should be installed and tested by a qualified electrician, and water systems need competent heating design and commissioning. Follow local codes and permits where they apply, and never cover a system before required tests are recorded.",
        faqs: [
          { q: "Can underfloor heating work under carpet?", a: "Yes, provided the combined thermal resistance of carpet and underlay stays within the heating designer and manufacturer limits. Thick underlay can insulate the room from the heat and slow response times. Choose low resistance underlay made for the purpose and confirm the maximum floor temperature for every layer." },
          { q: "Why does underfloor heating feel slow to respond?", a: "Systems set in screed warm a large mass, so they suit steady background heating with scheduled controls rather than short bursts. Poor insulation below, air in water circuits, incorrect flow temperature, or a high resistance floor finish can also reduce output. Commissioning and balancing should be checked before changing components." },
        ],
      },
      {
        slug: "floor-sanding-and-refinishing", name: "Floor Sanding and Refinishing",
        intro: "Sanding can restore tired solid wood and some engineered floors, removing surface damage and old finish before a new oil, lacquer, or hard wax oil is applied. First identify board type, remaining wear layer, previous repairs, and any loose or stained sections. Work through progressively finer abrasives, keep the sander moving, and detail edges and corners separately. Dust control, test patches for colour, and full curing time decide whether the result looks even and lasts well.",
        checklist: ["Identify board construction and remaining wear layer", "Repair loose boards and punch down protruding fixings", "Seal the room and plan dust extraction", "Test finish and colour on a discreet area", "Allow full curing time before rugs and heavy furniture"],
        safety: "Sanding dust and finish fumes require extraction, ventilation, and suitable respiratory protection. Keep oily rags and finish waste handled exactly as the product label directs, because some can heat up if bunched together.",
        faqs: [
          { q: "Can engineered flooring be sanded?", a: "It depends on the thickness and condition of the real wood wear layer. Some engineered boards allow one or more light refinishes, while thin veneers should not be sanded at all. Check the original specification if available, inspect at a threshold or vent, and test cautiously in a hidden area." },
          { q: "Should I choose oil or lacquer for a wood floor?", a: "Oil tends to give a natural, low sheen look and allows local spot repairs, but needs periodic maintenance. Lacquer forms a surface film that can resist spills well, although deep scratches may need broader refinishing. Consider pets, sunlight, cleaning habits, and how visible repairs would be in the room." },
        ],
      },
      {
        slug: "subfloor-and-underlay", name: "Subfloor and Underlay",
        intro: "Every finish floor depends on what sits beneath it. Timber boards, plywood, chipboard, concrete, and screed each need checks for moisture, flatness, strength, and movement before underlay or flooring is laid. Underlay can add comfort, sound reduction, moisture protection, or thermal resistance, but the wrong type can damage click joints or trap damp. Levelling compounds, primers, and damp proof membranes must be compatible with both the subfloor and the finished surface chosen above them.",
        checklist: ["Identify subfloor material and test for moisture", "Measure flatness across the whole room, not one corner", "Repair squeaks, loose boards, and weak areas first", "Match underlay to flooring, heating, and sound needs", "Confirm primer, membrane, and adhesive compatibility"],
        safety: "Old floor coverings and adhesives may contain hazardous materials, so stop and seek specialist advice if you suspect asbestos containing products. Wear protection when mixing levelling compounds and keep wet materials away from electrical fittings.",
        faqs: [
          { q: "How flat does a subfloor need to be?", a: "The tolerance depends on the flooring product, plank or tile size, and fitting method, so use the manufacturer figure rather than a general rule. Long straight edges reveal dips that a short level misses. Correcting flatness before installation is far easier than fixing bouncing joints or cracked tiles later." },
          { q: "Does underlay stop damp coming through a floor?", a: "Only underlay with an integrated damp proof membrane, installed and sealed as directed, is designed for that role, and it still has limits. Active leaks, rising damp, or very wet concrete need the source addressed first. Moisture testing tells you whether a membrane is suitable or specialist treatment is needed." },
        ],
      },
    ],
  },
  {
    slug: "painting-and-wall-treatments",
    name: "Painting and Wall Treatments",
    tagline: "Preparation first, colour and finish second",
    intro: "Paint, wallpaper, panelling, and plaster all succeed or fail on preparation. Sound, clean, dry surfaces, filled cracks, correct primer, and patience between coats matter more than an extra coat over a poor base. Inside, the choice is about light, washability, and how a room is used. Outside, coatings must also handle rain, sun, and movement in timber or masonry. These guides cover finishes, application methods, and the repairs worth doing before any decorative layer goes on the wall in any room.",
    image: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=1600&q=80",
    alt: "Light interior wall with simple furniture and decor",
    faqs: [
      { q: "What preparation does a wall need before painting?", a: "Remove loose material, wash off grease and dust, fill cracks and holes, sand smooth, and prime bare or repaired areas. Glossy surfaces need cleaning and keying so new paint can grip. Stains from water, smoke, or rust may need a stain blocking primer, otherwise they can show through fresh coats." },
      { q: "How do I choose a paint finish for each room?", a: "Matt finishes hide minor unevenness and suit ceilings and low traffic walls, while eggshell and satin wipe clean more easily in halls, kitchens, and family rooms. Higher sheen highlights bumps and brush marks. Test colour and finish together on the wall, because sheen changes how the same colour reads." },
    ],
    subcategories: [
      {
        slug: "interior-painting", name: "Interior Painting",
        intro: "Interior painting rewards a steady order of work: protect floors, remove or mask fittings, repair the surface, prime where needed, then paint ceilings, walls, and woodwork in a planned sequence. Cutting in cleanly, keeping a wet edge, and loading the roller evenly prevent lap marks and patchiness. Colour should be tested on more than one wall, since daylight, warm evening light, and surrounding finishes change it. Allow proper drying between coats rather than judging by touch alone.",
        checklist: ["Test colour on two walls in different light", "Fill, sand, clean, and prime repairs before topcoats", "Protect floors, furniture, sockets, and light fittings", "Paint ceiling first, then walls, then woodwork", "Keep a wet edge and respect recoat times"],
        safety: "Ventilate the room and follow label guidance for paint, filler, and cleaning products. Switch off power before removing socket or switch plates, and use a stable step platform rather than standing on furniture.",
        faqs: [
          { q: "Why does new paint look patchy after two coats?", a: "Patchiness can come from uneven absorption over filler, thin coats, poor roller loading, or painting over a strong colour change without a suitable undercoat. Spot priming repairs and keeping a wet edge helps. Let the paint dry fully before judging, because some finishes even out as they cure." },
          { q: "Should walls or woodwork be painted first?", a: "Many decorators paint ceilings and walls first, then woodwork, so wall paint splashes can be covered neatly at the edges. Others finish woodwork first and mask it carefully. Either order works if surfaces are fully dry, masking is clean, and you cut in with a steady brush." },
        ],
      },
      {
        slug: "exterior-painting", name: "Exterior Painting",
        intro: "Exterior paint protects masonry, render, timber, and metal from weather as well as improving appearance. Each substrate needs its own preparation and coating system, from stabilising chalky masonry to removing flaking paint and treating bare timber before priming. Work in suitable dry weather, watch overnight dew, and avoid painting surfaces that are too hot in direct sun. Gutters, paths, plants, and windows need protection, and failing joints or damp sources should be repaired before coating.",
        checklist: ["Identify substrate and choose a compatible coating system", "Repair cracks, joints, and damp sources before painting", "Remove loose paint and clean algae or chalky residue", "Prime bare timber, metal, and repaired masonry correctly", "Plan around rain, dew, frost, and hot direct sun"],
        safety: "Work at height needs proper access equipment, and ladders should be stable, secured, and used within their limits. Older coatings may contain lead, so seek specialist advice before dry sanding or burning off old paint.",
        faqs: [
          { q: "Why does exterior paint peel soon after application?", a: "Common causes include painting over damp or dusty surfaces, trapping moisture behind an unsuitable coating, and applying paint in cold, wet, or very hot conditions. Failed areas should be taken back to a sound edge, the moisture source checked, and the correct primer used before recoating the patch." },
          { q: "Can masonry paint go straight onto bare render?", a: "New render usually needs time to cure and may need a diluted first coat or specific primer, depending on the paint system. Follow the manufacturer instructions for that product and substrate. Painting too early can affect adhesion and colour, especially on alkaline fresh cement based surfaces." },
        ],
      },
      {
        slug: "wallpaper", name: "Wallpaper",
        intro: "Wallpaper adds pattern, texture, and colour that paint alone cannot, from subtle grasscloth effects to bold murals. Paper types differ in how they are hung: paste the wall products suit many modern rooms, while traditional papers need pasting and soaking time. Measure pattern repeat, plan where seams and motifs will fall, and prepare walls so bumps and colour differences do not show through. Lining paper can improve poor surfaces, and a plumb starting line keeps the whole wall true.",
        checklist: ["Measure wall area and pattern repeat before ordering", "Check whether paper is paste the wall or paste the paper", "Prepare and size walls as the manufacturer directs", "Plan seam positions and motif alignment around features", "Order extra from the same batch for matching"],
        safety: "Use a sharp trimming blade with a straight edge and cut away from your body. Keep paste off electrical fittings, switch off power if removing plates, and use stable access for high walls and stairwells.",
        faqs: [
          { q: "Do I need lining paper before wallpapering?", a: "Lining paper helps where walls are uneven, patched, or a strong colour that might show through a light wallpaper. On smooth, sound, newly prepared plaster it may not be needed. Follow the wallpaper maker guidance, because some products specify a particular lining or primer for best results." },
          { q: "Why are wallpaper seams opening after hanging?", a: "Seams can open if paste coverage was thin at edges, the paper was stretched during hanging, or the room dried too quickly with heat and draughts. Avoid sliding sheets excessively once placed. Small lifted edges can sometimes be re-pasted carefully, but widespread opening suggests a preparation problem." },
        ],
      },
      {
        slug: "wall-panelling", name: "Wall Panelling",
        intro: "Wall panelling ranges from traditional framed panels and tongue and groove boards to simple batten grids and slatted acoustic panels. It can add structure to a hallway, protect lower walls, or create a calm backdrop behind a bed or sofa. Plan proportions around doors, sockets, radiators, and ceiling height before cutting anything. Timber and MDF need acclimatising, priming, and neat caulked joints, while slatted panels need secure fixing and thought about how cables and cleaning will work behind them.",
        checklist: ["Sketch panel proportions around doors and fittings", "Check wall flatness and locate hidden pipes and cables", "Choose timber, MDF, or slatted panels for the setting", "Prime cut edges and plan the paint finish", "Allow access to sockets, valves, and junction points"],
        safety: "Check for hidden cables and pipes before drilling or nailing, and wear eye and hearing protection when cutting boards. MDF dust needs extraction and a suitable respirator, and long panels should be supported while fixing.",
        faqs: [
          { q: "Can wall panelling go over uneven walls?", a: "Minor unevenness can be handled with battens, packing, and flexible adhesive, but badly bowed walls will show gaps and twisted lines. Check with a long straight edge first. Framed panelling built from battens often follows a wall more forgivingly than large rigid sheets fixed flat against it." },
          { q: "Should panelling be painted before or after fitting?", a: "Priming boards before fitting protects cut edges and makes painting easier, especially in grooves and corners. Final topcoats usually look best applied after fitting, once joints are filled and caulked. Keep paint out of expansion gaps on tongue and groove boards so movement does not crack the finish." },
        ],
      },
      {
        slug: "plaster-and-skimming", name: "Plaster and Skimming",
        intro: "Skimming applies a thin finish coat of plaster over plasterboard or sound existing plaster to create a smooth surface for paint or wallpaper. It will not fix damp, loose backing, or structural cracking, and those causes need attention first. Boards must be secure, joints taped, and backgrounds prepared with the correct bonding or primer for suction control. Timing, trowel technique, and knowing when to polish or leave the surface alone separate a flat finish from a rippled one.",
        checklist: ["Confirm the background is dry, sound, and stable", "Fix loose boards and tape plasterboard joints", "Control suction with the correct primer or bonding coat", "Protect floors, fittings, and adjoining rooms from dust", "Allow full drying before mist coat or wallpaper"],
        safety: "Plaster and jointing compounds are alkaline and dusty, so wear gloves, eye protection, and a respirator when mixing and sanding. Ceiling work needs stable access and help with heavy boards, and structural cracks should be assessed by a qualified professional.",
        faqs: [
          { q: "How long should new plaster dry before painting?", a: "Drying depends on thickness, background, temperature, and ventilation, so judge by even colour and manufacturer guidance rather than a fixed day count. A mist coat of suitable diluted emulsion is commonly used on bare plaster. Painting too early can trap moisture and cause blistering or poor adhesion." },
          { q: "Can damaged plaster be skimmed over?", a: "Only if the existing plaster is firmly bonded and dry. Hollow, crumbling, or damp areas should be cut out and repaired first, otherwise the new skim will fail with the weak layer beneath. Tap the wall to find hollow patches and investigate staining before covering anything." },
        ],
      },
      {
        slug: "paint-finishes-and-colours", name: "Paint Finishes and Colours",
        intro: "Colour and finish work together. The same shade looks softer in matt, richer in eggshell, and sharper in satin or gloss because sheen changes how light reflects. Undertones, room orientation, flooring, and artificial light all shift perception, so large test patches beat small swatches. Consider how colours flow between connected rooms, where white ceilings and woodwork will sit, and whether a feature wall helps or fragments the space. Durable, washable finishes suit halls, kitchens, and childrens rooms.",
        checklist: ["Test large patches on walls facing different directions", "View samples in morning, afternoon, and evening light", "Choose sheen for traffic, cleaning, and surface quality", "Coordinate wall colour with flooring and fixed finishes", "Note brand, colour code, and finish for touch ups"],
        safety: "Keep paint tins labelled and stored away from children and heat, and dispose of leftovers through local guidance rather than drains. Ventilate while testing strong smelling products and follow label precautions for skin and eyes.",
        faqs: [
          { q: "Why does paint colour look different at home than in store?", a: "Store lighting, small swatches, and surrounding colours distort judgement. At home, daylight direction, warm bulbs, flooring, and furniture all influence the shade. Paint a large patch or a movable board and live with it for a day before buying full tins for the room." },
          { q: "Which finish is best for hiding wall imperfections?", a: "Matt and flat finishes scatter light and hide minor bumps better than satin or gloss, which highlight every ridge and repair. Deep matt colours can mark more easily in busy areas, so balance appearance against washability. Good filling and sanding still matter whatever finish you choose." },
        ],
      },
      {
        slug: "spray-painting", name: "Spray Painting",
        intro: "Spray painting can give smooth, even coverage on doors, cabinets, radiators, fences, and large walls, but it demands thorough masking and control of overspray. Airless, HVLP, and aerosol systems suit different jobs and paint types, and viscosity, tip size, distance, and speed all affect the finish. Practice on scrap material, keep the gun moving in overlapping passes, and strain paint where the equipment maker advises. Indoors, ventilation and protection of everything nearby are essential.",
        checklist: ["Match sprayer type and tip to paint and surface", "Mask floors, fittings, glass, and adjoining areas fully", "Strain and thin paint only as the maker allows", "Practise distance and speed on scrap material first", "Plan cleaning of gun, filters, and lines immediately after"],
        safety: "Use the respirator, eye protection, and ventilation the paint and sprayer instructions require, and keep spray away from flames, heaters, and electrical sparks. Never point a spray gun at skin, and depressurise equipment before clearing blockages.",
        faqs: [
          { q: "Why does sprayed paint look orange peeled or rough?", a: "Orange peel texture often comes from paint that is too thick, pressure or atomisation that is too low, spraying from too far away, or coats drying before they can level. Adjust one variable at a time on a test piece and follow the paint thinning guidance for your equipment." },
          { q: "Is spray painting suitable for kitchen cabinets?", a: "It can produce a smooth factory like finish on cabinet doors, especially when doors are removed and sprayed flat in a controlled space. Preparation, degreasing, correct primer, and a durable cabinet paint matter more than the sprayer itself. Masking and dust control decide whether the result looks professional." },
        ],
      },
      {
        slug: "wall-repair-before-painting", name: "Wall Repair Before Painting",
        intro: "Cracks, nail holes, dents, peeling paint, and water stains should be dealt with before decorative coats begin. Hairline cracks can be opened slightly, filled, and sanded, while recurring or widening cracks may signal movement that needs investigation. Loose paint must come back to a sound edge, glossy areas need keying, and stains need the source fixed plus a blocking primer. Feathering filler edges and spot priming repairs prevents them flashing through the finished colour.",
        checklist: ["Find and fix the source of stains or damp first", "Remove loose paint back to a firm edge", "Fill holes and cracks in thin layers, then sand flush", "Spot prime repairs to equalise absorption", "Check repairs under raking light before topcoats"],
        safety: "Wear a respirator and eye protection when sanding fillers and old paint, and seek specialist advice if older coatings may contain lead. Structural or widening cracks should be assessed by a qualified professional before cosmetic repair.",
        faqs: [
          { q: "Why do filled patches show through new paint?", a: "Filler absorbs paint differently from the surrounding wall, creating a dull or shiny patch known as flashing. Sanding flush and spot priming the repair before full coats usually prevents it. Texture differences can also show, so match the surrounding surface as closely as possible before painting." },
          { q: "When is a wall crack more than a decorating issue?", a: "Cracks that widen, step through masonry, appear suddenly, or accompany sticking doors and sloping floors deserve professional assessment. Seasonal hairline cracks in plaster are common and usually cosmetic. Photograph and monitor a suspect crack, and do not simply fill it repeatedly without understanding the cause." },
        ],
      },
    ],
  },
  {
    slug: "roofing-and-gutters",
    name: "Roofing and Gutters",
    tagline: "Keep water out, from ridge tile to downpipe",
    intro: "A roof is a system of covering, underlay, flashings, ventilation, insulation, and rainwater goods working together. Small defects such as a slipped tile, cracked flashing, or blocked gutter can let water travel far from the entry point before staining appears inside. Regular inspection from the ground, prompt repair, and honest assessment of age and condition protect the structure below. These guides explain repairs, replacement, flat roofs, gutters, insulation, skylights, and chimneys, and where qualified professionals should take over for safety and compliance.",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    alt: "House exterior with pitched roof under a clear sky",
    faqs: [
      { q: "How often should a roof be inspected?", a: "A visual check from the ground a couple of times a year and after severe storms is sensible for most homes. Look for slipped tiles, sagging lines, damaged flashings, blocked gutters, and moss or debris build up. Closer inspection on the roof itself should be left to professionals with proper access equipment." },
      { q: "What are early signs of a roof leak?", a: "Stains on ceilings, peeling paint near external walls, musty smells in the loft, and damp insulation can all point to water entry. The stain is not always below the defect, because water runs along timbers and underlay. Prompt professional tracing prevents a small repair becoming timber decay." },
    ],
    subcategories: [
      {
        slug: "roof-repairs", name: "Roof Repairs",
        intro: "Roof repairs range from replacing slipped or cracked tiles and repointing ridge tiles to renewing flashings around chimneys, valleys, and abutments. The key task is tracing where water actually enters, since leaks often travel along battens and underlay before dripping inside. Temporary coverings may limit damage after storm loss, but lasting repair means matching materials, restoring underlay laps, and checking battens for decay. Photographs from the roofer help you see what was found and fixed.",
        checklist: ["Record where and when the leak appears inside", "Ask for photos of tiles, flashings, and underlay condition", "Match replacement tiles or slates to existing profile", "Check battens and timbers for rot while open", "Confirm how the repair ties into surrounding covering"],
        safety: "Roof work at height should be done by qualified professionals with proper access, edge protection, and fall prevention. Do not walk on fragile tiles or roofs, and keep people clear below while materials are being moved.",
        faqs: [
          { q: "Why is the leak stain not below the damaged tile?", a: "Water can run down underlay, along battens, or across ceiling boards before it drips, so the visible stain may be metres from the entry point. A roofer traces the path by inspecting the covering, flashings, and loft space together. Repairing only above the stain often misses the real defect." },
          { q: "Can a few broken tiles be replaced individually?", a: "Usually yes, if matching tiles or slates are available and the surrounding covering and battens are sound. The roofer lifts neighbouring tiles, checks underlay, and fixes the replacement correctly rather than relying on sealant alone. Widespread brittleness or nail failure may point to larger renewal instead." },
        ],
      },
      {
        slug: "roof-replacement", name: "Roof Replacement",
        intro: "Full roof replacement strips the old covering, inspects and repairs the structure, then installs new underlay, battens, tiles or slates, flashings, and rainwater details. It is the moment to address insulation, ventilation, sagging rafters, and chimney or valley defects that patch repairs cannot reach. Material weight matters, since heavier coverings may need structural checks. Written scope, scaffold arrangements, waste removal, guarantees, and compliance with local codes and permits should be agreed before work starts.",
        checklist: ["Survey structure, timbers, and existing covering weight", "Agree material, underlay, battens, flashings, and ventilation", "Confirm scaffold, waste removal, and weather protection", "Check insulation upgrades while the roof is open", "Get scope, guarantees, and permit duties in writing"],
        safety: "Roof replacement is work at height for qualified professionals with scaffold, edge protection, and safe material handling. Structural alterations need competent design and local code compliance, and the building must be kept weatherproof at each stage.",
        faqs: [
          { q: "How do I know if repair is no longer enough?", a: "Frequent leaks in different places, widespread tile failure, rotten battens, sagging areas, and failing underlay all suggest renewal may be more economical than repeated patching. A roofer who shows photographs and explains condition area by area helps you judge. Age alone is not the only factor." },
          { q: "Can I change roof material during replacement?", a: "Often yes, but weight, pitch suitability, fixings, and appearance rules must be checked first. Some areas have planning or conservation controls on materials and colour. Structural advice may be needed for heavier coverings, and the new system must suit the roof pitch and exposure to wind driven rain." },
        ],
      },
      {
        slug: "flat-roofs", name: "Flat Roofs",
        intro: "Flat roofs on extensions, garages, and dormers use felt, single ply membrane, fibreglass, or liquid applied systems, each with different detailing at edges, outlets, and upstands. Most failures happen at seams, corners, penetrations, and where water ponds because falls are inadequate. Insulation position affects condensation risk, so warm and cold roof build ups must be designed as a whole. Regular clearing of outlets and checking seams extends service life considerably.",
        checklist: ["Check falls, ponding water, and outlet positions", "Inspect seams, corners, upstands, and penetrations", "Confirm insulation and vapour control layer design", "Choose a system suited to deck type and foot traffic", "Plan safe access for future inspection and cleaning"],
        safety: "Flat roofs can be fragile or slippery, especially when wet or mossy, so access should be planned and edge protection used where needed. Hot works and torch applied felt belong with trained professionals following fire safety procedures.",
        faqs: [
          { q: "Is ponding water on a flat roof a problem?", a: "Small shallow puddles that dry quickly may be acceptable, but persistent deep ponding adds weight, stresses seams, and accelerates membrane ageing. It usually indicates inadequate falls or a blocked or poorly placed outlet. A roofer can advise whether local correction or a tapered insulation scheme is appropriate." },
          { q: "Can a new flat roof covering go over the old one?", a: "Overlaying is sometimes possible if the deck is sound, dry, and the existing covering is suitable as a base, but trapped moisture and hidden decay are real risks. Core checks or opening a small area reveal the build up. Stripping back gives certainty and a chance to upgrade insulation." },
        ],
      },
      {
        slug: "gutters-and-downpipes", name: "Gutters and Downpipes",
        intro: "Gutters collect roof water and downpipes carry it to drains or soakaways, protecting walls, foundations, and paths from overflow. Sizing, fall towards outlets, bracket spacing, and joint sealing decide whether the system copes in heavy rain. Leaves, moss from the roof, and nesting debris cause most blockages, while cracked joints and sagging runs cause persistent drips. Material choices include plastic, aluminium, steel, and cast iron, each with different maintenance and appearance.",
        checklist: ["Clear leaves and check outlets and downpipes flow freely", "Confirm gutter fall towards each outlet", "Inspect joints, brackets, and fascia condition", "Check downpipes discharge to a suitable drain", "Consider guards where trees overhang the roof"],
        safety: "Gutter work involves ladders and height, so use stable access, avoid overreaching, and have someone footing the ladder where appropriate. For high or awkward elevations, use qualified professionals with proper access equipment instead of stretching from a ladder.",
        faqs: [
          { q: "Why does my gutter overflow in heavy rain?", a: "Blockages at outlets, insufficient fall, undersized guttering for the roof area, or a downpipe that cannot discharge freely are the usual causes. Watch during rain to see where water spills, then clear and test with a hose. Persistent overflow at one joint suggests sagging or a failed seal." },
          { q: "Do gutter guards stop blockages completely?", a: "Guards reduce leaf entry and cleaning frequency, especially under trees, but fine silt and moss can still accumulate and some designs slow water entry in downpours. They still need periodic inspection. Choose a type compatible with your gutter profile and roof covering, and keep outlets checked." },
        ],
      },
      {
        slug: "roof-insulation", name: "Roof Insulation",
        intro: "Insulating at ceiling level in a cold loft, or between and under rafters in a warm roof, reduces heat loss but must be paired with ventilation and moisture control. Gaps, compression, blocked eaves vents, and uninsulated hatches undermine performance. Pipes and tanks in cold lofts need lagging, and recessed lights or cables may need specific clearances. Where rooms sit in the roof, rigid boards, vapour control layers, and airtight detailing need careful design to avoid condensation in the structure.",
        checklist: ["Decide ceiling level or rafter level insulation strategy", "Keep eaves ventilation paths clear with baffles", "Seal ceiling penetrations and insulate the loft hatch", "Lag pipes and tanks left in cold loft space", "Check cable and light fitting clearances and ratings"],
        safety: "Wear gloves, eye protection, and a respirator when handling mineral wool, and step only on joists or boards in lofts. Electrical work, structural changes, and spray foam removal should be handled by qualified professionals following local codes.",
        faqs: [
          { q: "Why is there condensation in my loft after insulating?", a: "Warm moist air from the house may be reaching cold surfaces through ceiling gaps, while ventilation at eaves or ridge may be blocked by insulation. Sealing penetrations, restoring airflow, and checking bathroom extractors vent outside usually help. Persistent wet timbers need prompt professional advice to prevent decay." },
          { q: "Can insulation be topped up over existing loft insulation?", a: "Often yes, if the existing material is dry, clean, and not compressed or contaminated. Lay new layers across joists where possible to reduce cold bridging, keep ventilation clear at eaves, and avoid burying cables or fittings that need clearance. Remove and replace insulation that is damp or pest damaged." },
        ],
      },
      {
        slug: "skylights-and-roof-windows", name: "Skylights and Roof Windows",
        intro: "Roof windows and skylights bring daylight and ventilation to loft rooms, extensions, and stairwells, but they are also penetrations through the weatherproof layer. Correct flashing kits for the roof covering, proper upstands on flat roofs, and careful internal lining and insulation around the opening prevent leaks and condensation. Opening style, glazing specification, blinds, and whether the window is reachable for cleaning and escape requirements all belong in the design. Structural trimming of rafters needs competent assessment.",
        checklist: ["Confirm roof pitch and flashing kit for the covering", "Check rafter layout and structural trimming needs", "Plan internal lining, insulation, and vapour control", "Choose opening style, glazing, and blind options", "Agree how the unit will be cleaned and maintained"],
        safety: "Installing roof windows is work at height and may involve structural alterations, so use qualified professionals and follow local codes and permits where they apply. Glass units are heavy and awkward, and openings must be guarded while work is underway.",
        faqs: [
          { q: "Why does a roof window leak only in certain rain?", a: "Wind driven rain can exploit small gaps in flashing, blocked drainage channels around the frame, or cracked seals that stay dry in light rain. Debris building up above the window also diverts water sideways. Inspection of flashings and channels by a roofer usually identifies the entry path." },
          { q: "Do roof windows need planning permission?", a: "Rules vary by location, property type, and whether the window faces a street or sits in a conservation area. Building regulations on structure, fire escape, ventilation, and energy performance may also apply. Check local requirements before ordering, and keep certificates and guarantees with your property documents." },
        ],
      },
      {
        slug: "chimney-care", name: "Chimney Care",
        intro: "Chimneys face weather on every side, so mortar joints, flashings, pots, cowls, and the flaunching that sheds water at the top all need periodic attention. Repointing with suitable mortar, renewing lead flashings, and securing loose pots prevent leaks and falling debris. Inside, flues serving fires or stoves need sweeping and inspection, and unused flues should be capped in a way that still allows ventilation. Staining, spalling bricks, and vegetation growth are warnings to act early.",
        checklist: ["Inspect pointing, flashings, pots, and flaunching condition", "Sweep and inspect flues serving fires or stoves", "Cap unused flues while keeping ventilation", "Check loft timbers around the stack for damp", "Confirm mortar type suits the age of the brickwork"],
        safety: "Chimney work is at height and stacks can be unstable, so use qualified professionals with proper access. Carbon monoxide alarms are essential where fuel burning appliances are used, and flue work should follow local codes and manufacturer guidance.",
        faqs: [
          { q: "Why is there damp on the chimney breast indoors?", a: "Failed flashings, cracked flaunching, porous pointing, or condensation inside an unused flue can all show as damp or staining on the breast. Hygroscopic salts from old flue deposits can also attract moisture. A roofer and, where relevant, a chimney specialist can separate external leaks from flue issues." },
          { q: "Should an unused chimney be sealed completely?", a: "Usually not airtight. An unused flue still needs some ventilation to avoid condensation and damp inside the stack, while the top should be capped to keep rain and birds out. Ventilated caps and an air brick at the base are common approaches, chosen to suit the property." },
        ],
      },
      {
        slug: "roof-safety-and-access", name: "Roof Safety and Access",
        intro: "Safe roof access means planning how people, tools, and materials reach the work area without relying on fragile surfaces or overreached ladders. Scaffold, roof ladders, crawling boards, harness systems, and edge protection each suit different tasks and roof types. Fragile materials such as old fibre cement sheets, rooflights, and corroded metal demand special caution. For homeowners, the safest contribution is ground level inspection, clear access, and choosing contractors who can explain their access and fall protection arrangements clearly.",
        checklist: ["Inspect from the ground with binoculars where possible", "Ask contractors how access and fall protection will work", "Identify fragile surfaces, rooflights, and weak areas", "Keep people, pets, and vehicles clear of drop zones", "Check insurance, guarantees, and written scope before work"],
        safety: "Work at height on roofs should be carried out by qualified professionals with suitable access and fall protection. Never walk on fragile coverings or rooflights, and stop work in high winds, ice, or heavy rain.",
        faqs: [
          { q: "Can I use a ladder to check my own roof closely?", a: "A ladder for a brief look at gutters may be reasonable if it is stable, correctly angled, and you do not overreach, but stepping onto tiles or slates risks breakage and falls. For anything beyond ground level observation, professional access equipment is the safer choice, especially on steep pitches." },
          { q: "What should a roofer tell me about safety before starting?", a: "Expect a clear explanation of scaffold or other access, edge protection, how materials will be lifted, and how the area below will be kept safe. They should also discuss fragile surfaces, weather limits, and protecting your property. Vague answers about height safety are a reason to seek another quote." },
        ],
      },
    ],
  },
  {
    slug: "windows-and-doors",
    name: "Windows and Doors",
    tagline: "Light, warmth, security, and a door that closes well",
    intro: "Windows and doors shape how a home looks, how much heat it keeps, how secure it feels, and how easily people move between rooms and garden. Replacement is not always the answer: repairs, draught proofing, better glazing in existing frames, and new seals or hardware can transform comfort at lower disruption. Where replacement is right, frame material, glazing, ventilation, escape requirements, and installation quality matter as much as appearance. These guides cover the choices room by room and door by door.",
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
    alt: "House exterior with windows and front door in daylight",
    faqs: [
      { q: "Should I repair or replace my windows?", a: "Sound frames with failed seals, stiff hinges, or draughty gaps often respond well to repair, reglazing, and new gaskets. Rotten timber, distorted frames, persistent leaks, or poor security point towards replacement. Compare whole life cost, appearance, energy performance, and any conservation rules before deciding for the whole house." },
      { q: "What matters most in window and door installation?", a: "Accurate measuring, suitable frame specification, proper support and fixing, insulated and sealed perimeter gaps, and correct finishing inside and out. Even a high quality unit performs poorly if installed out of square or left unsealed. Keep guarantees, energy ratings, and compliance certificates with your property paperwork." },
    ],
    subcategories: [
      {
        slug: "window-replacement", name: "Window Replacement",
        intro: "Replacing windows involves choosing frame material, opening style, glazing, colour, and hardware that suit the property and each room. Timber, uPVC, aluminium, and composite frames differ in maintenance, sightlines, and lifespan. Survey accuracy, structural lintels, trickle ventilation, escape openings, and safety glazing in critical locations all need checking. Good installation seals and insulates the perimeter without distorting the frame, and making good plaster, sills, and external render should be included in the agreed scope.",
        checklist: ["Survey each opening, lintels, and existing frame condition", "Choose frame material, style, colour, and hardware", "Confirm ventilation, escape, and safety glazing requirements", "Agree making good, sill, and trim details in writing", "Keep energy ratings, guarantees, and certificates safe"],
        safety: "Window replacement can involve work at height, heavy glass, and structural lintels, so use qualified installers and follow local codes and permits where they apply. Safety glazing is required in certain locations such as doors and low level panes.",
        faqs: [
          { q: "Can replacement windows change the opening style?", a: "Often yes, for example from top hung to side hung casements or to fixed picture windows, provided ventilation and escape requirements still work. Larger structural changes, such as widening openings, need lintel design and may need approval. Consider cleaning access and how furniture sits against each window." },
          { q: "Why do new windows still feel draughty?", a: "Draughts usually come from poor perimeter sealing, frame distortion during fixing, or worn and poorly adjusted gaskets and hinges rather than the glass itself. Check where air enters with a hand on a windy day. The installer should adjust and reseal under guarantee if installation is the cause." },
        ],
      },
      {
        slug: "double-and-triple-glazing", name: "Double and Triple Glazing",
        intro: "Double glazing seals two panes with a spacer and gas fill, often with low emissivity coatings that reflect heat back into the room. Triple glazing adds a third pane, improving insulation and sometimes sound reduction, at extra weight and thickness that frames and hinges must support. Whole window performance depends on frame, spacer, seals, and installation, not glass alone. Orientation, solar gain, condensation risk, and noise sources should guide specification room by room.",
        checklist: ["Compare whole window ratings, not glass alone", "Check frame and hinge capacity for heavier units", "Specify coatings, gas fill, and warm edge spacers", "Consider solar gain on south and west facing rooms", "Plan ventilation to manage condensation and air quality"],
        safety: "Sealed units are heavy and glass edges are sharp, so replacement should be handled with suction lifters and protective gloves by experienced installers. Safety glass requirements apply near doors, floors, and stairs, and local codes should be followed.",
        faqs: [
          { q: "Is triple glazing always better than double?", a: "Triple glazing insulates better in many cases, but the gain depends on frame quality, installation, and how much heat the whole house loses elsewhere. Extra weight can strain hinges and reduce light slightly. In mild settings, high quality double glazing in well sealed frames may be the balanced choice." },
          { q: "Why is there condensation between the panes?", a: "Moisture inside a sealed unit means the edge seal has failed and the desiccant in the spacer is saturated. The unit usually needs replacing, although the frame may be reusable if sound. Condensation on the room side surface is different and relates to humidity and ventilation." },
        ],
      },
      {
        slug: "front-doors", name: "Front Doors",
        intro: "A front door sets the tone for the house while providing security, weather resistance, and insulation. Timber, composite, uPVC, and aluminium doors differ in feel, maintenance, colour stability, and locking systems. Glazing panels, sidelights, letterplates, and thresholds affect light, accessibility, and draughts. Frame condition, correct hanging, multi point lock adjustment, and a well sealed threshold decide whether the door closes smoothly in winter and summer alike. Local rules may apply in conservation areas.",
        checklist: ["Choose door material, style, colour, and glazing", "Specify locks, handles, letterplate, and viewer positions", "Check threshold height and weather sealing detail", "Confirm frame condition or full frame replacement scope", "Plan canopy, lighting, and house number placement"],
        safety: "Security hardware should meet recognised standards and be fitted correctly, and glazed panels near locks may need safety or laminated glass. Heavy doors need proper support during hanging, and escape routes must remain usable from inside without a key where required.",
        faqs: [
          { q: "What is a composite front door?", a: "A composite door combines materials such as a solid or foam core with glass reinforced plastic skins, designed to look like timber with lower maintenance. Quality varies, so compare core construction, weather seals, locking system, and guarantee terms. Correct installation matters as much as the door slab itself." },
          { q: "Why does my front door stick in wet weather?", a: "Timber doors can swell with moisture, hinges can drop under weight, and frames can move seasonally. Check hinge screws, lock alignment, and whether the door is catching at one corner. Minor adjustment often helps, but persistent swelling may indicate failed finish or water entering the door." },
        ],
      },
      {
        slug: "interior-doors-guide", name: "Interior Doors Guide",
        intro: "Interior doors affect privacy, sound, light, and how rooms connect. Hollow core doors are light and economical, solid core and solid timber doors feel substantial and reduce noise, and glazed doors borrow light for halls and kitchens. Standard sizes, frame condition, floor finishes, and swing direction should be measured before ordering. Handles, hinges, latches, and privacy locks complete the job, and fire doors where required must be certified, correctly fitted, and never trimmed beyond manufacturer limits.",
        checklist: ["Measure door opening, frame, and floor finish height", "Choose hollow, solid core, timber, or glazed construction", "Confirm swing direction and handle side for each room", "Select hinges, latches, handles, and privacy locks", "Check fire door requirements for garages and conversions"],
        safety: "Fire doors must be installed as certified assemblies by competent fitters and kept closing properly. Support heavy solid doors while hanging, protect hands from sharp hinge and latch recesses, and check for hidden cables before cutting frames.",
        faqs: [
          { q: "How do I know what size interior door to order?", a: "Measure the existing door leaf height, width, and thickness, and check the frame opening at several points because older frames may not be square. Allow for flooring thickness and under door gaps for ventilation or carpet. A joiner can trim many doors within limits stated by the manufacturer." },
          { q: "Do solid doors really reduce noise between rooms?", a: "A solid core door with well fitting seals generally blocks more sound than a hollow core door, but gaps around the frame and under the door leak noise. Perimeter seals and a drop seal help where privacy matters. Walls, floors, and ductwork also carry sound, so expectations should be realistic." },
        ],
      },
      {
        slug: "patio-and-bifold-doors", name: "Patio and Bifold Doors",
        intro: "Patio sliding doors, bifold doors, and French doors open living spaces to the garden in different ways. Sliders give large fixed glass areas with one moving panel, bifolds stack to one side for a wide clear opening, and French doors suit smaller apertures with traditional proportions. Structural steel or lintels, threshold drainage, track quality, and locking security need design attention. Consider furniture layout, curtains or blinds, solar gain, and how often the full opening will truly be used.",
        checklist: ["Compare sliding, bifold, and French door layouts", "Confirm structural support for wide openings", "Design threshold, drainage, and weather sealing", "Specify glazing for heat, glare, and safety", "Plan blinds, curtains, and furniture clear of tracks"],
        safety: "Wide openings need structural design by a qualified professional and compliance with local codes and permits. Large glass panels are heavy, safety glazing is essential, and tracks and thresholds should not create trip hazards on escape routes.",
        faqs: [
          { q: "Are bifold doors harder to maintain than sliders?", a: "Bifolds have more hinges, rollers, and seals to adjust, so they benefit from quality hardware and periodic alignment. Sliders have fewer moving parts and large glass areas. Both need tracks kept clean and drainage slots clear. Choose based on opening width, furniture layout, and how you will use the space." },
          { q: "Can patio doors have a level threshold?", a: "Low or flush thresholds are possible with careful drainage design, correct external ground levels, and suitable door systems. Without drainage channels and proper falls away from the building, water can enter in heavy rain. Discuss accessibility needs and weather exposure with the installer before specifying the detail." },
        ],
      },
      {
        slug: "window-repairs", name: "Window Repairs",
        intro: "Many window problems can be repaired without full replacement. Failed sealed units can be reglazed, hinges and handles replaced, gaskets renewed, timber spliced and filled, and sash windows overhauled with new cords, weights, and draught seals. The goal is a window that opens, closes, locks, and seals as intended. Diagnosis matters: misted glass, stiff operation, leaks, and rot each have different causes and remedies, and historic windows may deserve specialist conservation repair.",
        checklist: ["List faults window by window before getting quotes", "Check frames for rot, distortion, and loose fixings", "Measure sealed units, hinges, and handles accurately", "Renew gaskets and seals where compression is lost", "Test locking, ventilation, and escape opening after repair"],
        safety: "Glass replacement and work at height should be done by experienced professionals with proper access. Old paint may contain lead, so avoid dry sanding and seek advice, and support open sashes or casements so they cannot fall during repair.",
        faqs: [
          { q: "Can misted double glazing be repaired without new glass?", a: "Drilling and venting services exist, but results and longevity vary, and the insulating gas fill is lost. Replacing the sealed unit in a sound frame is usually the reliable fix. Compare guarantees carefully, and check whether hinges or frame distortion contributed to the seal failure." },
          { q: "Why will my casement window not close fully?", a: "Dropped hinges, swollen timber, debris in the frame, failed gaskets, or a misaligned locking mechanism can all prevent closing. Forcing the handle risks breaking the lock. A repairer can adjust hinges, ease timber, and realign keeps so the sash compresses its seals evenly all round." },
        ],
      },
      {
        slug: "draught-proofing", name: "Draught Proofing",
        intro: "Draught proofing seals unwanted air leaks around windows, doors, letterplates, keyholes, and floorboards, improving comfort and reducing heat loss. Brush strips, compression seals, secondary glazing, and door sweeps each suit different gaps, and sash windows benefit from parting bead seals. Ventilation still matters: kitchens and bathrooms need extraction, and rooms with fuel burning appliances need correct air supply. Seal the leaks you can feel, then check humidity and condensation over the following weeks.",
        checklist: ["Find draughts with a hand or tissue on a windy day", "Fit compression seals to doors and opening windows", "Add brush strips and seals to sash window beads", "Seal letterplates, keyholes, and unused chimneys suitably", "Keep extractor fans and required vents working"],
        safety: "Never block ventilation required for boilers, fires, or stoves, and keep carbon monoxide alarms fitted where fuel is burned. If condensation or mould worsens after sealing, improve extraction and heating patterns and seek professional advice.",
        faqs: [
          { q: "Will draught proofing cause condensation problems?", a: "It can if a home already produces lots of moisture and ventilation is poor, because less accidental air change means humidity lingers. Use extractor fans, open windows briefly after showers and cooking, and avoid drying clothes indoors where possible. Balanced ventilation keeps comfort without damp air building up." },
          { q: "What is secondary glazing and when does it help?", a: "Secondary glazing adds a removable internal pane inside an existing window, improving insulation and noise reduction while keeping the original frame. It suits listed buildings and sound historic windows. Panels must be well sealed yet removable for cleaning and escape, and condensation between layers should be monitored." },
        ],
      },
      {
        slug: "shutters-and-blinds", name: "Shutters and Blinds",
        intro: "Shutters and blinds control light, privacy, glare, and heat gain while shaping how windows look from inside and out. Plantation shutters suit bay windows and rooms where adjustable louvres are useful, roller and Roman blinds soften bedrooms and living rooms, and Venetian or vertical blinds handle offices and wide glazing. Measure recess depth, handle clearance, and opening direction carefully. Child safety devices for cords and chains are essential, and motorised options help high or hard to reach windows.",
        checklist: ["Measure width, drop, recess depth, and handle clearance", "Choose shutter, roller, Roman, or Venetian style per room", "Check fabric blackout, thermal, and moisture suitability", "Plan cord and chain safety devices for children", "Confirm fixing points avoid cables and window mechanisms"],
        safety: "Blind cords and chains are a strangulation risk for young children, so fit tensioners or cleats and keep cords out of reach. Check for hidden cables before drilling, and use stable access for high windows and stairwells.",
        faqs: [
          { q: "Are shutters better than blinds for insulation?", a: "Well fitted shutters create an insulating air layer and can reduce heat loss and summer gain, while thermal or blackout lined blinds also help. Gaps at edges reduce performance for both. Choose based on light control, privacy, window shape, cleaning, and how the room is used daily." },
          { q: "How do I measure for blinds inside a window recess?", a: "Measure width at top, middle, and bottom, and drop on both sides, then use the smallest figures and follow the supplier deduction guidance. Check handles, vents, and tiles that intrude into the recess. Accurate measuring matters because made to measure blinds often cannot be returned." },
        ],
      },
    ],
  },
];
