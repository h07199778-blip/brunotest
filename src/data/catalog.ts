export type VehicleType = 'Nacional' | 'Exportação';
export type PartCategory = 'Motor' | 'Suspensão' | 'Freios' | 'Iluminação';

export interface Vehicle {
  id: string;
  name: string;
  nameEn: string;
  year: string;
  type: VehicleType;
  image: string;
  priceNationalBRL: number;
  priceExportBRL: number;
  specs: {
    motor: string;
    motorEn: string;
    cambio: string;
    cambioEn: string;
    combustivel: string;
    combustivelEn: string;
  };
  km: string;
  kmEn: string;
  features: string[];
  featuresEn: string[];
}

export interface Part {
  id: string;
  name: string;
  nameEn: string;
  category: PartCategory;
  image: string;
  priceNationalBRL: number;
  priceExportBRL: number;
  oem: string;
  compatibility: string;
  compatibilityEn: string;
  warranty: string;
  warrantyEn: string;
}

export const vehicles: Vehicle[] = [
  {
    id: 'vh1',
    name: 'Toyota Hilux SRX 2.8 Diesel',
    nameEn: 'Toyota Hilux SRX 2.8 Diesel',
    year: '2024/2025',
    type: 'Exportação',
    image: 'https://cdn.legendmotorsglobal.com/uploads/2026-TOYOTA-HILUX-SR5-2-463855-compressed.jpg',
    priceNationalBRL: 385900,
    priceExportBRL: 289900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '2.8 Diesel 204cv',
      motorEn: '2.8 Diesel 204hp',
      cambio: 'Automático 6v',
      cambioEn: 'Automatic 6-spd',
      combustivel: 'Diesel',
      combustivelEn: 'Diesel',
    },
    features: ['4x4', 'Airbag duplo', 'Ar-condicionado', 'Central multimídia'],
    featuresEn: ['4x4', 'Dual airbag', 'A/C', 'Multimedia'],
  },
  {
    id: 'vh2',
    name: 'Volkswagen Nivus 200 TSI',
    nameEn: 'Volkswagen Nivus 200 TSI',
    year: '2024',
    type: 'Nacional',
    image: 'https://hips.hearstapps.com/mtg-prod/65b2b06ce2114d000968bb34/volkswagen-nivus-14.jpg',
    priceNationalBRL: 132990,
    priceExportBRL: 99900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '1.0 TSI 128cv',
      motorEn: '1.0 TSI 128hp',
      cambio: 'Automático 6v',
      cambioEn: 'Automatic 6-spd',
      combustivel: 'Flex',
      combustivelEn: 'Flex Fuel',
    },
    features: ['5 estrelas Latin NCAP', 'Frenagem autônoma', 'Android Auto', 'Teto solar'],
    featuresEn: ['5-star Latin NCAP', 'Autonomous braking', 'Android Auto', 'Sunroof'],
  },
  {
    id: 'vh3',
    name: 'Jeep Compass Longitude T270',
    nameEn: 'Jeep Compass Longitude T270',
    year: '2024',
    type: 'Nacional',
    image: 'https://media.ed.edmunds-media.com/jeep/compass/2026/oem/2026_jeep_compass_4dr-suv_limited-altitude_fq_oem_1_1600.jpg',
    priceNationalBRL: 189900,
    priceExportBRL: 144900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '1.3 Turbo 185cv',
      motorEn: '1.3 Turbo 185hp',
      cambio: 'Automático 6v',
      cambioEn: 'Automatic 6-spd',
      combustivel: 'Flex',
      combustivelEn: 'Flex Fuel',
    },
    features: ['AWD', 'Trail Rated', 'Uconnect 10"', 'Câmera 360°'],
    featuresEn: ['AWD', 'Trail Rated', 'Uconnect 10"', '360° camera'],
  },
  {
    id: 'vh4',
    name: 'Chevrolet Onix Premier 1.0 Turbo',
    nameEn: 'Chevrolet Onix Premier 1.0 Turbo',
    year: '2024',
    type: 'Nacional',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/20/2022_Chevrolet_Onix_RS_1.0_Turbo.jpg',
    priceNationalBRL: 98990,
    priceExportBRL: 73900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '1.0 Turbo 116cv',
      motorEn: '1.0 Turbo 116hp',
      cambio: 'Automático 6v',
      cambioEn: 'Automatic 6-spd',
      combustivel: 'Flex',
      combustivelEn: 'Flex Fuel',
    },
    features: ['MyLink', 'Wi-Fi nativo', '6 airbags', 'OnStar'],
    featuresEn: ['MyLink', 'Built-in Wi-Fi', '6 airbags', 'OnStar'],
  },
  {
    id: 'vh5',
    name: 'Fiat Toro Volcano 2.0 Diesel',
    nameEn: 'Fiat Toro Volcano 2.0 Diesel',
    year: '2024/2025',
    type: 'Exportação',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Fiat_Toro_2018_in_Punta_del_Este_%28front%29_01.jpg',
    priceNationalBRL: 245900,
    priceExportBRL: 184900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '2.0 Diesel 170cv',
      motorEn: '2.0 Diesel 170hp',
      cambio: 'Automático 9v',
      cambioEn: 'Automatic 9-spd',
      combustivel: 'Diesel',
      combustivelEn: 'Diesel',
    },
    features: ['4x4', 'Câmera de ré', 'Sensor de chuva', 'Uconnect 7"'],
    featuresEn: ['4x4', 'Backup camera', 'Rain sensor', 'Uconnect 7"'],
  },
  {
    id: 'vh6',
    name: 'Hyundai HB20 Sense 1.0',
    nameEn: 'Hyundai HB20 Sense 1.0',
    year: '2024',
    type: 'Exportação',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/99/2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_%28Brazil%29_front_view_02.png',
    priceNationalBRL: 72990,
    priceExportBRL: 54900,
    km: '0 km',
    kmEn: '0 miles',
    specs: {
      motor: '1.0 80cv',
      motorEn: '1.0 80hp',
      cambio: 'Manual 5v',
      cambioEn: 'Manual 5-spd',
      combustivel: 'Flex',
      combustivelEn: 'Flex Fuel',
    },
    features: ['Ar-condicionado', 'Direção elétrica', 'Bluetooth', '2 airbags'],
    featuresEn: ['A/C', 'Electric steering', 'Bluetooth', '2 airbags'],
  },
];

export const parts: Part[] = [
  {
    id: 'pt1',
    name: 'Kit Amortecedores Dianteiros',
    nameEn: 'Front Shock Absorber Kit',
    category: 'Suspensão',
    image: 'https://www.buyautoparts.com/images/BAP-Strut-exploded.jpg',
    priceNationalBRL: 890,
    priceExportBRL: 670,
    oem: 'TY-48510-0K070',
    compatibility: 'Hilux / Toro / Compass',
    compatibilityEn: 'Hilux / Toro / Compass',
    warranty: '12 meses',
    warrantyEn: '12 months',
  },
  {
    id: 'pt2',
    name: 'Jogo de Rodas Aro 18 Liga Leve',
    nameEn: '18" Alloy Wheel Set',
    category: 'Suspensão',
    image: 'https://image.made-in-china.com/202f0j00KBtkEauDsTbw/Classic-Design-18-Inch-Wheel-Vehicle-Auto-Part-Alluminum-Rim.webp',
    priceNationalBRL: 2450,
    priceExportBRL: 1840,
    oem: 'JEEP-68298374AB',
    compatibility: 'Compass / Nivus / Onix',
    compatibilityEn: 'Compass / Nivus / Onix',
    warranty: '24 meses',
    warrantyEn: '24 months',
  },
  {
    id: 'pt3',
    name: 'Farol Full LED Direito',
    nameEn: 'Full LED Headlight Right',
    category: 'Iluminação',
    image: 'https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL2Nhci1zdXNwZW5zaW9uLTExLmdpZiIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6MjkwfX19',
    priceNationalBRL: 1290,
    priceExportBRL: 970,
    oem: 'JEEP-68301675AD',
    compatibility: 'Jeep Compass 2022+',
    compatibilityEn: 'Jeep Compass 2022+',
    warranty: '12 meses',
    warrantyEn: '12 months',
  },
  {
    id: 'pt4',
    name: 'Kit Embreagem Completa',
    nameEn: 'Complete Clutch Kit',
    category: 'Motor',
    image: 'https://mytyresite-images.s3.ap-southeast-2.amazonaws.com/news/suspension-components-2023-03-27.jpg',
    priceNationalBRL: 1750,
    priceExportBRL: 1310,
    oem: 'GM-13502531',
    compatibility: 'HB20 / Onix 1.0',
    compatibilityEn: 'HB20 / Onix 1.0',
    warranty: '12 meses',
    warrantyEn: '12 months',
  },
  {
    id: 'pt5',
    name: 'Disco de Freio Ventilado Par',
    nameEn: 'Ventilated Brake Disc Pair',
    category: 'Freios',
    image: 'https://s3.amazonaws.com/rp-part-images/assets/0f5699931c0eb0c12d8a48a2bc01220d.webp',
    priceNationalBRL: 540,
    priceExportBRL: 405,
    oem: 'VW-5Q0615301F',
    compatibility: 'Nivus / Polo / T-Cross',
    compatibilityEn: 'Nivus / Polo / T-Cross',
    warranty: '24 meses',
    warrantyEn: '24 months',
  },
  {
    id: 'pt6',
    name: 'Alternador 120A',
    nameEn: 'Alternator 120A',
    category: 'Iluminação',
    image: 'https://content.spad-ams.toyota.com/content/dam/spad/ams/media-bank/eng-request-doc/mb-parts-image-detail/cm9k/njg5/190857.jpeg',
    priceNationalBRL: 980,
    priceExportBRL: 735,
    oem: 'HY-37300-2A200',
    compatibility: 'Hilux / Toro 2.0',
    compatibilityEn: 'Hilux / Toro 2.0',
    warranty: '12 meses',
    warrantyEn: '12 months',
  },
];

export const heroImage = 'https://cdn.legendmotorsglobal.com/uploads/2026-TOYOTA-HILUX-SR5-2-463855-compressed.jpg';
