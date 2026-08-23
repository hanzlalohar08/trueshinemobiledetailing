import { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: "exterior-wash",
    title: "Exterior Hand Wash",
    shortDescription:
      "Thorough hand wash using premium microfiber and pH-neutral soap to protect your paint.",
    description:
      "Our exterior hand wash goes beyond the standard drive-through. We use pH-neutral soaps, two-bucket wash methods, and premium microfiber mitts to safely remove dirt, grime, and contaminants without scratching your paint. Every wash includes door jamb cleaning, wheel face wash, tire dressing, and a spot-free rinse with filtered water.",
    features: [
      "Premium pH-neutral two-bucket wash",
      "Door jamb &amp; trunk seal cleaning",
      "Wheel face &amp; tire dressing",
      "Filtered water spot-free rinse",
      "Microfiber towel dry",
      "Exterior glass cleaning",
    ],
    estimatedTime: "45-60 min",
    startingPrice: 99,
    icon: "Car",
    slug: "exterior-wash",
  },
  {
    id: "interior-detail",
    title: "Interior Detailing",
    shortDescription:
      "Deep interior cleaning that revives every surface from dashboard to carpets.",
    description:
      "Restore your cabin to showroom condition. Our interior detailing service includes thorough vacuuming, steam cleaning, leather conditioning, and UV protection for all surfaces. We pay attention to every crevice, vent, and stitch to ensure your vehicle's interior looks and smells brand new.",
    features: [
      "Full vacuum (seats, carpets, trunk)",
      "Steam cleaning &amp; sanitization",
      "Dashboard, console &amp; door panel wipe",
      "Leather conditioning &amp; UV protection",
      "Carpet &amp; mat shampooing",
      "Air vent detailing",
      "Odor elimination treatment",
    ],
    estimatedTime: "1.5-2 hrs",
    startingPrice: 159,
    icon: "Sparkles",
    slug: "interior-detailing",
  },
  {
    id: "full-detail",
    title: "Full Detail Package",
    shortDescription:
      "Complete inside-and-out transformation for the ultimate clean.",
    description:
      "Our most popular service combines comprehensive interior and exterior detailing into one premium experience. Perfect for bringing your vehicle back to life or preparing it for sale. Includes everything from our Interior Detailing and Exterior packages, plus enhanced paint protection and finishing touches.",
    features: [
      "Everything in Interior Detailing",
      "Everything in Exterior Hand Wash",
      "Clay bar treatment",
      "Premium carnauba wax or sealant",
      "Trim restoration &amp; dressing",
      "Engine bay wipe-down",
      "Headlight restoration",
      "Interior &amp; exterior perfuming",
    ],
    estimatedTime: "3-4 hrs",
    startingPrice: 199,
    icon: "CarFront",
    slug: "full-detail-package",
  },
  {
    id: "ceramic-coating",
    title: "Ceramic Coating",
    shortDescription:
      "Professional-grade ceramic protection for lasting gloss and durability.",
    description:
      "Shield your paint with our professional-grade ceramic coating. This nano-ceramic technology bonds to your vehicle's clear coat, creating a semi-permanent hydrophobic barrier that resists UV rays, chemicals, bird droppings, and minor scratches. Maintain a deep, wet-look gloss for years—not months.",
    features: [
      "Paint decontamination &amp; clay bar",
      "Single-stage paint correction",
      "Professional ceramic application",
      "Hydrophobic water-beading effect",
      "UV &amp; chemical resistance",
      "2+ year durability",
      "Free maintenance kit included",
    ],
    estimatedTime: "5-7 hrs",
    startingPrice: 499,
    icon: "Shield",
    slug: "ceramic-coating",
  },
  {
    id: "paint-correction",
    title: "Paint Correction",
    shortDescription:
      "Machine polishing to remove swirls, scratches, and oxidation from your paint.",
    description:
      "Eliminate years of damage with our multi-stage paint correction service. Using professional dual-action polishers and diminishing abrasive compounds, we carefully level the clear coat to remove swirl marks, light scratches, oxidation, and water spots—restoring deep clarity and mirror-like reflections to your paint.",
    features: [
      "Full paint assessment &amp; inspection",
      "Two-stage machine polishing",
      "Swirl mark &amp; scratch removal",
      "Oxidation &amp; water spot removal",
      "Panel-by-panel correction",
      "Post-correction inspection",
    ],
    estimatedTime: "4-6 hrs",
    startingPrice: 399,
    icon: "Wand2",
    slug: "paint-correction",
  },
  {
    id: "engine-bay",
    title: "Engine Bay Detail",
    shortDescription:
      "Safe steam cleaning and dressing of your engine bay for a showroom finish.",
    description:
      "A clean engine bay not only looks impressive—it helps with maintenance and can increase resale value. We use low-pressure steam and specialized degreasers to safely clean every surface, then apply a non-silicone dressing for a natural, clean finish that won't harm rubber or plastic components.",
    features: [
      "Low-pressure steam cleaning",
      "Safe degreasing of all surfaces",
      "Plastic &amp; rubber component cleaning",
      "Non-silicone dressing application",
      "Protective plastic masking",
      "Final inspection &amp; detail",
    ],
    estimatedTime: "1-1.5 hrs",
    startingPrice: 89,
    icon: "Cog",
    slug: "engine-bay-detail",
  },
  {
    id: "headlight-restoration",
    title: "Headlight Restoration",
    shortDescription:
      "Restore clarity to yellowed, hazy headlights for improved visibility and looks.",
    description:
      "Cloudy, yellowed headlights reduce visibility and make your car look aged. Our restoration process involves wet sanding, polishing, and UV-sealing to bring back crystal-clear lenses. The difference is night and day—literally.",
    features: [
      "Wet sanding to remove haze",
      "Multi-step machine polishing",
      "UV-resistant sealant application",
      "Improved light output",
      "Protects against future yellowing",
    ],
    estimatedTime: "30-45 min",
    startingPrice: 59,
    icon: "Lightbulb",
    slug: "headlight-restoration",
  },
  {
    id: "pet-hair-removal",
    title: "Pet Hair Removal",
    shortDescription:
      "Specialized deep removal of embedded pet hair from all interior surfaces.",
    description:
      "Pet hair embeds itself deep into fabric, leather seams, and carpet fibers where regular vacuuming can't reach. Our specialized tools and techniques extract even the most stubborn pet hair, leaving your interior fresh and fur-free.",
    features: [
      "Specialized pet hair extraction tools",
      "Deep fabric &amp; carpet grooming",
      "Seat seam &amp; crevice cleaning",
      "Air vent &amp; console detailing",
      "Odor neutralization treatment",
      "Fabric &amp; leather protection",
    ],
    estimatedTime: "1-2 hrs",
    startingPrice: 99,
    icon: "PawPrint",
    slug: "pet-hair-removal",
  },
  {
    id: "odor-elimination",
    title: "Odor Elimination",
    shortDescription:
      "Advanced ozone treatment to permanently neutralize tough interior odors.",
    description:
      "Stubborn odors from smoke, pets, food, or mildew require more than masking. We use professional-grade ozone generators and enzymatic treatments to permanently break down odor-causing molecules at the source, not just cover them up. Breathe easy in a truly fresh cabin.",
    features: [
      "Source identification &amp; assessment",
      "Deep fabric &amp; surface cleaning",
      "Enzymatic odor treatment",
      "Professional ozone generation",
      "HVAC system treatment",
      "Final air quality check",
    ],
    estimatedTime: "2-3 hrs",
    startingPrice: 149,
    icon: "Wind",
    slug: "odor-elimination",
  },
  {
    id: "fleet-services",
    title: "Fleet &amp; Commercial",
    shortDescription:
      "Volume pricing for dealerships, fleets, and commercial vehicle fleets.",
    description:
      "Keep your entire fleet looking professional and well-maintained. We offer customized volume pricing for dealerships, rental agencies, corporate fleets, and commercial vehicle groups. Flexible scheduling, consistent quality, and dedicated account management keep your vehicles on the road and looking their best.",
    features: [
      "Custom volume pricing tiers",
      "Flexible on-site scheduling",
      "Dedicated account manager",
      "Consistent quality standards",
      "Before &amp; after documentation",
      "Priority booking for fleet clients",
      "Monthly &amp; quarterly plans available",
    ],
    estimatedTime: "Varies",
    startingPrice: 199,
    icon: "Building2",
    slug: "fleet-commercial",
  },
];