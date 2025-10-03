export const COLORS = {
  lime: '#b7cc18',
  green: '#035D2A',
  blue: '#04749C',
  orange: '#fcae11',
};

export const CONTACT_INFO = {
  phone: '+593982275583',
  email: 'info@ecorecimax.com.ec',
  whatsapp: 'https://wa.me/593982275583',
  location: 'Guayaquil, Ecuador',
  schedule: {
    weekdays: 'Lunes a Viernes: 8:00 AM - 5:00 PM',
    saturday: 'Sábados: 8:00 AM - 1:00 PM',
  },
};

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'reciclaje-electronico', label: 'Reciclaje Electrónico' },
  { id: 'contacto', label: 'Contacto' },
];

export const BENEFITS = [
  {
    title: '+13 Años de Experiencia',
    description: 'Trayectoria consolidada y reconocida en todo Ecuador',
    color: COLORS.lime,
  },
  {
    title: 'Compromiso Ambiental',
    description: 'Contribuimos activamente a un Ecuador más sostenible',
    color: COLORS.green,
  },
  {
    title: 'Pagos Justos y Rápidos',
    description: 'Los mejores precios del mercado con total transparencia',
    color: COLORS.blue,
  },
  {
    title: 'Procesamiento Seguro',
    description: 'Manejo certificado de materiales peligrosos y electrónicos',
    color: COLORS.orange,
  },
  {
    title: 'Servicio Personalizado',
    description: 'Atención especializada para industrias y grandes generadores',
    color: COLORS.lime,
  },
  {
    title: 'Tecnología Avanzada',
    description: 'Equipos modernos para un reciclaje eficiente',
    color: COLORS.green,
  },
];

export const SERVICES = [
  {
    title: 'Material Ferroso',
    icon: '⚙️',
    items: [
      'Chatarra de hierro',
      'Acero estructural',
      'Virutas metálicas',
      'Maquinaria obsoleta',
      'Perfiles y tubos',
    ],
    color: COLORS.green,
  },
  {
    title: 'Material No Ferroso',
    icon: '🔶',
    items: [
      'Cobre (cables, tubos)',
      'Aluminio (perfiles, latas)',
      'Bronce y Latón',
      'Plomo',
      'Zinc y Níquel',
    ],
    color: COLORS.blue,
  },
  {
    title: 'Reciclaje Electrónico',
    icon: '💻',
    items: [
      'Computadoras y laptops',
      'Teléfonos móviles',
      'Impresoras',
      'Tarjetas electrónicas',
      'Electrónicos diversos',
    ],
    color: COLORS.orange,
    featured: true,
  },
  {
    title: 'Especializados',
    icon: '🔧',
    items: [
      'Catalizadores auto',
      'Radiografías médicas',
      'CDs y DVDs',
      'Baterías industriales',
    ],
    color: COLORS.lime,
  },
];

export const RECYCLING_PROCESS = [
  { num: '1', title: 'Recepción', desc: 'Clasificación inicial' },
  { num: '2', title: 'Desmontaje', desc: 'Separación segura' },
  { num: '3', title: 'Separación', desc: 'Componentes clasificados' },
  { num: '4', title: 'Recuperación', desc: 'Materiales valiosos' },
  { num: '5', title: 'Disposición', desc: 'Manejo de tóxicos' },
];

export const COMPANY_VALUES = [
  {
    emoji: '🎯',
    title: 'Misión',
    text: 'Transformar residuos en recursos sostenibles con responsabilidad ambiental y social.',
  },
  {
    emoji: '👁️',
    title: 'Visión',
    text: 'Ser la empresa líder y más reconocida en reciclaje integral del Ecuador.',
  },
  {
    emoji: '⭐',
    title: 'Valores',
    text: 'Integridad, sostenibilidad, innovación y compromiso absoluto con nuestros clientes.',
  },
];