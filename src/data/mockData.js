// Mock data para produtos TopCell
export const products = [
  {
    id: 1,
    name: "iPhone 12",
    specs: "128GB / Bateria 85%",
    price: "R$ 2.000,00",
    priceValue: 2000,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/tw08fw12_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: false
  },
  {
    id: 2,
    name: "iPhone 13 Pro",
    specs: "128GB / Bateria 85%",
    price: "R$ 2.800,00",
    priceValue: 2800,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/9n7rtixr_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: true,
    accessoriesText: "Todos os acessórios de brinde"
  },
  {
    id: 3,
    name: "iPhone 11 Pro Max",
    specs: "64GB / Bateria 100%",
    price: "R$ 1.899,00",
    priceValue: 1899,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/wprc37iq_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: false
  },
  {
    id: 4,
    name: "iPhone 14",
    specs: "128GB / Bateria 83% - Todo original",
    price: "R$ 2.599,00",
    priceValue: 2599,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/uk8nrbvh_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: true,
    accessoriesText: "Todos os acessórios de brinde"
  },
  {
    id: 5,
    name: "iPhone 13",
    specs: "128GB / Bateria 87%",
    price: "R$ 2.499,00",
    priceValue: 2499,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/6kwg00en_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: false
  },
  {
    id: 6,
    name: "Redmi Note 15",
    specs: "8GB RAM / 256GB",
    price: "R$ 1.499,00",
    priceValue: 1499,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/ly7gw2ba_image.png",
    category: "Xiaomi",
    condition: "Novo",
    accessories: false
  },
  {
    id: 7,
    name: "iPhone 12 Pro Max",
    specs: "128GB / Bateria 89%",
    price: "R$ 2.800,00",
    priceValue: 2800,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/rbi2evf4_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: false
  },
  {
    id: 8,
    name: "iPhone 12",
    specs: "64GB / Bateria 80%",
    price: "R$ 1.500,00",
    priceValue: 1500,
    image: "https://customer-assets.emergentagent.com/job_smartphone-store-pi/artifacts/fs2iwhxk_image.png",
    category: "iPhone",
    condition: "Seminovo",
    accessories: false
  }
];

export const services = [
  {
    id: 1,
    title: "Troca de Tela",
    description: "Substituição de tela com peças originais e garantia",
    icon: "smartphone"
  },
  {
    id: 2,
    title: "Troca de Bateria",
    description: "Baterias de alta qualidade para maior durabilidade",
    icon: "battery-charging"
  },
  {
    id: 3,
    title: "Manutenção Geral",
    description: "Diagnóstico completo e reparos especializados",
    icon: "wrench"
  },
  {
    id: 4,
    title: "Acessórios",
    description: "Capas, películas, carregadores e muito mais",
    icon: "headphones"
  }
];

export const features = [
  {
    id: 1,
    title: "Entrega Garantida",
    description: "Envios para PI, CE e MA com rastreamento",
    icon: "truck"
  },
  {
    id: 2,
    title: "Parcelamento Facilitado",
    description: "Parcele suas compras em até 18x",
    icon: "credit-card"
  },
  {
    id: 3,
    title: "Garantia de Qualidade",
    description: "Todos os produtos com garantia",
    icon: "shield-check"
  }
];

export const companyInfo = {
  name: "Smartphone Store PI",
  slogan: "Os melhores smartphones com os melhores preços",
  phone: "+55 86 98101-8325",
  phoneFormatted: "(86) 98101-8325",
  email: "topcellphbpi@gmail.com",
  instagram: "@topcellphb",
  instagramUrl: "https://instagram.com/topcellphb",
  whatsappUrl: "https://wa.me/5586981018325",
  regions: ["Piauí (PI)", "Ceará (CE)", "Maranhão (MA)"],
  brands: ["iPhone", "Xiaomi", "Realme"],
  
  // SEO Meta Tags
  seo: {
    title: "Smartphone Store PI | Loja de Smartphones",
    description: "Compre smartphones com segurança, qualidade e entrega rápida. iPhone, Xiaomi e mais com garantia e parcelamento em até 18x.",
    keywords: "smartphones, iphone, xiaomi, celulares, loja de celulares, piauí, ceará, maranhão"
  },
  
  // About Us
  about: {
    description: "A Smartphone Store PI é uma loja especializada em smartphones e acessórios, oferecendo produtos de qualidade com garantia e as melhores condições de pagamento.",
    mission: "Oferecer smartphones de qualidade com os melhores preços e atendimento excepcional.",
    established: "2024"
  },
  
  // Policies
  policies: {
    exchange: {
      days: 7,
      conditions: "Produto sem uso, na embalagem original com todos os acessórios"
    },
    warranty: {
      days: 90,
      type: "Garantia legal do fabricante"
    },
    shipping: {
      time: "5-10 dias úteis",
      regions: "PI, CE, MA"
    }
  }
};
