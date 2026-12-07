// Extracted from the original Eco-Tradeoff app.
window.ECO = {
 "hotspots": [
  {
   "label": "Rooftop solar",
   "domain": "National Solar Mission",
   "top": "24%",
   "left": "11%"
  },
  {
   "label": "Rainwater tanks",
   "domain": "Jal Shakti Abhiyan",
   "top": "14%",
   "left": "44%"
  },
  {
   "label": "Native gardens",
   "domain": "Green Campus · NEP",
   "top": "53%",
   "left": "42%"
  },
  {
   "label": "Recycling & compost",
   "domain": "Swachh Bharat 2.0",
   "top": "48%",
   "left": "78%"
  }
 ],
 "regimes": [
  {
   "max": 33,
   "label": "Tight constraint regime",
   "budget": "Under ₹25k · Minimal upkeep",
   "recommended": "Float valves, tap aerators, 24°C AC locks, 3-bin sorting",
   "risk": "Low execution risk — delivers 15–30% savings within 3 weeks with zero civil work.",
   "tradeoff": "Fastest payback per rupee, but cannot unlock deep structural solar or water reuse.",
   "efficiency": 92,
   "depth": 38
  },
  {
   "max": 68,
   "label": "Balanced transition regime",
   "budget": "₹25k–₹1L · Moderate upkeep",
   "recommended": "BLDC fans, IoT water meters, recharge pits, aerobic composters",
   "risk": "Balanced risk — needs a part-time steward and 1–3 months procurement.",
   "tradeoff": "Strong mix of immediate utility reduction and municipal/BEE compliance credits.",
   "efficiency": 84,
   "depth": 71
  },
  {
   "max": 100,
   "label": "Capital transformation regime",
   "budget": "₹1L+ · Dedicated ownership",
   "recommended": "Rooftop solar PV, greywater reed beds, biogas digesters, Miyawaki groves",
   "risk": "Higher failure risk if upkeep staff or DISCOM/subsidy approvals are missing.",
   "tradeoff": "Deepest long-term emissions & water cuts, but stalls without steady governance.",
   "efficiency": 68,
   "depth": 96
  }
 ],
 "principles": [
  {
   "id": "feasibility-first",
   "index": "01",
   "title": "Start from real constraints, not wishlists",
   "body": "Most sustainability audits fail because they prescribe high-CAPEX projects without checking budget ceilings, seasonal timelines, physical space, or who will maintain the asset next year.",
   "metric": "100% feasible-first filtering"
  },
  {
   "id": "policy-aligned",
   "index": "02",
   "title": "Bridge local action with public missions",
   "body": "Local interventions can support national missions and UN SDGs. Funding and recognition depend on scheme-specific eligibility, location, and the implementing agency.",
   "metric": "UN SDGs + 6 National Missions"
  },
  {
   "id": "transparent-math",
   "index": "03",
   "title": "Make every trade-off auditable",
   "body": "Instead of black-box scores, Eco-Tradeoff exposes exact assumptions, cost envelopes, upkeep load, and Pareto-optimal combinations so decision-makers defend every rupee spent.",
   "metric": "Explicit assumptions & trade-offs"
  }
 ],
 "missions": [
  {
   "id": "jal-shakti",
   "code": "GOI · WATER",
   "title": "Jal Shakti Abhiyan & Catch the Rain",
   "ministry": "Ministry of Jal Shakti",
   "target": "Water conservation, rainwater harvesting, groundwater recharge & source sustainability",
   "summary": "Prioritises source sustainability, rooftop rainwater harvesting, recharge pits, sensor-based leak control, and treated greywater reuse for institutions, municipalities, and rural blocks.",
   "linkedSchemes": [
    "Jal Jeevan Mission",
    "AMRUT 2.0",
    "Atal Bhujal Yojana"
   ],
   "domainHint": "water",
   "samplePrompt": "High daily freshwater draw, leaking hostel plumbing lines, and monsoon runoff going into drains",
   "sdgLinks": [
    "SDG 06",
    "SDG 11"
   ]
  },
  {
   "id": "mission-life",
   "code": "GOI · BEHAVIOUR",
   "title": "Mission LiFE (Lifestyle for Environment)",
   "ministry": "NITI Aayog & MoEFCC",
   "target": "Demand-side energy saving, single-use plastic phase-out & mindful resource habits",
   "summary": "Mobilises individuals, schools, campuses, and offices around 75 measurable pro-planet actions — cutting waste, standby electricity, and water loss before buying heavy hardware.",
   "linkedSchemes": [
    "MeriLiFE Portal",
    "Eco-Club Programme",
    "Green Credit Programme"
   ],
   "domainHint": "energy",
   "samplePrompt": "Classroom lights, fans, and ACs left running during empty periods with high monthly electricity bills",
   "sdgLinks": [
    "SDG 11",
    "SDG 13"
   ]
  },
  {
   "id": "solar-netzero",
   "code": "GOI · ENERGY",
   "title": "National Solar Mission & Net Zero 2070",
   "ministry": "MNRE & Bureau of Energy Efficiency",
   "target": "500 GW non-fossil capacity by 2030, 45% lower emissions intensity & BEE star compliance",
   "summary": "Accelerates rooftop solar PV, BLDC fan & LED retrofits, solar water heating, net metering, and energy-efficiency audits backed by capital subsidies and RESCO financing models.",
   "linkedSchemes": [
    "PM Surya Ghar Muft Bijli",
    "PM-KUSUM",
    "BEE Perform-Achieve-Trade"
   ],
   "domainHint": "energy",
   "samplePrompt": "Rising daytime electricity tariff across administrative blocks with large unused flat roofs",
   "sdgLinks": [
    "SDG 13",
    "SDG 11"
   ]
  },
  {
   "id": "swachh-bharat",
   "code": "GOI · WASTE",
   "title": "Swachh Bharat Mission 2.0 (Garbage-Free)",
   "ministry": "MoHUA & Dept. of Drinking Water",
   "target": "Garbage-free cities, source segregation, safe sanitation & scientific waste processing",
   "summary": "Mandates bulk waste generators to segregate wet, dry, e-waste, and sanitary streams at source, compost organic waste onsite, and divert recyclables through authorised MRFs.",
   "linkedSchemes": [
    "SWM Rules 2016",
    "GOBARdhan Biogas",
    "E-Waste Management Rules"
   ],
   "domainHint": "waste",
   "samplePrompt": "Unsegregated canteen food waste, single-use packaging, and paper piling into mixed landfill bins",
   "sdgLinks": [
    "SDG 11",
    "SDG 13"
   ]
  },
  {
   "id": "ncap-clean-air",
   "code": "GOI · AIR",
   "title": "National Clean Air Programme (NCAP)",
   "ministry": "MoEFCC & CPCB",
   "target": "Revised target: up to 40% reduction in PM10 or meeting national standards by 2025–26, against 2017 levels",
   "summary": "Targets dust suppression, green shelterbelts, clean last-mile electric mobility, DG-set emission control, and open-burning elimination in urban and peri-urban corridors.",
   "linkedSchemes": [
    "PM E-DRIVE Mobility",
    "GRAP Dust Control",
    "Nagar Van Yojana"
   ],
   "domainHint": "air",
   "samplePrompt": "High particulate dust near campus roads, diesel generator fumes, and petrol scooter congestion",
   "sdgLinks": [
    "SDG 11",
    "SDG 13"
   ]
  },
  {
   "id": "green-campus-nep",
   "code": "GOI · INSTITUTIONS",
   "title": "National Mission for a Green India",
   "ministry": "Ministry of Environment, Forest and Climate Change",
   "target": "Protect, restore and expand forest cover; strengthen ecosystem services and community livelihoods",
   "summary": "One of India’s national climate missions, focused on forest restoration and ecosystem resilience. Native planting and habitat restoration on campuses can support these aims without implying direct scheme eligibility.",
   "linkedSchemes": [
    "Green India Mission",
    "CAMPA",
    "Nagar Van Yojana"
   ],
   "domainHint": "biodiversity",
   "samplePrompt": "Bare concrete courtyards causing intense summer heat islands with minimal native shade or bird habitat",
   "sdgLinks": [
    "SDG 11",
    "SDG 13"
   ]
  }
 ],
 "sdgs": [
  {
   "number": "06",
   "title": "Clean water & sanitation",
   "caption": "WATER STEWARDSHIP",
   "description": "Cut avoidable losses, retrofit flow efficiency, recharge groundwater, and reclaim greywater before commissioning costly new supply.",
   "imageKey": "water"
  },
  {
   "number": "11",
   "title": "Sustainable cities & communities",
   "caption": "RESILIENT CAMPUSES & WARDS",
   "description": "Build practical operational plans that facility staff, residents, and municipalities can actually maintain season after season.",
   "imageKey": "cities"
  },
  {
   "number": "13",
   "title": "Climate action",
   "caption": "MEASURABLE EMISSIONS CUTS",
   "description": "Turn broad climate pledges into sequenced quick wins and high-impact capital upgrades with transparent payback and carbon math.",
   "imageKey": "climate"
  }
 ],
 "catalog": [
  {
   "id": "water-float-valve",
   "domain": "water",
   "title": "Float valve & overhead tank overflow controller",
   "kind": "QUICK WIN",
   "costRange": "₹4k–₹14k",
   "impactRange": "1,500–5,000 L saved per avoided overflow",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "rural",
    "industrial"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "low-upkeep"
   ],
   "govObjectives": [
    "jal-shakti",
    "mission-life"
   ],
   "govTag": "Jal Shakti · Zero Overflow",
   "schemeNote": "Eligible baseline action under Jal Shakti Abhiyan & NAAC water audit credits.",
   "addresses": "Silent rooftop tank overflows running unattended during morning pumping hours.",
   "assumes": "Existing overhead tanks with accessible inlet lines and 230V pump starter nearby.",
   "tradeoff": "Prevents bulk tank spills immediately but does not fix tap-end consumption.",
   "nextStep": "Inspect top 3 highest-overflow tanks and install magnetic float switches + dry-run relay.",
   "keywords": [
    "overflow",
    "tank",
    "pump",
    "water",
    "hostel"
   ]
  },
  {
   "id": "water-aerators",
   "domain": "water",
   "title": "3 L/min brass tap aerators & dual-flush clips",
   "kind": "QUICK WIN",
   "costRange": "₹8k–₹22k",
   "impactRange": "20–35% tap water reduction across washrooms",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "low-upkeep"
   ],
   "govObjectives": [
    "jal-shakti",
    "mission-life",
    "green-campus-nep"
   ],
   "govTag": "Mission LiFE · Water Efficiency",
   "schemeNote": "Directly counts toward Mission LiFE 'Save Water' metrics and GRIHA retrofit points.",
   "addresses": "High-flow faucets and full-tank single flushes wasting potable water per use.",
   "assumes": "Standard 22mm/24mm threaded taps and clean water without heavy hard-scale silt.",
   "tradeoff": "Needs 6-month descaling in hard-water areas to avoid clogged mesh screens.",
   "nextStep": "Audit tap thread sizes in one block, pilot 30 units, and log meter drop over 14 days.",
   "keywords": [
    "tap",
    "taps",
    "drip",
    "dripping",
    "flush",
    "hostel",
    "washroom"
   ]
  },
  {
   "id": "water-leak-sweep",
   "domain": "water",
   "title": "Acoustic leak audit & valve replacement sweep",
   "kind": "QUICK WIN",
   "costRange": "₹12k–₹24k",
   "impactRange": "20,000–45,000 L/month recovered from hidden leaks",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "moderate",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "industrial"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "max-impact"
   ],
   "govObjectives": [
    "jal-shakti",
    "green-campus-nep"
   ],
   "govTag": "AMRUT 2.0 · Non-Revenue Water",
   "schemeNote": "Matches AMRUT 2.0 non-revenue water (NRW) reduction guidelines for bulk consumers.",
   "addresses": "Concealed pipeline weeping, worn spindle washers, and continuously trickling cisterns.",
   "assumes": "Nighttime isolation valve access so zero-flow meter tests can isolate leaking wings.",
   "tradeoff": "Requires periodic follow-up checks every quarter as washers wear down again.",
   "nextStep": "Run a 2 AM main-meter reading test to quantify baseline overnight leak rate.",
   "keywords": [
    "leak",
    "dripping",
    "plumbing",
    "pipe",
    "tanker"
   ]
  },
  {
   "id": "water-iot-submeters",
   "domain": "water",
   "title": "Block-level IoT sub-metering & anomaly alerts",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹35k–₹85k",
   "impactRange": "15–25% sustained cut via instant leak & spike alerts",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "industrial",
    "residential"
   ],
   "priorities": [
    "balanced",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "jal-shakti",
    "green-campus-nep"
   ],
   "govTag": "Jal Jeevan · Smart Water Audit",
   "schemeNote": "Supports CPCB & NAAC verified annual water balance reporting.",
   "addresses": "Blind water billing where leaks or excessive draws go unnoticed for weeks.",
   "assumes": "Wi-Fi or LoRaWAN coverage at pump rooms and a facility manager reviewing weekly alerts.",
   "tradeoff": "Needs annual sensor calibration and active response when alerts fire.",
   "nextStep": "Install ultrasonic flow meters on top 4 consumption risers with WhatsApp/SMS threshold alerts.",
   "keywords": [
    "meter",
    "monitor",
    "audit",
    "tanker",
    "water"
   ]
  },
  {
   "id": "water-recharge-wells",
   "domain": "water",
   "title": "Modular rainwater filtration & borewell recharge pit",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹45k–₹95k",
   "impactRange": "80,000–2,50,000 L/monsoon returned to aquifer",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential",
    "rural"
   ],
   "priorities": [
    "max-impact",
    "policy-grant",
    "balanced"
   ],
   "govObjectives": [
    "jal-shakti",
    "green-campus-nep"
   ],
   "govTag": "Jal Shakti · Catch the Rain",
   "schemeNote": "Qualifies for municipal property-tax rebates (5–10%) and Jal Shakti recharge recognition.",
   "addresses": "Monsoon roof runoff wasted into storm drains while summer borewell levels drop.",
   "assumes": "At least 150 m² connected roof area, permeable subsoil, and pre-monsoon filter cleaning.",
   "tradeoff": "Seasonal impact only; silts up quickly if first-flush diverters are skipped.",
   "nextStep": "Map roof downspout locations and excavate a 2m × 2m layered gravel-sand recharge shaft.",
   "keywords": [
    "rain",
    "rainwater",
    "borewell",
    "monsoon",
    "groundwater",
    "runoff"
   ]
  },
  {
   "id": "water-greywater-reedbed",
   "domain": "water",
   "title": "Decentralised reed-bed greywater recycling for landscaping",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.8L–₹4.5L",
   "impactRange": "3,000–12,000 L/day freshwater displaced from gardening & flushing",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "dedicated",
   "spaceNeeded": "ample",
   "settings": [
    "campus",
    "residential",
    "rural"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "jal-shakti",
    "swachh-bharat",
    "green-campus-nep"
   ],
   "govTag": "AMRUT 2.0 · Circular Water",
   "schemeNote": "Meets state pollution board zero-liquid-discharge norms and IGBC/GRIHA platinum criteria.",
   "addresses": "High potable water use for lawns and flushing while washbasin/shower water goes to sewer.",
   "assumes": "Dual plumbing separation for greywater and 40–80 m² open land for gravel reed beds.",
   "tradeoff": "Requires dedicated civil piping, grease traps, and quarterly plant bed trimming.",
   "nextStep": "Measure hostel bath/washbasin greywater discharge and size a baffled anaerobic + Canna reed bed.",
   "keywords": [
    "greywater",
    "stp",
    "garden",
    "recycling",
    "tanker",
    "campus"
   ]
  },
  {
   "id": "water-solar-drip-rural",
   "domain": "water",
   "title": "Solar-coupled micro-drip & farm pond lining",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.2L–₹3.8L (post-subsidy ₹45k–₹1.4L)",
   "impactRange": "45–60% irrigation water & diesel cut",
   "budgetTier": "1l-plus",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "ample",
   "settings": [
    "rural"
   ],
   "priorities": [
    "max-impact",
    "policy-grant",
    "fast-payback"
   ],
   "govObjectives": [
    "jal-shakti",
    "solar-netzero"
   ],
   "govTag": "PM-KUSUM + Per Drop More Crop",
   "schemeNote": "PMKSY offers 45–55% micro-irrigation subsidy; PM-KUSUM Component B covers up to 60% solar pump cost.",
   "addresses": "Flood irrigation groundwater depletion and steep diesel pumping costs on rural plots.",
   "assumes": "Agricultural land title/FPO registration for state horticulture & MNRE subsidy portals.",
   "tradeoff": "Requires subsidy paperwork lead time and seasonal drip lateral flushing.",
   "nextStep": "Apply via state PMKSY portal with soil/water test report and crop spacing layout.",
   "keywords": [
    "rural",
    "farm",
    "borewell",
    "irrigation",
    "diesel",
    "crop",
    "water"
   ]
  },
  {
   "id": "energy-occupancy-sensors",
   "domain": "energy",
   "title": "PIR occupancy sensors & classroom zone switching",
   "kind": "QUICK WIN",
   "costRange": "₹10k–₹24k",
   "impactRange": "18–30% cut in empty-room lighting & fan load",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "low-upkeep"
   ],
   "govObjectives": [
    "mission-life",
    "solar-netzero"
   ],
   "govTag": "Mission LiFE · Save Energy",
   "schemeNote": "Qualifies as demand-side management under BEE & Mission LiFE institutional pledges.",
   "addresses": "Lights, fans, and corridor fixtures left powered for hours after classes or shifts end.",
   "assumes": "Clean ceiling electrical routing and 10–15 minute timeout calibration so rooms don't blink off.",
   "tradeoff": "Minimal effect on heavy HVAC chiller or lab equipment loads.",
   "nextStep": "Start with 10 high-waste lecture rooms and corridors; log kWh savings for 30 days.",
   "keywords": [
    "lights",
    "fans",
    "empty",
    "classroom",
    "electricity",
    "bill"
   ]
  },
  {
   "id": "energy-ac-setpoint-policy",
   "domain": "energy",
   "title": "24°C AC setpoint lock, smart plugs & standby audit",
   "kind": "QUICK WIN",
   "costRange": "₹4k–₹15k",
   "impactRange": "12–18% cooling & phantom plug-load drop immediately",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "fast-payback",
    "low-upkeep",
    "balanced"
   ],
   "govObjectives": [
    "mission-life",
    "green-campus-nep"
   ],
   "govTag": "BEE 24°C Advisory · Mission LiFE",
   "schemeNote": "Directly implements BEE's national 24°C default AC temperature advisory (6% saved per °C).",
   "addresses": "Overcooled offices at 18–20°C plus printers, water dispensers, and lab PCs idling overnight.",
   "assumes": "Administrative backing to lock remotes or schedule Wi-Fi smart plugs on heavy appliances.",
   "tradeoff": "Requires brief occupant onboarding to prevent manual override during peak May heat.",
   "nextStep": "Set all split ACs to 24–25°C paired with ceiling fans and add timer plugs on dispensers.",
   "keywords": [
    "ac",
    "air conditioning",
    "standby",
    "bill",
    "lights",
    "energy"
   ]
  },
  {
   "id": "energy-bldc-led-retrofit",
   "domain": "energy",
   "title": "BLDC 28W ceiling fan & T5/LED luminaire retrofit",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹32k–₹90k",
   "impactRange": "55–65% lower fan wattage; 10–16 month payback",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "rural"
   ],
   "priorities": [
    "fast-payback",
    "balanced",
    "low-upkeep"
   ],
   "govObjectives": [
    "solar-netzero",
    "mission-life"
   ],
   "govTag": "BEE 5-Star · UJALA Alignment",
   "schemeNote": "Bulk procurement through EESL / GeM lowers per-unit BLDC cost by 20–30%.",
   "addresses": "Ageing 75W induction ceiling fans and magnetic-ballast tube lights running 10+ hours/day.",
   "assumes": "Existing wiring handles direct fixture swap without panel upgrades.",
   "tradeoff": "Upfront purchase cost is higher than standard fans despite rapid payback.",
   "nextStep": "Count fans running >8 hrs/day (libraries, hostels, offices) and replace highest-duty zones first.",
   "keywords": [
    "fan",
    "fans",
    "led",
    "lights",
    "bill",
    "energy",
    "tariff"
   ]
  },
  {
   "id": "energy-solar-water-heater",
   "domain": "energy",
   "title": "Pressurised ETC solar water heating for hostels/canteens",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹55k–₹98k",
   "impactRange": "60–75% cut in electric geyser & LPG pre-heating bills",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential",
    "rural"
   ],
   "priorities": [
    "fast-payback",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "MNRE · Solar Thermal",
   "schemeNote": "Qualifies for accelerated depreciation (commercial) and GRIHA renewable thermal points.",
   "addresses": "Morning electric geyser peak demand spikes across hostels and kitchen washing lines.",
   "assumes": "Shadow-free roof patch (12–20 m²) and insulated hot-water riser plumbing.",
   "tradeoff": "Output dips on multi-day monsoon overcast spells; needs backup thermostat relay.",
   "nextStep": "Size tank capacity at 25 L per hostel resident and check roof slab load clearance.",
   "keywords": [
    "solar",
    "water heater",
    "geyser",
    "hostel",
    "electricity",
    "bill"
   ]
  },
  {
   "id": "energy-rooftop-solar-pv",
   "domain": "energy",
   "title": "Grid-tied rooftop solar PV (5–50 kWp) with net metering",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹2.5L–₹22L (or ₹0 upfront via RESCO PPA)",
   "impactRange": "40–70% daytime grid electricity & Scope-2 carbon cut",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "moderate",
   "spaceNeeded": "ample",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "industrial"
   ],
   "priorities": [
    "max-impact",
    "policy-grant",
    "balanced"
   ],
   "govObjectives": [
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "PM Surya Ghar / National Solar Mission",
   "schemeNote": "Up to ₹78,000 subsidy for residential under PM Surya Ghar; RESCO OPEX zero-CAPEX option for institutions.",
   "addresses": "High daytime commercial/institutional tariffs and heavy coal-grid carbon footprint.",
   "assumes": "Shadow-free RCC roof (~10 m² per kWp) and DISCOM net-metering approval (4–8 weeks).",
   "tradeoff": "Requires monthly panel washing in dusty climates and DISCOM interconnection paperwork.",
   "nextStep": "Review 12 months of electricity bills to size kWp within 80% of sanctioned contract demand.",
   "keywords": [
    "solar",
    "roof",
    "electricity",
    "tariff",
    "net zero",
    "bill",
    "power"
   ]
  },
  {
   "id": "energy-vfd-industrial",
   "domain": "energy",
   "title": "Variable Frequency Drives (VFDs) & power-factor correction",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.4L–₹5.5L",
   "impactRange": "20–35% motor/chiller power cut + zero PF penalty",
   "budgetTier": "1l-plus",
   "timelineTier": "months",
   "upkeepTier": "dedicated",
   "spaceNeeded": "none",
   "settings": [
    "industrial",
    "campus",
    "urban-office"
   ],
   "priorities": [
    "fast-payback",
    "max-impact"
   ],
   "govObjectives": [
    "solar-netzero"
   ],
   "govTag": "BEE PAT · Industrial Efficiency",
   "schemeNote": "Supported under BEE SME Energy Efficiency & SIDBI green-machinery concessional loans.",
   "addresses": "Fixed-speed pumps, blowers, compressors, and chillers wasting power at partial loads.",
   "assumes": "3-phase motor loads ≥7.5 HP operating >10 hrs/day with qualified electrical maintenance staff.",
   "tradeoff": "Needs harmonic filtering and trained technician commissioning.",
   "nextStep": "Run a 7-day power-quality logger on main LT panel to pinpoint top variable-load motors.",
   "keywords": [
    "industrial",
    "motor",
    "chiller",
    "power",
    "tariff",
    "factory",
    "electricity"
   ]
  },
  {
   "id": "waste-3bin-segregation",
   "domain": "waste",
   "title": "Colour-coded 3-stream stations & canteen plate-audit",
   "kind": "QUICK WIN",
   "costRange": "₹10k–₹24k",
   "impactRange": "50–70% cleaner recyclable stream within 3 weeks",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "low-upkeep"
   ],
   "govObjectives": [
    "swachh-bharat",
    "mission-life"
   ],
   "govTag": "Swachh Bharat 2.0 · Source Segregation",
   "schemeNote": "Mandatory baseline under Solid Waste Management Rules 2016 for all institutional premises.",
   "addresses": "Wet food contaminating clean paper, PET, and cardboard so everything goes to landfill.",
   "assumes": "Housekeeping staff trained not to remix sorted bags inside the final collection trolley.",
   "tradeoff": "Fails quickly without visual icon signage and separate final hauling bags.",
   "nextStep": "Replace paired generic bins with Green (Wet) + Blue (Dry) + Red (Reject) clusters at top 8 hotspots.",
   "keywords": [
    "waste",
    "bin",
    "bins",
    "mixed",
    "segregation",
    "canteen",
    "plastic",
    "paper"
   ]
  },
  {
   "id": "waste-reusable-cutlery",
   "domain": "waste",
   "title": "Steel-cup deposit loop & single-use plastic phase-out",
   "kind": "QUICK WIN",
   "costRange": "₹12k–₹25k",
   "impactRange": "80–95% cut in disposable cup & foam plate volume",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "moderate",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "low-upkeep",
    "fast-payback",
    "policy-grant"
   ],
   "govObjectives": [
    "mission-life",
    "swachh-bharat"
   ],
   "govTag": "Mission LiFE · Say No to SUP",
   "schemeNote": "Enforces MoEFCC Single-Use Plastic (SUP) ban notification and UGC plastic-free campus norms.",
   "addresses": "Thousands of wax-lined paper cups and plastic spoons discarded daily around tea stalls.",
   "assumes": "Canteen vendor agreement to wash steel tumblers with a ₹10–₹20 refundable token.",
   "tradeoff": "Adds minor dishwashing load and initial cup inventory loss if deposit isn't enforced.",
   "nextStep": "Procure 400 stackable stainless steel tumblers and stipulate zero disposables in canteen tender.",
   "keywords": [
    "plastic",
    "cups",
    "canteen",
    "packaging",
    "waste",
    "disposable"
   ]
  },
  {
   "id": "waste-aerobic-compost",
   "domain": "waste",
   "title": "Modular aerobic twin-drum / terracotta composter bays",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹35k–₹95k",
   "impactRange": "30–120 kg/day wet food waste turned into rich garden manure",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential",
    "rural"
   ],
   "priorities": [
    "balanced",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "swachh-bharat",
    "green-campus-nep"
   ],
   "govTag": "Swachh Bharat · Bulk Waste Generator",
   "schemeNote": "Satisfies SWM Rules 2016 onsite wet-waste processing mandate (>100 kg/day bulk generators).",
   "addresses": "Smelly wet kitchen waste hauled to distant landfills generating methane.",
   "assumes": "Shaded 15–25 m² bay, daily dry leaf/cocopeat browns supply, and 20 min/day turning.",
   "tradeoff": "Produces odour or pests if meat/oily waste is added without carbon-rich browns.",
   "nextStep": "Weigh 7 days of canteen wet waste to size drum count and stock dry shredded leaves.",
   "keywords": [
    "compost",
    "food waste",
    "canteen",
    "organic",
    "wet waste",
    "landfill"
   ]
  },
  {
   "id": "waste-mrf-ewaste",
   "domain": "waste",
   "title": "Authorised dry-waste MRF & PRO e-waste buyback hub",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹28k–₹70k",
   "impactRange": "85%+ dry plastic, cardboard & IT scrap diverted with revenue",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "urban-office",
    "industrial"
   ],
   "priorities": [
    "policy-grant",
    "balanced",
    "fast-payback"
   ],
   "govObjectives": [
    "swachh-bharat",
    "green-campus-nep"
   ],
   "govTag": "E-Waste Rules 2022 · EPR Compliance",
   "schemeNote": "Generates Form-6 / EPR recycling certificates required for CPCB and NAAC audits.",
   "addresses": "Dead batteries, lab electronics, cardboard, and multi-layer plastics stockpiling in storerooms.",
   "assumes": "Lockable 20 m² dry sorting shed and tie-up with a CPCB-registered recycler.",
   "tradeoff": "Multi-layer chip wrappers still carry low scrap resale value and need cement-kiln co-processing.",
   "nextStep": "Sign an annual lifting MoU with a local CPCB-authorised recycler and weigh monthly dispatches.",
   "keywords": [
    "recycle",
    "e-waste",
    "paper",
    "cardboard",
    "scrap",
    "waste",
    "mrf"
   ]
  },
  {
   "id": "waste-biogas-plant",
   "domain": "waste",
   "title": "Fixed-dome / prefabricated canteen biogas digester (GOBARdhan)",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹2.5L–₹8L",
   "impactRange": "100–300 kg/day kitchen waste -> 1–3 LPG cylinders/day saved",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "dedicated",
   "spaceNeeded": "ample",
   "settings": [
    "campus",
    "rural",
    "industrial"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "swachh-bharat",
    "solar-netzero"
   ],
   "govTag": "GOBARdhan · Waste-to-Energy",
   "schemeNote": "Eligible for MNRE Biogas Programme CFA & GOBARdhan district convergence grants.",
   "addresses": "Heavy mess/canteen organic waste plus recurring commercial LPG cylinder expenses.",
   "assumes": "Consistent >80 kg/day cooked food/dung feedstock, 40 m² space near kitchen, and trained operator.",
   "tradeoff": "Digester bacteria crash if acidic citrus or chemical cleaners enter the inlet.",
   "nextStep": "Audit daily mess waste stability across vacation periods before sizing digester volume.",
   "keywords": [
    "biogas",
    "canteen",
    "food waste",
    "lpg",
    "rural",
    "waste",
    "gobardhan"
   ]
  },
  {
   "id": "bio-native-pollinator",
   "domain": "biodiversity",
   "title": "Native drought-hardy pollinator beds & mulch borders",
   "kind": "QUICK WIN",
   "costRange": "₹8k–₹22k",
   "impactRange": "3× pollinator diversity & 60% less lawn irrigation",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential",
    "rural",
    "urban-office"
   ],
   "priorities": [
    "low-upkeep",
    "balanced",
    "policy-grant"
   ],
   "govObjectives": [
    "green-campus-nep",
    "mission-life"
   ],
   "govTag": "Green Campus · Native Flora",
   "schemeNote": "State forest nurseries supply native saplings at ₹5–₹25 each under Van Mahotsav.",
   "addresses": "Thirsty ornamental lawns and bare perimeter strips offering zero shade or insect habitat.",
   "assumes": "Local species selection (Neem, Pongamia, Kadamba, Milkweed, Hibiscus) planted pre-monsoon.",
   "tradeoff": "Takes 1–2 seasons to look lush compared to instant turf rolls.",
   "nextStep": "Replace 20% of manicured grass edges with native shrubs and fallen-leaf mulch rings.",
   "keywords": [
    "bare",
    "garden",
    "trees",
    "biodiversity",
    "pollinator",
    "lawn",
    "native"
   ]
  },
  {
   "id": "bio-shade-corridor",
   "domain": "biodiversity",
   "title": "Walkway shade-canopy avenues & rainwater tree pits",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹35k–₹85k",
   "impactRange": "3–5°C cooler pedestrian paths + stormwater absorption",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential",
    "urban-office"
   ],
   "priorities": [
    "balanced",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "green-campus-nep",
    "ncap-clean-air"
   ],
   "govTag": "Nagar Van · Urban Cooling",
   "schemeNote": "Aligned with MoEFCC Nagar Van Yojana and municipal heat-action plans.",
   "addresses": "Unshaded concrete walkways radiating heat and discouraging walking between buildings.",
   "assumes": "Tree guards, 2-year drip/watering commitment, and clearance from underground cables.",
   "tradeoff": "Full canopy shade takes 3–4 years; sapling survival drops sharply without summer watering.",
   "nextStep": "Plant 8-foot nursery-grown native shade trees along west-facing footpaths before July.",
   "keywords": [
    "shade",
    "bare",
    "heat",
    "campus",
    "trees",
    "canopy",
    "courtyard"
   ]
  },
  {
   "id": "bio-miyawaki-microforest",
   "domain": "biodiversity",
   "title": "High-density native Miyawaki micro-forest & wetland pocket",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.8L–₹6L",
   "impactRange": "10× faster multi-tier native canopy & carbon sink in 3 yrs",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "moderate",
   "spaceNeeded": "ample",
   "settings": [
    "campus",
    "rural",
    "industrial",
    "residential"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "green-campus-nep",
    "ncap-clean-air"
   ],
   "govTag": "CAMPA / Nagar Van · Carbon Sink",
   "schemeNote": "Frequently co-funded via corporate CSR and state CAMPA / Nagar Van greening grants.",
   "addresses": "Degraded unused plots, boundary dust corridors, and severe biodiversity loss.",
   "assumes": "At least 300 m² sunny open plot, deep soil enrichment with biomass, and 24-month weeding.",
   "tradeoff": "High upfront soil-prep cost and dense sapling procurement (3–4 plants/m²).",
   "nextStep": "Survey native climax forest species within 30 km and prepare soil with compost + rice husk.",
   "keywords": [
    "miyawaki",
    "forest",
    "biodiversity",
    "bare",
    "carbon",
    "trees"
   ]
  },
  {
   "id": "air-dust-suppression",
   "domain": "air",
   "title": "Permeable gravel paving, wet sweeping & zero-burn protocol",
   "kind": "QUICK WIN",
   "costRange": "₹8k–₹22k",
   "impactRange": "30–45% drop in local roadside PM10 resuspension",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "rural"
   ],
   "priorities": [
    "fast-payback",
    "low-upkeep",
    "policy-grant"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "swachh-bharat"
   ],
   "govTag": "NCAP · GRAP Dust Control",
   "schemeNote": "Directly satisfies CPCB / GRAP anti-dust and zero-leaf-burning directives.",
   "addresses": "Dry broom sweeping kicking up fine dust and gardeners burning fallen dry leaves.",
   "assumes": "Leaf-mulching pits available so grounds staff stop open burning immediately.",
   "tradeoff": "Addresses local dust resuspension but does not filter regional city smog.",
   "nextStep": "Ban dry leaf burning, gravel muddy parking shoulders, and switch to damp/vacuum sweeping.",
   "keywords": [
    "dust",
    "air",
    "pm10",
    "burning",
    "smog",
    "pollution",
    "road"
   ]
  },
  {
   "id": "air-aqi-shelterbelt",
   "domain": "air",
   "title": "Multi-tier dust-trapping green belt & live AQI display",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹40k–₹95k",
   "impactRange": "20–35% boundary particulate buffering + public transparency",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "urban-office",
    "industrial",
    "residential"
   ],
   "priorities": [
    "balanced",
    "policy-grant",
    "max-impact"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "green-campus-nep"
   ],
   "govTag": "NCAP · Green Buffer & Monitoring",
   "schemeNote": "Supports CPCB continuous ambient awareness and state pollution board green-belt norms.",
   "addresses": "Highway exhaust and construction particulates drifting directly into classrooms or offices.",
   "assumes": "3–5m perimeter strip for staggered shrubs + broad-leaf native trees and Wi-Fi sensor power.",
   "tradeoff": "Low-cost PM sensors drift after 12–18 months and need periodic calibration.",
   "nextStep": "Plant staggered Bougainvillea/Nerium + Ashoka/Neem rows along upwind boundary road.",
   "keywords": [
    "air",
    "aqi",
    "dust",
    "pm2.5",
    "highway",
    "fumes",
    "shelterbelt"
   ]
  },
  {
   "id": "air-dg-retrofit-solar",
   "domain": "air",
   "title": "RECD emission retrofit or battery-solar backup replacing DG sets",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹2.2L–₹9L",
   "impactRange": "70–95% cut in diesel soot (PM2.5), NOx & generator noise",
   "budgetTier": "1l-plus",
   "timelineTier": "months",
   "upkeepTier": "dedicated",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "urban-office",
    "industrial",
    "residential"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "solar-netzero"
   ],
   "govTag": "CPCB CAQM · DG Emission Norm",
   "schemeNote": "Meets CAQM/CPCB mandatory RECD / dual-fuel / clean-backup rules for DG sets ≥125 kVA.",
   "addresses": "Black diesel exhaust plumes and high per-unit fuel cost during grid power cuts.",
   "assumes": "Known backup outage duration (typically 1–3 hrs) to size LFP battery inverter vs RECD.",
   "tradeoff": "High upfront battery or RECD cost; pays back fastest where grid outages exceed 4 hrs/week.",
   "nextStep": "Log 60 days of DG runtime & diesel spend to compare LFP hybrid inverter vs RECD retrofit.",
   "keywords": [
    "diesel",
    "generator",
    "dg",
    "fumes",
    "exhaust",
    "air",
    "emissions"
   ]
  },
  {
   "id": "cool-reflective-roof",
   "domain": "cooling",
   "title": "High-SRI solar reflective cool-roof white coating",
   "kind": "QUICK WIN",
   "costRange": "₹12k–₹24k (per 100 m²)",
   "impactRange": "3–5°C cooler top-floor rooms & 15–22% less AC load",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential",
    "industrial"
   ],
   "priorities": [
    "fast-payback",
    "low-upkeep",
    "balanced"
   ],
   "govObjectives": [
    "mission-life",
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "India Cooling Action Plan (ICAP)",
   "schemeNote": "Core passive cooling intervention promoted under MoEFCC ICAP & municipal heat action plans.",
   "addresses": "Bare concrete roofs absorbing intense summer sun and radiating heat into rooms until midnight.",
   "assumes": "Sound waterproofed roof surface cleaned thoroughly before applying elastomeric SRI >100 coat.",
   "tradeoff": "Needs annual roof wash and recoat every 4–5 years to preserve solar reflectance.",
   "nextStep": "Prioritise top-floor classrooms/hostel roofs facing unshaded afternoon sun.",
   "keywords": [
    "heat",
    "hot",
    "roof",
    "cooling",
    "summer",
    "ac",
    "concrete",
    "urban heat"
   ]
  },
  {
   "id": "cool-shading-films",
   "domain": "cooling",
   "title": "External louvres, bamboo blinds & spectrally selective glazing film",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹30k–₹85k",
   "impactRange": "25–40% cut in west/south window solar heat gain",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "balanced",
    "fast-payback",
    "low-upkeep"
   ],
   "govObjectives": [
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "ECBC / Eco-Niwas Samhita",
   "schemeNote": "Aligns with BEE Energy Conservation Building Code (ECBC) envelope heat-gain benchmarks.",
   "addresses": "Unshaded glass facades forcing ACs to run at full compressor load all afternoon.",
   "assumes": "Exterior mounting clearance on south/west facades or clean interior glass for low-e films.",
   "tradeoff": "Slightly lowers winter passive warmth; external shading beats interior curtains every time.",
   "nextStep": "Map west-facing glass bays that overheat after 1 PM and fit external overhang louvres.",
   "keywords": [
    "glare",
    "window",
    "heat",
    "ac",
    "cooling",
    "building",
    "hvac"
   ]
  },
  {
   "id": "cool-evaporative-vent",
   "domain": "cooling",
   "title": "Indirect evaporative pre-cooling & roof-pergola shade garden",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.5L–₹5.5L",
   "impactRange": "45–60% lower peak cooling power in dry/semi-arid climates",
   "budgetTier": "1l-plus",
   "timelineTier": "months",
   "upkeepTier": "dedicated",
   "spaceNeeded": "ample",
   "settings": [
    "campus",
    "industrial",
    "urban-office"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "ICAP · Low-Energy Cooling",
   "schemeNote": "Recognised under GRIHA & IGBC for cutting high-GWP refrigerant chiller demand.",
   "addresses": "Huge mechanical HVAC bills in large dining halls, workshops, or auditoriums.",
   "assumes": "Non-coastal dry/composite climate (relative humidity <65% in peak summer) and treated water.",
   "tradeoff": "Less effective during humid coastal monsoons; pads require seasonal cleaning.",
   "nextStep": "Check local wet-bulb temperature profile and pilot one indirect evaporative unit on canteen hall.",
   "keywords": [
    "hvac",
    "chiller",
    "cooling",
    "heat",
    "summer",
    "building"
   ]
  },
  {
   "id": "mob-cycle-walk-zone",
   "domain": "mobility",
   "title": "Vehicle-free core zones, shaded cycle racks & shared bike pool",
   "kind": "QUICK WIN",
   "costRange": "₹12k–₹24k",
   "impactRange": "30–50% drop in internal short petrol scooter trips",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "residential"
   ],
   "priorities": [
    "fast-payback",
    "low-upkeep",
    "balanced"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "mission-life",
    "green-campus-nep"
   ],
   "govTag": "Mission LiFE · Active Mobility",
   "schemeNote": "Directly supports MoHUA Cycles4Change and NAAC green-mobility scoring.",
   "addresses": "Short <1.5 km internal scooter/car trips creating congestion, horn noise, and tailpipe smog.",
   "assumes": "Perimeter parking slots exist at entry gates with safe pedestrian crossings.",
   "tradeoff": "Needs clear exemptions for accessibility vehicles, deliveries, and emergencies.",
   "nextStep": "Designate central academic/residential lanes pedestrian-only and install 25 covered bike stands.",
   "keywords": [
    "cycle",
    "bicycle",
    "scooter",
    "traffic",
    "parking",
    "commute",
    "mobility"
   ]
  },
  {
   "id": "mob-ev-charging",
   "domain": "mobility",
   "title": "Smart 3.3kW/7.4kW EV 2-wheeler & car charging bays",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹35k–₹95k",
   "impactRange": "Enables 20–40 daily EV commuters & cuts tailpipe CO2",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "minimal",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "urban-office",
    "residential"
   ],
   "priorities": [
    "balanced",
    "policy-grant",
    "low-upkeep"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "solar-netzero"
   ],
   "govTag": "PM E-DRIVE · EV Infrastructure",
   "schemeNote": "State EV policies offer preferential EV charging tariffs and capital subsidies on public bays.",
   "addresses": "Commuters hesitating to switch to electric 2-wheelers or cars due to workplace charging anxiety.",
   "assumes": "Spare 15–30 kW sanctioned load near parking bay and UPI/RFID metered sockets.",
   "tradeoff": "Low immediate emissions drop until staff/resident EV adoption ramps up over 6–18 months.",
   "nextStep": "Install 6 Bharat AC-001 / 16A smart sockets in covered two-wheeler parking first.",
   "keywords": [
    "ev",
    "charging",
    "scooter",
    "car",
    "commute",
    "vehicle",
    "mobility"
   ]
  },
  {
   "id": "mob-electric-shuttle",
   "domain": "mobility",
   "title": "Solar-charged electric campus shuttle / e-cart fleet",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹3.5L–₹12L",
   "impactRange": "100% zero-tailpipe internal transit + 60% lower fuel OpEx",
   "budgetTier": "1l-plus",
   "timelineTier": "months",
   "upkeepTier": "dedicated",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "industrial",
    "residential"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "ncap-clean-air",
    "solar-netzero",
    "green-campus-nep"
   ],
   "govTag": "PM E-DRIVE · Clean Transit",
   "schemeNote": "Eligible for PM E-DRIVE demand incentives on registered electric commercial passenger vehicles.",
   "addresses": "Diesel vans or dozens of private petrol vehicles ferrying people across large estates.",
   "assumes": "Trained driver roster, scheduled 10-minute loop timetable, and shaded charging bay.",
   "tradeoff": "Battery pack replacement needed at year 4–5 (prefer LFP chemistry for hot Indian summers).",
   "nextStep": "Measure peak gate-to-block ridership and lease/pilot one 8-seater LFP e-shuttle.",
   "keywords": [
    "bus",
    "shuttle",
    "fleet",
    "transport",
    "petrol",
    "ev",
    "mobility"
   ]
  },
  {
   "id": "food-kitchen-drip",
   "domain": "food",
   "title": "Gravity-fed kitchen garden & native millet canteen menu shift",
   "kind": "QUICK WIN",
   "costRange": "₹8k–₹22k",
   "impactRange": "30% lower food-mile footprint & fresh chemical-free greens",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "moderate",
   "spaceNeeded": "limited",
   "settings": [
    "campus",
    "rural",
    "residential"
   ],
   "priorities": [
    "balanced",
    "policy-grant",
    "low-upkeep"
   ],
   "govObjectives": [
    "mission-life",
    "jal-shakti"
   ],
   "govTag": "Shree Anna (Millet) · Mission LiFE",
   "schemeNote": "Aligns with National Millets Mission & water-smart low-irrigation food procurement.",
   "addresses": "Water-intensive canteen menus and zero connection between campus compost and food supply.",
   "assumes": "50 m² sunny patch or terrace raised beds plus a willing gardener or student eco-club.",
   "tradeoff": "Supplies supplementary herbs/greens rather than 100% of bulk staple volume.",
   "nextStep": "Swap 2 lunches/week to locally sourced ragi/jowar/bajra and feed compost to herb beds.",
   "keywords": [
    "food",
    "millet",
    "kitchen garden",
    "organic",
    "farm",
    "canteen"
   ]
  },
  {
   "id": "food-soil-moisture-drip",
   "domain": "food",
   "title": "Soil-moisture tensiometers & mulched precision drip irrigation",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹28k–₹80k",
   "impactRange": "40–55% less groundwater pumped + 15–25% better crop yield",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "ample",
   "settings": [
    "rural",
    "campus"
   ],
   "priorities": [
    "fast-payback",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "jal-shakti",
    "mission-life"
   ],
   "govTag": "PMKSY · Per Drop More Crop",
   "schemeNote": "Up to 55% capital subsidy for small & marginal farmers under PM Krishi Sinchayee Yojana.",
   "addresses": "Over-irrigated fields losing half their borewell water to surface evaporation and runoff.",
   "assumes": "Pressurised water source (overhead tank or 2HP+ pump) and inline disc filter.",
   "tradeoff": "Drip emitters clog without periodic acid/screen flushing in high-mineral groundwater.",
   "nextStep": "Pair a ₹3k soil-moisture meter with mulched inline drip across the highest-draw 1-acre block.",
   "keywords": [
    "irrigation",
    "drip",
    "farm",
    "farming",
    "crop",
    "borewell",
    "rural",
    "agri"
   ]
  },
  {
   "id": "soil-contour-trenches",
   "domain": "soil",
   "title": "Contour bunds, percolation swales & vetiver slope stabilisation",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹30k–₹95k",
   "impactRange": "60–80% slower topsoil erosion & higher seasonal soil moisture",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "minimal",
   "spaceNeeded": "ample",
   "settings": [
    "rural",
    "campus"
   ],
   "priorities": [
    "low-upkeep",
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "jal-shakti",
    "green-campus-nep"
   ],
   "govTag": "MGNREGA / Watershed Development",
   "schemeNote": "Eligible for convergence under WDC-PMKSY 2.0 and rural MGNREGA natural-resource works.",
   "addresses": "Heavy monsoon rains stripping fertile topsoil and rushing off barren slopes without soaking in.",
   "assumes": "Mapped land contours (using simple A-frame level) and pre-monsoon earthwork window.",
   "tradeoff": "Requires annual silt clearing after heavy storms for the first two monsoons.",
   "nextStep": "Mark 2m-vertical contour lines on sloping land and plant dense vetiver grass strips along bunds.",
   "keywords": [
    "soil",
    "erosion",
    "runoff",
    "watershed",
    "barren",
    "slope",
    "percolation",
    "rural"
   ]
  },
  {
   "id": "soil-pond-checkdam",
   "domain": "soil",
   "title": "Village/estate farm pond restoration & gabion check-dam",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.8L–₹7.5L",
   "impactRange": "5–25 lakh L seasonal water storage & nearby well revival",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "moderate",
   "spaceNeeded": "ample",
   "settings": [
    "rural",
    "campus"
   ],
   "priorities": [
    "max-impact",
    "policy-grant"
   ],
   "govObjectives": [
    "jal-shakti"
   ],
   "govTag": "Mission Amrit Sarovar · Jal Shakti",
   "schemeNote": "Directly aligned with Mission Amrit Sarovar & state minor-irrigation restoration funds.",
   "addresses": "Silted seasonal ponds and dry summer aquifers in water-stressed blocks.",
   "assumes": "Natural drainage depression, hydrological inflow sizing, and community desilting plan.",
   "tradeoff": "High earthmoving cost; must include spillway design to withstand cloudburst floods.",
   "nextStep": "Survey catchment area and test pond-bed clay permeability before excavation.",
   "keywords": [
    "pond",
    "lake",
    "check dam",
    "watershed",
    "silt",
    "rural",
    "water",
    "soil"
   ]
  },
  {
   "id": "comp-baseline-audit",
   "domain": "compliance",
   "title": "Structured Water-Energy-Waste baseline & NAAC/ESG dashboard",
   "kind": "QUICK WIN",
   "costRange": "₹10k–₹24k",
   "impactRange": "Pinpoints top 20% waste sources & readies audit documentation",
   "budgetTier": "under-25k",
   "timelineTier": "weeks",
   "upkeepTier": "minimal",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "industrial",
    "residential"
   ],
   "priorities": [
    "policy-grant",
    "balanced",
    "fast-payback"
   ],
   "govObjectives": [
    "green-campus-nep",
    "mission-life"
   ],
   "govTag": "NAAC Criterion VII · Green Audit",
   "schemeNote": "Satisfies UGC/NAAC annual Green, Energy, and Environmental audit evidence standards.",
   "addresses": "Fragmented electricity, tanker, and waste bills with no single baseline for grant applications.",
   "assumes": "12 months of utility bills and a designated coordinator compiling monthly readings.",
   "tradeoff": "Diagnostic only — delivers savings only once follow-up fixes are funded.",
   "nextStep": "Compile 12-month kWh, water kL, diesel litres, and waste kg into one monthly log.",
   "keywords": [
    "audit",
    "naac",
    "esg",
    "compliance",
    "carbon",
    "report",
    "subsidy",
    "policy"
   ]
  },
  {
   "id": "comp-iso-griha",
   "domain": "compliance",
   "title": "Certified BEE energy audit & GRIHA / IGBC existing-building rating",
   "kind": "SYSTEM UPGRADE",
   "costRange": "₹45k–₹98k",
   "impactRange": "15–30% verified utility savings + official green certification",
   "budgetTier": "25k-1l",
   "timelineTier": "months",
   "upkeepTier": "moderate",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "industrial"
   ],
   "priorities": [
    "policy-grant",
    "max-impact",
    "balanced"
   ],
   "govObjectives": [
    "green-campus-nep",
    "solar-netzero"
   ],
   "govTag": "BEE Accredited Audit · GRIHA/IGBC",
   "schemeNote": "Unlocks state FAR/property incentives and institutional sustainability rankings.",
   "addresses": "Need for third-party accredited engineering verification before major capital expenditure.",
   "assumes": "Engagement of a BEE-certified energy auditor and access to electrical panels/drawings.",
   "tradeoff": "Certification fees add administrative overhead on top of physical retrofits.",
   "nextStep": "Request quotes from 3 BEE-accredited auditors with investment-grade payback deliverables.",
   "keywords": [
    "griha",
    "igbc",
    "iso",
    "certification",
    "audit",
    "compliance",
    "net zero"
   ]
  },
  {
   "id": "comp-netzero-roadmap",
   "domain": "compliance",
   "title": "Multi-year Scope 1-2-3 Net Zero & Green Credit programme",
   "kind": "LONG-TERM MOVE",
   "costRange": "₹1.5L–₹5L",
   "impactRange": "40–80% verified carbon intensity cut + tradable Green Credits",
   "budgetTier": "1l-plus",
   "timelineTier": "year-plus",
   "upkeepTier": "dedicated",
   "spaceNeeded": "none",
   "settings": [
    "campus",
    "urban-office",
    "industrial"
   ],
   "priorities": [
    "policy-grant",
    "max-impact"
   ],
   "govObjectives": [
    "solar-netzero",
    "green-campus-nep",
    "mission-life"
   ],
   "govTag": "MoEFCC Green Credit · Net Zero 2070",
   "schemeNote": "Aligns with India's Green Credit Programme (GCP) & BRSR Core ESG reporting standards.",
   "addresses": "Board, regulator, or accreditation mandates requiring audited decarbonisation trajectories.",
   "assumes": "Executive sponsor, multi-year capital budget, and annual GHG inventory verification.",
   "tradeoff": "Requires disciplined multi-department data governance across procurement and facilities.",
   "nextStep": "Establish Scope 1 (diesel/LPG) and Scope 2 (grid power) baseline and register on GCP portal.",
   "keywords": [
    "net zero",
    "carbon",
    "esg",
    "credit",
    "brsr",
    "mandate",
    "policy"
   ]
  }
 ],
 "domains": [
  {
   "id": "water",
   "label": "Water & Hydrology",
   "keywords": [
    "water",
    "tap",
    "taps",
    "leak",
    "drip",
    "dripping",
    "tank",
    "overflow",
    "rain",
    "rainwater",
    "borewell",
    "groundwater",
    "greywater",
    "sewage",
    "stp",
    "flush",
    "plumbing"
   ]
  },
  {
   "id": "energy",
   "label": "Energy & Solar",
   "keywords": [
    "energy",
    "light",
    "lights",
    "electricity",
    "bill",
    "solar",
    "fan",
    "fans",
    "power",
    "kwh",
    "tariff",
    "led",
    "meter",
    "inverter",
    "transformer",
    "diesel",
    "generator"
   ]
  },
  {
   "id": "waste",
   "label": "Waste & Circularity",
   "keywords": [
    "waste",
    "trash",
    "garbage",
    "bin",
    "bins",
    "plastic",
    "compost",
    "canteen",
    "food waste",
    "landfill",
    "recycle",
    "recycling",
    "segregat",
    "biogas",
    "e-waste",
    "paper",
    "packaging"
   ]
  },
  {
   "id": "biodiversity",
   "label": "Biodiversity & Green Cover",
   "keywords": [
    "tree",
    "trees",
    "plant",
    "garden",
    "bare",
    "biodiversity",
    "bird",
    "pollinator",
    "shade",
    "canopy",
    "miyawaki",
    "native",
    "lawn",
    "park",
    "ecology",
    "wildlife",
    "green cover"
   ]
  },
  {
   "id": "air",
   "label": "Air Quality & Emissions",
   "keywords": [
    "air",
    "dust",
    "pm2.5",
    "pm10",
    "smog",
    "smoke",
    "fume",
    "fumes",
    "aqi",
    "pollution",
    "exhaust",
    "ventilation",
    "emission",
    "burning",
    "particulate"
   ]
  },
  {
   "id": "cooling",
   "label": "Thermal Comfort & Buildings",
   "keywords": [
    "heat",
    "hot",
    "cooling",
    "ac",
    "air conditioning",
    "hvac",
    "roof",
    "insulation",
    "glare",
    "thermal",
    "summer",
    "urban heat",
    "building",
    "chiller",
    "vent"
   ]
  },
  {
   "id": "mobility",
   "label": "Mobility & Transport",
   "keywords": [
    "transport",
    "traffic",
    "commute",
    "vehicle",
    "car",
    "scooter",
    "bus",
    "ev",
    "charging",
    "cycle",
    "bicycle",
    "parking",
    "fuel",
    "petrol",
    "fleet",
    "shuttle"
   ]
  },
  {
   "id": "food",
   "label": "Sustainable Food & Agri",
   "keywords": [
    "farm",
    "farming",
    "crop",
    "irrigation",
    "drip irrigation",
    "agriculture",
    "harvest",
    "dairy",
    "livestock",
    "millet",
    "organic",
    "kitchen garden",
    "agri",
    "pesticide"
   ]
  },
  {
   "id": "soil",
   "label": "Soil & Land Restoration",
   "keywords": [
    "soil",
    "erosion",
    "runoff",
    "barren",
    "watershed",
    "check dam",
    "mulch",
    "slope",
    "degraded",
    "wetland",
    "pond",
    "lake",
    "silt",
    "percolation"
   ]
  },
  {
   "id": "compliance",
   "label": "ESG, Audits & Compliance",
   "keywords": [
    "audit",
    "esg",
    "naac",
    "griha",
    "igbc",
    "cpcb",
    "compliance",
    "carbon",
    "net zero",
    "report",
    "certification",
    "iso",
    "credit",
    "policy",
    "mandate",
    "subsidy"
   ]
  }
 ],
 "presets": [
  {
   "label": "Dripping taps & overflow",
   "text": "Dripping hostel taps, overflowing overhead tanks, and rising water tanker bills every summer"
  },
  {
   "label": "Lights & ACs left on",
   "text": "Classroom lights, fans, and ACs left running in empty rooms with high daytime electricity bills"
  },
  {
   "label": "Mixed canteen waste",
   "text": "Unsegregated wet canteen food waste, single-use cups, and dry paper all dumped into mixed bins"
  },
  {
   "label": "Bare hot campus",
   "text": "Bare concrete courtyards and exposed roofs causing intense summer heat with almost no native shade"
  },
  {
   "label": "Road dust & DG fumes",
   "text": "High roadside PM10 dust, diesel generator exhaust fumes, and peak-hour scooter emissions"
  },
  {
   "label": "Rural farm water stress",
   "text": "Depleting borewells, high diesel pump costs, and erratic monsoon runoff on small agricultural plots"
  }
 ],
 "items": [
  {
   "id": "leak-detection",
   "shortCode": "LD",
   "name": "Leak detection & repair sweep",
   "costInr": 15000,
   "waterSavedKLD": 32,
   "upkeepPts": 3,
   "impactScore": 34,
   "govLink": "Jal Shakti · Non-revenue water cut",
   "summary": "Pressure-test hostel risers, replace worn washers, and plug concealed cistern leaks."
  },
  {
   "id": "tap-aerators",
   "shortCode": "TA",
   "name": "Low-flow tap aerator retrofit",
   "costInr": 25000,
   "waterSavedKLD": 28,
   "upkeepPts": 2,
   "impactScore": 30,
   "govLink": "AMRUT 2.0 · Flow efficiency",
   "summary": "Fit 3 L/min brass aerators across 120 washbasins to cut flow 40% without losing rinse feel."
  },
  {
   "id": "awareness-drive",
   "shortCode": "AW",
   "name": "Mission LiFE signage & pledge drive",
   "costInr": 10000,
   "waterSavedKLD": 14,
   "upkeepPts": 2,
   "impactScore": 18,
   "govLink": "Mission LiFE · Behavioural nudges",
   "summary": "Point-of-use water-saving cues, hostel floor meters on noticeboards, and student water stewards."
  },
  {
   "id": "smart-monitoring",
   "shortCode": "SM",
   "name": "IoT tank & flow telemetry",
   "costInr": 40000,
   "waterSavedKLD": 42,
   "upkeepPts": 5,
   "impactScore": 44,
   "govLink": "Jal Jeevan · Digital water audit",
   "summary": "Ultrasonic tank sensors and sub-meters that catch overnight spikes and automate pump cut-offs."
  }
 ],
 "weights": [
  {
   "id": "balanced",
   "label": "Balanced",
   "weights": {
    "waterImpact": 4,
    "costEfficiency": 2,
    "lowUpkeep": 2
   }
  },
  {
   "id": "water",
   "label": "Max water saved",
   "weights": {
    "waterImpact": 5,
    "costEfficiency": 1,
    "lowUpkeep": 1
   }
  },
  {
   "id": "value",
   "label": "Best per rupee",
   "weights": {
    "waterImpact": 2,
    "costEfficiency": 5,
    "lowUpkeep": 1
   }
  },
  {
   "id": "light",
   "label": "Lowest upkeep",
   "weights": {
    "waterImpact": 2,
    "costEfficiency": 1,
    "lowUpkeep": 5
   }
  }
 ]
};
