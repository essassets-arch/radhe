import { RouteType } from "@/lib/routes";

export interface BlogPost {
  id: string;
  slug: string;
  number: string;
  title: string;
  category:
    | "Biomass Gasification"
    | "Tyre & Plastic Pyrolysis"
    | "Industrial Drying"
    | "Energy Transition";
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  accentColor: string;
  relatedTechRoute: Exclude<RouteType, "home" | "about-us" | "awards-achievements" | "blog" | "blog-post">;
  relatedTechLabel: string;
  summary: string;
  keyPoints: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  technicalConclusion: string;
}

export const articlesData: BlogPost[] = [
  {
    id: "biomass-gasification-industrial-heat",
    slug: "biomass-gasification-industrial-heat",
    number: "01",
    title: "Biomass Gasification: Replacing Furnace Oil & Natural Gas in Industrial Heat Applications",
    category: "Biomass Gasification",
    date: "October 8, 2026",
    readTime: "6 min read",
    author: "Radhe Process Engineering Team",
    authorRole: "Renewable Thermal Division",
    coverImage: "/images/gasification-clean-tech.jpg",
    coverAlt: "Modern industrial biomass gasification and clean syngas generation plant",
    accentColor: "#008744",
    relatedTechRoute: "biomass-gasification",
    relatedTechLabel: "Biomass / Coal Gasification",
    summary:
      "How controlled thermochemical gasification converts agricultural residues and domestic coal into clean producer gas, slashing industrial fuel expenses by up to 60% while meeting strict industrial emission limits.",
    keyPoints: [
      "Fuel Cost Displacement: Replaces expensive Light Diesel Oil (LDO), Furnace Oil (FO), and piped Natural Gas (PNG) with economical local biomass.",
      "Uniform Flame Control: Producer gas delivers clean, steady burner firing with automated temperature control.",
      "Carbon-Neutral Cycle: Utilizes renewable agro-residues, wood chips, and briquettes for near-zero net fossil emissions.",
      "Direct Equipment Retrofitting: Connects smoothly to existing industrial boilers, kilns, reverberatory furnaces, and air heaters.",
    ],
    sections: [
      {
        heading: "1. The Thermochemical Transformation",
        body:
          "Gasification converts solid carbonaceous fuel into a combustible gas mixture through four controlled thermal zones: Drying (100°C–200°C to evaporate fuel moisture), Pyrolysis (200°C–500°C to decompose volatile matter into charcoal and condensable gases), Oxidation (800°C–1200°C exothermic reaction supplying reactor heat), and Reduction (600°C–900°C endothermic reaction producing Carbon Monoxide and Hydrogen). The product is producer gas with a net calorific value of 1,000–1,250 kcal/Nm³.",
      },
      {
        heading: "2. Hot Raw Gas vs. Cold Clean Gas Configurations",
        body:
          "Depending on industrial process requirements, Radhe gasifiers are engineered in two configurations: Hot Raw Gas systems preserve sensible gas heat (250°C–350°C) directly to burner nozzles for maximum thermal efficiency in heavy furnaces and kilns. Cold Clean Gas systems integrate multi-stage cyclone separators, venturi scrubbers, and electrostatic precipitators to drop tar and particulate levels below 5 mg/Nm³ for precision applications such as ceramic tunnels, food drying, or internal combustion engines.",
      },
      {
        heading: "3. Payback Economics & Industrial Integration",
        body:
          "For plants consuming 500 kg to 5,000 kg/hr of fuel, gasification projects typically achieve full capital payback within 8 to 14 months. Replacing imported liquid fossil fuels with agricultural residues insulates manufacturers against global commodity price shocks while complying with central pollution control board standards.",
      },
    ],
    technicalConclusion:
      "Successful gasification depends on matching reactor hearth geometry with fuel moisture, particle size consistency, and burner nozzle velocity to prevent flame lift-off or thermal shock.",
  },
  {
    id: "continuous-tyre-pyrolysis-engineering",
    slug: "continuous-tyre-pyrolysis-engineering",
    number: "02",
    title: "Continuous Tyre Pyrolysis: Engineering High-Yield Recovery of Oil, Steel, and Carbon Residue",
    category: "Tyre & Plastic Pyrolysis",
    date: "September 24, 2026",
    readTime: "7 min read",
    author: "R&D Engineering Division",
    authorRole: "Waste-to-Resource Group",
    coverImage: "/images/blog/continuous-tyre-pyrolysis.jpg",
    coverAlt: "Continuous rotary waste tyre pyrolysis plant with stainless steel reactors and condensation towers",
    accentColor: "#F37021",
    relatedTechRoute: "pyrolysis",
    relatedTechLabel: "Tyre & Plastic Pyrolysis",
    summary:
      "An engineering evaluation of continuous rotary pyrolysis versus legacy batch retorts: temperature profiling, mechanical gas sealing, non-condensable syngas recirculation, and product yield optimization.",
    keyPoints: [
      "Continuous In-Feed & Discharge: Removes repeated cooling and reheat cycles, optimizing thermal uptime and metal vessel life.",
      "Airtight Gas Sealing: Prevents atmospheric oxygen ingress, ensuring strict process safety and reproducible oil fractions.",
      "Energy Self-Sufficiency: Non-condensable process syngas is routed back to fire the reactor heating chamber.",
      "Commercial Recoverable Streams: Yields ~45% Pyrolysis Oil, ~35% Carbon Residue, ~15% Steel Scrap, and ~5-10% Syngas.",
    ],
    sections: [
      {
        heading: "1. Reaction Kinetics and Temperature Profiles",
        body:
          "Continuous tyre pyrolysis requires uniform indirect heating within 420°C–480°C. Sub-420°C temperatures yield heavy tar fractions with incomplete devolatilization, whereas excessive temperatures (>520°C) over-crack valuable liquid hydrocarbons into gas. Controlled rotational speed and internal lifting flights ensure homogeneous heat transfer across the rubber crumb bed.",
      },
      {
        heading: "2. Recoverable Stream Management",
        body:
          "A modern tyre recycling plant produces four distinct output streams: Pyrolysis Oil (GCV 9,800–10,200 kcal/kg, directly displacing industrial furnace oil), Carbon-Rich Solid Residue (char suitable for solid fuel or upgrading into recovered carbon black), High-Tensile Scrap Steel (metallurgical remelting feedstock), and Non-Condensable Syngas (recycled internally as process fuel).",
      },
      {
        heading: "3. Operational Safety in Continuous Systems",
        body:
          "Unlike batch retorts requiring frequent manual door opening and exposing hot char to air, continuous plants operate under constant slight negative pressure with interlocked rotary airlocks, nitrogen purge stations, and automated emergency flare loops.",
      },
    ],
    technicalConclusion:
      "Continuous plants require clean tyre shred preparation (20–50 mm crumb), reliable vacuum condensation stages, and water-cooled screw discharge to maintain steady 24/7 operation without reactor coking.",
  },
  {
    id: "rotary-vs-paddle-dryers-biomass",
    slug: "rotary-vs-paddle-dryers-biomass",
    number: "03",
    title: "Rotary Drum vs. Paddle Dryers: Selecting the Right System for High-Moisture Feedstocks",
    category: "Industrial Drying",
    date: "September 12, 2026",
    readTime: "5 min read",
    author: "Thermal Systems Group",
    authorRole: "Equipment Design Department",
    coverImage: "/images/biomass-roots.jpg",
    coverAlt: "Industrial biomass processing, drying, and densified bio-coal briquettes facility",
    accentColor: "#0284C7",
    relatedTechRoute: "drying",
    relatedTechLabel: "Drying Technology",
    summary:
      "Moisture reduction is critical prior to gasification, briquetting, and combustion. Here is how co-current airflow, indirect paddle heating, and residence times govern drying efficiency.",
    keyPoints: [
      "Moisture Reduction Demands: Incoming feed moisture of 45-60% must be conditioned to 10-14% for stable downstream conversion.",
      "Co-Current Rotary Drums: Wettest material contacts hottest gas at the inlet for rapid moisture release with low discharge risk.",
      "Indirect Paddle Dryers: Compact footprint and minimal exhaust gas volume, ideal for sludge or sticky materials.",
      "Biomass Briquetting Preparation: Ensures consistent binderless briquetting and pelletizing die performance.",
    ],
    sections: [
      {
        heading: "1. Rotary Drum Dryer Mechanics",
        body:
          "Rotary dryers utilize an inclined revolving cylindrical drum with internal flights. In co-current setups, the hot gas and wet feed travel together, allowing rapid flash evaporation at the inlet while shielding the dry product from overheating near the exit. Rotary drum systems handle high throughputs of non-sticky materials like sawdust, wood chips, and agricultural straws.",
      },
      {
        heading: "2. Indirect Paddle Drying Advantages",
        body:
          "Paddle dryers transfer heat conductively through hollow rotating paddles supplied with steam or thermal fluid. Because material movement does not rely on massive airflow, paddle dryers generate far less exhaust air, reducing the size of cyclones, scrubbers, and bag filters, making them ideal where plant floor space or emissions limits are tight.",
      },
      {
        heading: "3. Feedstock Moisture and Densification",
        body:
          "In biomass briquetting and pelleting lines, excess moisture (>15%) creates internal steam pockets causing briquettes to disintegrate, while sub-8% moisture creates excessive friction and die wear. Dedicated industrial drying stabilizes inlet moisture within ±1.5% tolerance.",
      },
    ],
    technicalConclusion:
      "System selection must be guided by feedstock stickiness, particle size distribution, available thermal energy (waste flue gas or steam), and dust safety management.",
  },
  {
    id: "recovered-carbon-black-rcb-upgrading",
    slug: "recovered-carbon-black-rcb-upgrading",
    number: "04",
    title: "From Pyrolysis Char to Recovered Carbon Black (rCB): Processing, Standards, and Industrial Usage",
    category: "Tyre & Plastic Pyrolysis",
    date: "August 29, 2026",
    readTime: "7 min read",
    author: "Materials Science Lab",
    authorRole: "Carbon Materials Research",
    coverImage: "/images/blog/recovered-carbon-black-rcb.jpg",
    coverAlt: "Refined recovered carbon black (rCB) micro-pellets and micronized carbon powder in stainless steel laboratory tray",
    accentColor: "#F37021",
    relatedTechRoute: "pyrolysis",
    relatedTechLabel: "Tyre & Plastic Pyrolysis",
    summary:
      "Raw carbon residue from tyre pyrolysis cannot immediately replace virgin carbon black (vCB). We outline de-ashing, jet milling, pelletizing, and ASTM D36 testing standards.",
    keyPoints: [
      "Raw Char vs. Commercial rCB: Raw char contains ash and coarse grit; qualified rCB requires grinding below 10 microns.",
      "ASTM D36 Qualification: Standard testing for surface area (NSA/BET), ash content, volatile matter, and sieve residue.",
      "Circular Rubber Compounding: Replaces semi-reinforcing virgin carbon blacks (N550, N660) in industrial rubber products.",
      "Decarbonization Benefit: Lowers product carbon footprint by more than 80% compared to petroleum-derived furnace black.",
    ],
    sections: [
      {
        heading: "1. Refining Crude Pyrolysis Carbon",
        body:
          "Crude tyre char discharged from pyrolysis contains 80–85% carbon and 12–15% mineral ash (zinc, silicon, sulfur from vulcanization). To convert this crude material into commercial rCB, the char must undergo de-ironing, classification, fluid-energy jet milling to reduce particle size to d90 < 10 µm, and wet pelletizing to prevent airborne dust.",
      },
      {
        heading: "2. Industrial Applications for Refined rCB",
        body:
          "Qualified rCB is widely used in automotive weather seals, conveyor belts, dock fenders, hoses, footwear outsoles, and masterbatches. When formulated correctly, rCB provides equivalent tensile strength, abrasion resistance, and UV stability at a lower raw material cost.",
      },
      {
        heading: "3. Value Addition & Market Growth",
        body:
          "While crude char is sold as low-grade solid fuel, certified rCB pellets sell at a substantial commercial premium, transforming tyre recycling facilities into high-margin advanced materials producers.",
      },
    ],
    technicalConclusion:
      "Tyre recycling operators should invest in laboratory characterization and precision micronization to meet tire and rubber manufacturer specification sheets.",
  },
  {
    id: "captive-syngas-power-generation",
    slug: "captive-syngas-power-generation",
    number: "05",
    title: "Captive Clean Electricity: Coupling Biomass Gasifiers with Low-BTU Gas Engines",
    category: "Energy Transition",
    date: "August 15, 2026",
    readTime: "6 min read",
    author: "Power Systems Division",
    authorRole: "Captive Energy Department",
    coverImage: "/images/tech/power.jpg",
    coverAlt: "Industrial electrical power generation and grid transmission infrastructure at sunset",
    accentColor: "#0284C7",
    relatedTechRoute: "power-generation",
    relatedTechLabel: "Power Generation (Gas to Engine)",
    summary:
      "Operating industrial spark-ignition gas engines on low-calorific producer gas requires rigorous tar scrubbing, cooling, and electronic air-fuel ratio control.",
    keyPoints: [
      "100% Syngas Firing: Spark-ignition engines modified to run exclusively on producer gas without diesel pilot injection.",
      "Rigorous Gas Conditioning: Tar and particulate levels stripped below 5 mg/Nm³; gas cooled below 35°C.",
      "Baseload Independence: Provides dispatchable 24/7 industrial electricity independent of grid tariffs or power outages.",
      "Combined Heat & Power (CHP): Recovers engine jacket and exhaust heat for industrial drying or process hot water.",
    ],
    sections: [
      {
        heading: "1. Adapting Gas Engines to Producer Gas",
        body:
          "Producer gas has a lower flame speed and energy density compared to natural gas. Engine configurations require modified compression ratios (11:1–12.5:1), advanced ignition timing (30°–35° BTDC), and specialized air-to-gas mixing carburetors to maintain stable combustion under varying electrical loads.",
      },
      {
        heading: "2. Tar and Moisture Stripping Trains",
        body:
          "To safeguard engine intake valves and prevent lube oil contamination, the syngas must pass through wet venturi scrubbers, centrifugal mist eliminators, and chilled coalescers. This clean fuel train ensures that engine maintenance intervals match standard commercial expectations.",
      },
      {
        heading: "3. Combined Heat and Power (CHP) Efficiency",
        body:
          "Extracting thermal energy from 450°C engine exhaust via a heat exchanger raises overall plant efficiency from ~28% electrical to over 75% total energy utilization, supplying free hot air for drying or factory heating.",
      },
    ],
    technicalConclusion:
      "Captive biomass gasification power plants provide dependable baseload energy for remote industrial sites and agro-processing facilities.",
  },
  {
    id: "heat-pipe-waste-heat-recovery",
    slug: "heat-pipe-waste-heat-recovery",
    number: "06",
    title: "Heat Pipe Exchangers: Superconducting Thermal Reclamation in Harsh Flue Streams",
    category: "Energy Transition",
    date: "July 30, 2026",
    readTime: "5 min read",
    author: "Thermal Reclamation Division",
    authorRole: "Heat Exchanger Engineering",
    coverImage: "/images/tech/hot-air.jpg",
    coverAlt: "Heavy industrial thermal energy and waste heat recovery system installed on-site",
    accentColor: "#008744",
    relatedTechRoute: "waste-heat-recovery",
    relatedTechLabel: "Waste Heat Recovery (Heat Pipe)",
    summary:
      "Recovering waste heat from high-temperature kilns, furnaces, and boiler exhaust without cross-contamination or aggressive thermal stress using two-phase closed thermosyphons.",
    keyPoints: [
      "Two-Phase Thermosyphon Action: High-speed latent heat transfer without circulating mechanical pumps.",
      "Zero Cross-Contamination: Solid divider plate strictly separates corrosive flue gas from clean process air.",
      "Independent Tube Integrity: A single tube puncture does not leak or disable the rest of the exchanger.",
      "Fuel Efficiency Increase: Every 20°C drop in flue stack temperature recovers approximately 1% in boiler fuel efficiency.",
    ],
    sections: [
      {
        heading: "1. The Physics of Heat Pipe Heat Exchangers",
        body:
          "Each individual heat pipe is a sealed vacuum tube containing a working fluid. When hot flue gas flows over the evaporator end, fluid boils and vapor travels rapidly to the condenser end, transferring heat to fresh combustion air or water. The fluid condenses and returns passively, achieving thermal conductance far exceeding solid metal rods.",
      },
      {
        heading: "2. Combustion Air Preheating",
        body:
          "Preheating combustion air to 120°C–180°C using waste stack heat reduces the fuel needed to reach flame temperatures inside industrial boilers, hot air generators, and metallurgical furnaces, resulting in immediate recurring fuel savings.",
      },
      {
        heading: "3. Resistance to Particulate Fouling & Corrosion",
        body:
          "Because heat pipe metal temperatures can be designed above the acid dew point of sulfur-bearing flue gases, cold-end acid corrosion is prevented. Removable inspection covers allow rapid cleaning of tube exteriors during plant turnarounds.",
      },
    ],
    technicalConclusion:
      "Heat pipe exchangers offer rapid payback and long service lives in high-dust industrial exhausts where conventional shell-and-tube exchangers fail prematurely.",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return articlesData.find((a) => a.slug === slug || a.id === slug);
}
