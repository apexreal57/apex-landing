import losAlamosImg from '../assets/los_alamos.png';
import torreEsmeraldaImg from '../assets/torre_esmeralda.png';
import miradorGolfImg from '../assets/mirador_golf.png';

export interface Amenity {
  label: string;
  type: 'positive' | 'negative';
}

export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  currency: 'S/' | 'US$';
  bedrooms: number;
  bathrooms: number;
  area: number;
  tag?: 'NUEVO' | 'EXCLUSIVO';
  image: string;
  type: 'alquiler' | 'venta';
  
  // Extra detailed fields for the modal
  reference?: string;
  distribution?: string[];
  amenities?: Amenity[];
  additionalImages?: string[];
  services?: string;
  priceLabel?: string;
  availableTag?: 'DISPONIBLE' | 'AGENDADO';
  vipTag?: boolean;
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Departamento en Alquiler - Urb. La Rinconada',
    location: 'Calle Los Diamantes, Trujillo',
    price: 1600,
    currency: 'S/',
    bedrooms: 3,
    bathrooms: 1,
    area: 99,
    tag: 'NUEVO',
    image: miradorGolfImg,
    type: 'alquiler',
    availableTag: 'DISPONIBLE',
    vipTag: true,
    priceLabel: 'Precio Mensual',
    reference: 'Ubicación estratégica a solo 1 cuadra de la Av. Camino Real, permitiendo un acceso rápido a servicios financieros, comerciales y transporte público premium.',
    distribution: [
      'Segundo piso completo con iluminación natural.',
      'Área de lavandería independiente ubicada en el tercer nivel.'
    ],
    services: 'Gas & Laundry',
    amenities: [
      { label: 'Cocina estilo Americano equipada', type: 'positive' },
      { label: 'Terraza privada exclusiva', type: 'positive' },
      { label: 'Sin estacionamiento disponible', type: 'negative' }
    ],
    additionalImages: [
      miradorGolfImg,
      losAlamosImg,
      torreEsmeraldaImg,
      miradorGolfImg
    ]
  },
  {
    id: '2',
    name: 'Residencial Los Álamos - Penthouse',
    location: 'Cercado de Lima, Sector A+',
    price: 222000,
    currency: 'S/',
    bedrooms: 3,
    bathrooms: 2,
    area: 85,
    tag: 'NUEVO',
    image: losAlamosImg,
    type: 'venta',
    availableTag: 'DISPONIBLE',
    vipTag: true,
    priceLabel: 'Precio Venta',
    reference: 'Ubicado en el corazón financiero con una vista espectacular de 360 grados de toda la ciudad de Lima al atardecer.',
    distribution: [
      'Penthouse dúplex con terraza integrada.',
      'Cocina con isla central de mármol y acabados de lujo.'
    ],
    services: 'Elevador & Seguridad',
    amenities: [
      { label: 'Ascensor directo al departamento', type: 'positive' },
      { label: 'Seguridad privada 24/7', type: 'positive' },
      { label: 'Estacionamiento para 2 vehículos', type: 'positive' }
    ],
    additionalImages: [
      losAlamosImg,
      torreEsmeraldaImg,
      miradorGolfImg,
      losAlamosImg
    ]
  },
  {
    id: '3',
    name: 'Torre Esmeralda Loft',
    location: 'San Isidro, Lima',
    price: 150000,
    currency: 'US$',
    bedrooms: 2,
    bathrooms: 2,
    area: 70,
    image: torreEsmeraldaImg,
    type: 'venta',
    availableTag: 'DISPONIBLE',
    vipTag: false,
    priceLabel: 'Precio Venta',
    reference: 'Exclusiva zona residencial, a pocos pasos de parques privados y centros comerciales de primer nivel.',
    distribution: [
      'Loft minimalista con doble altura.',
      'Habitación principal en mezanine con clóset empotrado.'
    ],
    services: 'Smart Home & Gym',
    amenities: [
      { label: 'Control domótico inteligente', type: 'positive' },
      { label: 'Acceso a gimnasio del edificio', type: 'positive' },
      { label: 'Mantenimiento de áreas comunes incluido', type: 'positive' }
    ],
    additionalImages: [
      torreEsmeraldaImg,
      miradorGolfImg,
      losAlamosImg,
      torreEsmeraldaImg
    ]
  }
];
