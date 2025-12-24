// web/data/productsData.ts
// Complete and final product catalog with real images you have saved

export interface Product {
  id: string;
  name: string;
  category: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery?: string[];
  specifications: Record<string, string | string[]>;
  features: string[];
  applications: string[];
  workingPrinciple?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: 'resin-plant',
    name: 'Resin Plant',
    slug: 'resin-plant',
    description: 'Complete resin synthesis and processing systems with oil heating',
    icon: '🏭'
  },
  {
    id: 'polymer-plant',
    name: 'Polymer Processing Plant',
    slug: 'polymer-plant',
    description: 'Advanced polymer manufacturing systems',
    icon: '⚗️'
  },
  {
    id: 'bead-mills',
    name: 'Bead Mills',
    slug: 'bead-mills',
    description: 'High-efficiency grinding and dispersion equipment',
    icon: '⚙️'
  },
  {
    id: 'dispersers',
    name: 'Dispersers',
    slug: 'dispersers',
    description: 'High-speed mixing and dispersing machines',
    icon: '🔄'
  },
  {
    id: 'vessels-tanks',
    name: 'Vessels & Tanks',
    slug: 'vessels-tanks',
    description: 'Storage and movable tank solutions',
    icon: '🛢️'
  }
];

export const products: Product[] = [
  // 1. Resin Plant
  {
    id: 'resin-plant-001',
    name: 'Resin Plant Complete System',
    category: 'resin-plant',
    slug: 'resin-plant-complete-system',
    shortDescription: 'Complete resin synthesis and processing system with oil heating technology',
    fullDescription: 'Specialized equipment for resin synthesis, processing, and handling. Designed for epoxy, polyester, phenolic, or alkyd resins manufacturing.',
    image: '/images/products/resin-plant.jpg',
    specifications: {
      'Heating System': 'Oil heating (thermic fluid)',
      'Product Contact Material': 'SS316',
      'Non-Contact Material': 'SS304',
      'Control System': 'PLC-based control panel',
      'Safety Features': 'Safety valves, rupture discs, temperature/pressure sensors'
    },
    features: [
      'Oil heating (thermic fluid) system for precise temperature control',
      'All product-contact equipment in SS316',
      'Non-product-contact vessels in SS304',
      'Advanced safety systems with PLC control',
      'Condensers and distillation units for solvent recovery',
      'Complete filtration system for product quality'
    ],
    applications: [
      'Epoxy resin manufacturing',
      'Polyester resin production',
      'Phenolic resin synthesis',
      'Alkyd resin processing',
      'Industrial resin manufacturing'
    ]
  },

  // 2. Polymer Plant
  {
    id: 'polymer-plant-001',
    name: 'Polymer Processing Plant',
    category: 'polymer-plant',
    slug: 'polymer-processing-plant',
    shortDescription: 'Complete batch-operated polymer manufacturing system',
    fullDescription: 'Advanced polymer processing plant with jacketed reactors and steam heating for controlled polymerization.',
    image: '/images/products/polymer-plant.jpg',
    specifications: {
      'Process Type': 'Batch-operated',
      'Heating Method': 'Steam heating system',
      'Control': 'PLC-based with safety features',
      'Material': 'Stainless Steel (product contact)',
      'Safety': 'High temperature alarms, pressure relief valves, emergency shutdown'
    },
    features: [
      'Controlled polymerization process',
      'Steam heating for precise temperature regulation',
      'High-quality filtration system',
      'Real-time process monitoring',
      'Safety systems with emergency shutdown',
      'Complete automation with PLC control'
    ],
    applications: [
      'Polymer synthesis',
      'Resin manufacturing',
      'Chemical processing',
      'Pharmaceutical production',
      'Industrial polymer production'
    ]
  },

  // 3. Horizontal Bead Mill
  {
    id: 'bead-mill-horizontal',
    name: 'Horizontal Bead Mill',
    category: 'bead-mills',
    slug: 'horizontal-bead-mill',
    shortDescription: 'Disc type horizontal bead mill for continuous wet grinding',
    fullDescription: 'Closed continuous production machine for grinding liquid materials. Most popular wet grinding machine with excellent performance and mature structure.',
    image: '/images/products/horizontal-bead-mill.jpg',
    specifications: {
      'Materials Viscosity': '≤20,000 cps',
      'Production Capacity': '10-4000 L/h',
      'Grinding Fineness': 'Down to 10 micron',
      'Capacity Range': '20L to 300L',
      'Customization': 'Explosion-proof type available'
    },
    features: [
      'Low energy consumption ratio and high cost performance',
      'Safe monitoring with stable finished products',
      'Excellent cooling system with honeycomb design',
      'Temperature rise less than 10°C',
      'Real-time monitoring of temperature and pressure',
      'Full specification customization available'
    ],
    applications: [
      'Coating industry',
      'Paint manufacturing',
      'Ink production',
      'Pesticide processing'
    ],
    workingPrinciple: 'The delivery pump circulates materials from container to grinding chamber. The main shaft drives grinding discs which drive grinding media to collide. Granules are continuously rolled by grinding medium while separating screen keeps grinding media in chamber.'
  },

  // 4. Vertical Bead Mill
  {
    id: 'bead-mill-vertical',
    name: 'Vertical Bead Mill',
    category: 'bead-mills',
    slug: 'vertical-bead-mill',
    shortDescription: 'High-efficiency vertical bead mill with super high speed capability',
    fullDescription: 'Simple operation with easy maintenance. All maintenance can be completed quickly. Very easy to add grinding media from feeding hole.',
    image: '/images/products/vertical-bead-mill.jpg',
    specifications: {
      'Speed Range': '0-8000 rpm (Super high speed)',
      'Grinding Media': '0.03mm - 0.1mm',
      'Separation': 'Dynamic separation device, no screen design',
      'Seal Type': 'Two side mechanical seal',
      'Chamber Material': 'Silicon carbide',
      'Drive': 'Variable speed through VFD'
    },
    features: [
      'Super high speed: 0-8000rpm',
      'Dynamic separation device with no screen design',
      'Smaller grinding medium capability (0.03-0.1mm)',
      'Silicon carbide inner chamber for excellent cooling',
      'Two side mechanical seal',
      'Multiple grinding zone systems',
      'Closed and sealed system',
      'Precise temperature control'
    ],
    applications: [
      'Coating industry',
      'Cosmetic manufacturing',
      'Fine chemical processing',
      'Pharmaceutical production'
    ]
  },

  // 5. Attritor Stirred Ball Mill
  {
    id: 'attritor-ball-mill',
    name: 'Attritor Stirred Ball Mill',
    category: 'bead-mills',
    slug: 'attritor-stirred-ball-mill',
    shortDescription: 'Versatile stirred ball mill for fine grinding and dispersion',
    fullDescription: 'Simple and effective method of grinding and dispersing fine and homogenous material. Ideal for pilot plant and scale up with repeatable results.',
    image: '/images/products/attritor-mill.jpg',
    specifications: {
      'Operation': 'Wet or dry',
      'Speed Range': '100 to 500 RPM',
      'Media Size': '1/8" to 3/8"',
      'Atmosphere': 'Can introduce inert atmospheres',
      'Temperature': 'Controlled temperature operation'
    },
    features: [
      'Much faster than conventional mills',
      'Wet or dry operation capability',
      'Controlled temperature and atmosphere',
      'Variable grinding speed',
      'No premixing necessary',
      'Ingredients can be added during grinding',
      'Repeatable results for scale up',
      'Stainless steel construction'
    ],
    applications: [
      'Laboratory grinding',
      'Pilot plant testing',
      'Fine material dispersion',
      'Research and development'
    ]
  },

  // 6. FDH High Speed Disperser
  {
    id: 'disperser-fdh',
    name: 'FDH High Speed Disperser',
    category: 'dispersers',
    slug: 'fdh-high-speed-disperser',
    shortDescription: 'Double shaft high-speed disperser for chemical and coating industries',
    fullDescription: 'Sawtooth-shaped dispersing impeller intensely stirs paste at high speed for thorough material processing.',
    image: '/images/products/fdh-disperser.jpg',
    specifications: {
      'Motor Power': '11kW - 75kW',
      'Speed Range': '0-1200 rpm',
      'Lift Height': '900mm - 1600mm',
      'Tank Capacity': '500L - 3000L',
      'Models': 'FDH11, FDH30, FDH45, FDH75'
    },
    features: [
      'More sufficient processing of materials',
      'Hydraulic lift ensures stability',
      'Large power with stronger processing ability',
      'Double shaft design for enhanced mixing',
      'Adjustable speed control',
      'Heavy-duty construction'
    ],
    applications: [
      'Chemical industry',
      'Printing ink manufacturing',
      'Paint production',
      'Coating materials',
      'Adhesives manufacturing'
    ]
  },

  // 7. FDZ Vacuum Dispersing Machine
  {
    id: 'disperser-fdz',
    name: 'FDZ Vacuum Dispersing Machine',
    category: 'dispersers',
    slug: 'fdz-vacuum-dispersing-machine',
    shortDescription: 'Multi-functional vacuum disperser for high-viscosity materials',
    fullDescription: 'Combines grinding, dispersing, emulsifying, and mixing functions for materials of different viscosities.',
    image: '/images/products/fdz-disperser.jpg',
    specifications: {
      'Motor Power': '7.5kW - 30kW',
      'Speed': '100-1400 rpm',
      'Volume': '200L - 1000L',
      'Vacuum': '≤-0.07 MPa',
      'Disc Diameter': '200mm - 400mm',
      'Models': 'FDZ200, FDZ400, FDZ600, FDZ1000'
    },
    features: [
      'Stable and reliable hydraulic lift',
      'Hermetical design decreasing solvent volatilization',
      'Different motor explosion-proof classes available',
      'Removable tank with brake wheels',
      'Vacuum operation capability',
      'Multi-functional processing'
    ],
    applications: [
      'Coating manufacturing',
      'Ink production',
      'Dye processing',
      'Pharmaceutical industry',
      'Cosmetics production'
    ]
  },

  // 8. Lab Dispersing Machine SDF400
  {
    id: 'lab-disperser-sdf400',
    name: 'Lab Dispersing Machine SDF400',
    category: 'dispersers',
    slug: 'lab-dispersing-machine-sdf400',
    shortDescription: 'Multi-functional laboratory disperser for R&D and testing',
    fullDescription: 'Integrates mixing, sanding and dispersing functions into one unit. Ideal experimental equipment for laboratory personnel.',
    image: '/images/products/lab-disperser.jpg',
    specifications: {
      'Tank Size': '1L standard (2L, 5L available)',
      'Motor Type': 'Carbon brush motors standard',
      'Temperature Control': 'Optional jacket for heating/cooling',
      'Functions': 'Mixing, sanding, dispersing'
    },
    features: [
      'Multi-functional: mixing, sanding, dispersing',
      'Compact laboratory design',
      'Multiple tank size options',
      'Temperature control capability',
      'Easy to operate and clean',
      'Ideal for pre-production experiments'
    ],
    applications: [
      'Paint pre-production testing',
      'Pigment development',
      'Food slurry experiments',
      'R&D laboratory work',
      'Small batch testing'
    ]
  },

  // 9. Movable Tank
  {
    id: 'movable-tank',
    name: 'Movable Tank',
    category: 'vessels-tanks',
    slug: 'movable-tank',
    shortDescription: 'Versatile stainless steel movable tank for storage, mixing, and transfer',
    fullDescription: 'High-quality movable tank designed for storage, temporary holding, and material transfer in industrial production. Features robust construction with mobility and easy cleaning.',
    image: '/images/products/single-layer-tank.jpg',
    specifications: {
      'Capacity Range': '50-50,000L',
      'Material': 'SUS304 / SUS316L stainless steel',
      'Surface Finish': 'Mirror polished inside and outside',
      'Bottom Design': 'Inclined bottom for complete discharge',
      'Mobility': 'Equipped with brake wheels',
      'Discharge': 'Bottom discharge valve'
    },
    features: [
      'High-quality stainless steel construction',
      'Mirror polished surfaces for easy cleaning',
      'Inclined bottom ensures no residue',
      'Mobile design with brake wheels for easy positioning',
      'Bottom discharge valve compatible with pipelines',
      'Durable argon-arc welding',
      'Optional cover available',
      'Suitable for wide range of viscosities'
    ],
    applications: [
      'Chemical storage and transfer',
      'Paint and coating production',
      'Food and beverage processing',
      'Pharmaceutical materials',
      'Adhesives and resins',
      'General industrial storage'
    ]
  }
];

// Helper functions
export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(product => product.category === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(product => product.slug === slug);
}

export function getAllCategories(): ProductCategory[] {
  return productCategories;
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find(cat => cat.slug === slug);
}