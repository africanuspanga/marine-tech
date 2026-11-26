import type { Commodity } from "./types";

// Specifications and origins are from the company profile. They are indicative
// and agreed for each contract.

export const commodities: Commodity[] = [
  {
    slug: "cashew-nuts",
    name: "Cashew Nuts",
    short: "Raw in-shell cashew from southern and coastal Tanzania, shipped mainly through Mtwara.",
    metaDescription:
      "Buy raw cashew nuts (RCN) from Tanzania. In-shell cashew from Mtwara, Lindi, Ruvuma and Pwani, KOR 46–52 lbs, shipped through Mtwara Port.",
    heroImage: "cashew-apple",
    heroAlt: "A ripe red cashew apple with its nut hanging on the tree",
    cardImage: "cashew-kernels",
    cardAlt: "Cashew nut kernels piled together",
    secondImage: "warehouse-team",
    secondAlt: "Two Marinetech staff holding cashew nuts in front of stacked bags",
    lead: "Tanzania is one of Africa's leading cashew producers, known for well-filled nuts with good kernel outturn.",
    intro: [
      "We buy in-shell cashew nuts from the main growing regions of southern and coastal Tanzania, then dry, store and ship them, mainly through Mtwara Port, for processors in Tanzania and abroad.",
    ],
    origins: ["Mtwara", "Lindi", "Ruvuma", "Pwani"],
    port: "Mtwara",
    season: "Oct – Jan",
    packing: "80 kg jute bags",
    specs: [
      { label: "Outturn (KOR)", value: "46 – 52 lbs / 80 kg" },
      { label: "Nut count", value: "180 – 220 nuts / kg" },
      { label: "Moisture", value: "≤ 10%" },
      { label: "Defective nuts", value: "≤ 8%" },
      { label: "Foreign matter", value: "≤ 1%" },
    ],
    harvest: [9, 10, 11, 0],
    shipping: [10, 11, 0, 1, 2],
    accent: "#c4841a",
  },
  {
    slug: "pigeon-peas",
    name: "Pigeon Peas",
    latin: "Cajanus cajan",
    short: "Clean, well-dried, whole peas from the northern, central and southern zones.",
    metaDescription:
      "Buy Tanzanian pigeon peas (Cajanus cajan) for export. Clean, whole peas from Manyara, Arusha, Dodoma and the south, shipped through Dar es Salaam.",
    heroImage: "pigeon-peas-closeup",
    heroAlt: "Close-up of dried whole pigeon peas",
    cardImage: "pigeon-peas",
    cardAlt: "A hand holding a sample of pigeon peas above a bag",
    secondImage: "pigeon-peas",
    secondAlt: "A hand holding a sample of pigeon peas above a bag",
    lead: "Tanzania is one of the world's leading exporters of pigeon peas.",
    intro: [
      "We buy clean, well-dried, whole peas from the northern and central growing zones and from the south, then clean, bag and ship them through Dar es Salaam Port.",
    ],
    origins: ["Manyara", "Arusha", "Dodoma", "Southern zone"],
    port: "Dar es Salaam",
    season: "Jul – Oct",
    packing: "50 kg PP bags",
    specs: [
      { label: "Moisture", value: "≤ 12%" },
      { label: "Foreign matter", value: "≤ 1%" },
      { label: "Damaged / discoloured", value: "≤ 3%" },
    ],
    harvest: [6, 7, 8, 9],
    shipping: [7, 8, 9, 10, 11, 0],
    accent: "#2a9fdc",
  },
  {
    slug: "chickpeas",
    name: "Chickpeas",
    latin: "Cicer arietinum",
    short: "Desi-type chickpeas from the Lake Zone and the north, cleaned and graded for export.",
    metaDescription:
      "Buy Tanzanian desi chickpeas (Cicer arietinum) for export, from Shinyanga, Mwanza, Simiyu and Manyara, cleaned, graded and shipped through Dar es Salaam.",
    heroImage: "chickpeas",
    heroAlt: "Close-up of dried chickpeas",
    cardImage: "chickpeas",
    cardAlt: "Close-up of dried chickpeas",
    secondImage: "warehouse-bags",
    secondAlt: "Stacked bags of produce in a warehouse",
    lead: "Desi-type chickpeas, mostly grown in the Lake Zone and the north of Tanzania.",
    intro: [
      "We buy uniform, well-dried grain and clean and grade it for export, then ship through Dar es Salaam Port.",
    ],
    origins: ["Shinyanga", "Mwanza", "Simiyu", "Manyara"],
    port: "Dar es Salaam",
    season: "Jul – Sep",
    packing: "50 kg PP bags",
    specs: [
      { label: "Moisture", value: "≤ 12%" },
      { label: "Foreign matter", value: "≤ 1%" },
      { label: "Damaged / weevilled", value: "≤ 3%" },
    ],
    harvest: [6, 7, 8],
    shipping: [7, 8, 9, 10],
    accent: "#dd6788",
  },
  {
    slug: "soybeans",
    name: "Soybeans",
    latin: "Glycine max",
    short: "Clean, well-dried beans from the Southern Highlands for feed and oil processors.",
    metaDescription:
      "Buy Tanzanian soybeans (Glycine max) from Ruvuma, Mbeya, Iringa and Njombe, for feed and oil processors, shipped through Dar es Salaam.",
    heroImage: "soybeans",
    heroAlt: "A hand holding a scoop of soybeans above a full sack",
    cardImage: "soybeans",
    cardAlt: "A hand holding a scoop of soybeans above a full sack",
    secondImage: "soybeans-pods",
    secondAlt: "Dry soybean pods on the plant",
    lead: "Soybeans grown mainly in Tanzania's Southern Highlands.",
    intro: [
      "We buy clean, well-dried beans for feed and oil processors, and truck them to Dar es Salaam Port for export.",
    ],
    origins: ["Ruvuma", "Mbeya", "Iringa", "Njombe"],
    port: "Dar es Salaam",
    season: "Apr – Jun",
    packing: "50 kg PP bags",
    specs: [
      { label: "Moisture", value: "≤ 13%" },
      { label: "Foreign matter", value: "≤ 2%" },
      { label: "Damaged / split", value: "≤ 5%" },
    ],
    harvest: [3, 4, 5],
    shipping: [5, 6, 7, 8, 9],
    accent: "#3d9a5f",
  },
];

export function getCommodity(slug: string) {
  return commodities.find((c) => c.slug === slug);
}

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
