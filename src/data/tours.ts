import { TourData } from '@/i18n/types';

const img = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80`;
const gal = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80`;

export const tours: TourData[] = [
  // ========== CATEGORY A: MANGLARES Y NATURALEZA ==========
  {
    id: 1,
    slug: { es: 'avistamiento-cocodrilos-sideral', en: 'crocodile-sighting-stargazing' },
    title: { es: 'Avistamiento de Cocodrilos y Observación Sideral', en: 'Crocodile Sighting & Stargazing' },
    subtitle: { es: 'Noche mágica entre cocodrilos y estrellas', en: 'Magical night among crocodiles and stars' },
    description: {
      es: 'Adéntrate en los manglares de Sisal cuando el sol se oculta. Navega en chalana entre canales oscuros donde los ojos de los cocodrilos brillan bajo la luz de nuestras lámparas. Siente la emoción de estar rodeado de vida salvaje mientras tu guía comparte historias y conocimientos sobre estos fascinantes reptiles.\n\nLuego, apaga las luces y recuéstate. El cielo de Sisal, libre de contaminación lumínica, se despliega ante ti con miles de estrellas, planetas y la Vía Láctea. Café artesanal y pan dulce incluidos.',
      en: 'Venture into the Sisal mangroves as the sun sets. Drift by boat through dark channels where crocodile eyes gleam under our spotlights. Feel the thrill of being surrounded by wildlife as your guide shares stories and knowledge about these fascinating reptiles.\n\nThen, turn off the lights and lie back. Sisal\'s sky, free of light pollution, unfolds before you with thousands of stars, planets, and the Milky Way. Artisanal coffee and sweet bread included.',
    },
    shortDesc: {
      es: 'Navegación nocturna entre cocodrilos y cielo estrellado',
      en: 'Night navigation among crocodiles under a starry sky',
    },
    duration: { es: '2.5 horas', en: '2.5 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte ida y vuelta', 'Guía certificado local', 'Chalana (lancha)', 'Lámparas especiales para avistamiento', 'Café artesanal y pan dulce', 'Chaleco salvavidas'],
      en: ['Round-trip transportation', 'Certified local guide', 'Boat ride', 'Special spotlights for sighting', 'Artisanal coffee and sweet bread', 'Life jacket'],
    },
    notIncludes: {
      es: ['Propinas', 'Seguro de viaje'],
      en: ['Tips', 'Travel insurance'],
    },
    itinerary: {
      es: [
        { time: '18:00', desc: 'Recogida en tu hospedaje' },
        { time: '18:30', desc: 'Inicio de navegación por manglares' },
        { time: '19:00', desc: 'Avistamiento de cocodrilos' },
        { time: '20:00', desc: 'Observación sideral con café' },
        { time: '20:30', desc: 'Regreso a Sisal' },
      ],
      en: [
        { time: '18:00', desc: 'Pickup at your accommodation' },
        { time: '18:30', desc: 'Begin mangrove navigation' },
        { time: '19:00', desc: 'Crocodile sighting' },
        { time: '20:00', desc: 'Stargazing with coffee' },
        { time: '20:30', desc: 'Return to Sisal' },
      ],
    },
    highlight: { es: 'Cocodrilos + cielo estrellado', en: 'Crocodiles + starry sky' },
    urgency: true,
    image: img('photo-1516426122078-c23e76319801'),
    gallery: [img('photo-1516426122078-c23e76319801'), gal('photo-1519681393784-d120267933ba')],
  },
  {
    id: 2,
    slug: { es: 'tuneles-manglares-manantial', en: 'mangrove-tunnels-spring' },
    title: { es: 'Túneles de Manglares y Manantial Costero', en: 'Mangrove Tunnels & Coastal Spring' },
    subtitle: { es: 'Kayak, senderismo y un manantial escondido', en: 'Kayak, hiking and a hidden spring' },
    description: {
      es: 'Navega en kayak o chalana por los túneles naturales que forman los manglares. Pasadizos de agua oscura flanqueados por raíces centenarias te llevan a un mundo de tranquilidad absoluta. El silencio solo se rompe por el canto de las aves y el chapoteo del agua.\n\nAl final del recorrido, descubre un manantial de agua dulce que brota en medio del bosque salado. Camina entre la vegetación costera, siente la frescura del ojo de agua y conéctate con la esencia más pura de Sisal.',
      en: 'Paddle by kayak or boat through the natural tunnels formed by mangroves. Dark water passages flanked by centuries-old roots lead you to a world of absolute tranquility. Silence is broken only by birdsong and water splashing.\n\nAt the end of the journey, discover a freshwater spring bubbling in the middle of the salt forest. Walk through coastal vegetation, feel the freshness of the spring, and connect with Sisal\'s purest essence.',
    },
    shortDesc: {
      es: 'Túneles de manglar en kayak y manantial oculto',
      en: 'Mangrove tunnels by kayak and hidden spring',
    },
    duration: { es: '2.5 horas', en: '2.5 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte ida y vuelta', 'Guía certificado', 'Kayak o chalana', 'Chaleco salvavidas', 'Agua embotellada'],
      en: ['Round-trip transportation', 'Certified guide', 'Kayak or boat', 'Life jacket', 'Bottled water'],
    },
    notIncludes: {
      es: ['Alimentos', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida en tu hospedaje' },
        { time: '07:30', desc: 'Inicio de kayak por túneles de manglar' },
        { time: '09:00', desc: 'Llegada al manantial costero' },
        { time: '09:30', desc: 'Senderismo y exploración' },
        { time: '10:00', desc: 'Regreso a Sisal' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup at your accommodation' },
        { time: '07:30', desc: 'Begin kayak through mangrove tunnels' },
        { time: '09:00', desc: 'Arrival at coastal spring' },
        { time: '09:30', desc: 'Hiking and exploration' },
        { time: '10:00', desc: 'Return to Sisal' },
      ],
    },
    highlight: { es: 'Kayak + manantial oculto', en: 'Kayak + hidden spring' },
    urgency: false,
    image: img('photo-1587502537815-0c8b5c9ba39a'),
    gallery: [img('photo-1587502537815-0c8b5c9ba39a'), gal('photo-1507525428034-b723cf961d3e')],
  },
  {
    id: 3,
    slug: { es: 'atardeceres-amaneceres-manglares', en: 'sunset-sunrise-mangroves' },
    title: { es: 'Atardeceres y Amaneceres en Manglares', en: 'Sunset & Sunrise in the Mangroves' },
    subtitle: { es: 'La hora dorada en el paraíso', en: 'Golden hour in paradise' },
    description: {
      es: 'El momento dorado en los manglares de Sisal es una postal viviente. El sol tiñe el agua de naranja, rosa y púrpura mientras las aves regresan a sus nidos. Las garzas vuelan en formación, los pelícanos se posan en las ramas y el manglar entero se baña de luz cálida.\n\nPerfecto para fotógrafos, parejas románticas o cualquier persona que quiera presenciar uno de los espectáculos naturales más hermosos de Yucatán. Guía con conocimientos fotográficos incluido.',
      en: 'Golden hour in the Sisal mangroves is a living postcard. The sun paints the water orange, pink, and purple as birds return to their nests. Herons fly in formation, pelicans perch on branches, and the entire mangrove bathes in warm light.\n\nPerfect for photographers, romantic couples, or anyone wanting to witness one of Yucatán\'s most beautiful natural spectacles. Guide with photography knowledge included.',
    },
    shortDesc: {
      es: 'Atardecer o amanecer fotográfico en los manglares',
      en: 'Photographic sunset or sunrise in the mangroves',
    },
    duration: { es: '1.5 horas', en: '1.5 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte', 'Guía con conocimientos fotográficos', 'Chalana', 'Snack ligero', 'Agua'],
      en: ['Transportation', 'Guide with photography knowledge', 'Boat', 'Light snack', 'Water'],
    },
    notIncludes: {
      es: ['Equipo fotográfico profesional'],
      en: ['Professional photography equipment'],
    },
    itinerary: {
      es: [
        { time: '17:00', desc: 'Recogida en tu hospedaje (atardecer)' },
        { time: '17:30', desc: 'Navegación hacia el punto óptimo' },
        { time: '18:00', desc: 'Atardecer en manglares' },
        { time: '18:30', desc: 'Regreso con el cielo aún encendido' },
      ],
      en: [
        { time: '17:00', desc: 'Pickup (sunset tour)' },
        { time: '17:30', desc: 'Navigation to optimal spot' },
        { time: '18:00', desc: 'Sunset in the mangroves' },
        { time: '18:30', desc: 'Return with the sky still aglow' },
      ],
    },
    highlight: { es: 'Fotografía + aves al atardecer', en: 'Photography + birds at sunset' },
    urgency: false,
    image: img('photo-1507525428034-b723cf961d3e'),
    gallery: [img('photo-1507525428034-b723cf961d3e')],
  },
  {
    id: 4,
    slug: { es: 'ojo-agua-carbonera', en: 'carbonera-spring' },
    title: { es: 'Ojo de Agua Carbonera', en: 'Carbonera Freshwater Spring' },
    subtitle: { es: 'Un manantial escondido en la costa', en: 'A hidden spring on the coast' },
    description: {
      es: 'Un tesoro escondido en la costa yucateca. El Ojo de Agua Carbonera es un manantial natural donde el agua cristalina emerge rodeada de manglares. Un lugar para desconectar del mundo, escuchar el canto de las aves y reconectar con la naturaleza.\n\nEl agua dulce brota directamente de la tierra creando una piscina natural de aguas turquesas. A tu alrededor, garzas, tortugas y una vegetación exuberante te recuerdan que estás en uno de los ecosistemas más biodiversos de México.',
      en: 'A hidden treasure on the Yucatan coast. Carbonera Spring is a natural freshwater spring surrounded by mangroves. A place to disconnect from the world, listen to the birds, and reconnect with nature.\n\nFresh water springs directly from the earth creating a natural turquoise pool. Around you, herons, turtles, and lush vegetation remind you that you are in one of Mexico\'s most biodiverse ecosystems.',
    },
    shortDesc: {
      es: 'Manantial natural de aguas cristalinas',
      en: 'Natural crystalline water spring',
    },
    duration: { es: '2 horas', en: '2 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte', 'Guía certificado', 'Entrada al manantial', 'Agua embotellada'],
      en: ['Transportation', 'Certified guide', 'Spring entrance fee', 'Bottled water'],
    },
    notIncludes: {
      es: ['Alimentos', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '08:00', desc: 'Recogida' },
        { time: '08:30', desc: 'Llegada al Ojo de Agua Carbonera' },
        { time: '09:00', desc: 'Nado y exploración del manantial' },
        { time: '10:00', desc: 'Regreso' },
      ],
      en: [
        { time: '08:00', desc: 'Pickup' },
        { time: '08:30', desc: 'Arrival at Carbonera Spring' },
        { time: '09:00', desc: 'Swimming and spring exploration' },
        { time: '10:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Naturaleza + tranquilidad + aves', en: 'Nature + tranquility + birds' },
    urgency: false,
    image: img('photo-1433086966358-54859d0ed716'),
    gallery: [img('photo-1433086966358-54859d0ed716')],
  },
  {
    id: 5,
    slug: { es: 'avistamiento-aves-flamingos', en: 'bird-flamingo-watching' },
    title: { es: 'Avistamiento de Aves y Flamingos', en: 'Bird & Flamingo Watching' },
    subtitle: { es: 'Flamingos rosas en su hábitat natural', en: 'Pink flamingos in their natural habitat' },
    description: {
      es: 'Sisal es hogar temporal de los flamingos rosas del Caribe. En temporada, cientos de ellos tiñen de rosa la costa. Observa cómo se alimentan, vuelan en formación y crean un espectáculo de color y movimiento.\n\nAdemás de flamingos, podrás ver garzas blancas, garzas morenas, pelícanos blancos y grises, cigüeñas, fragatas y más de 60 especies de aves. Guía especializado en ornitología con binoculares para cada participante.',
      en: 'Sisal is a temporary home to Caribbean pink flamingos. In season, hundreds of them paint the coast pink. Watch them feed, fly in formation, and create a spectacle of color and movement.\n\nIn addition to flamingos, you can see white herons, brown herons, white and gray pelicans, storks, frigatebirds, and over 60 bird species. Specialist ornithology guide with binoculars for each participant.',
    },
    shortDesc: {
      es: 'Flamingos rosas, garzas y más de 60 especies',
      en: 'Pink flamingos, herons, and over 60 species',
    },
    duration: { es: '3 horas', en: '3 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte', 'Guía ornitólogo', 'Binoculares profesionales', 'Chalana', 'Snack', 'Agua'],
      en: ['Transportation', 'Ornithologist guide', 'Professional binoculars', 'Boat', 'Snack', 'Water'],
    },
    notIncludes: {
      es: ['Equipo fotográfico profesional'],
      en: ['Professional photography equipment'],
    },
    itinerary: {
      es: [
        { time: '06:00', desc: 'Recogida (madrugada para mejor avistamiento)' },
        { time: '06:30', desc: 'Inicio de avistamiento de flamingos' },
        { time: '07:30', desc: 'Recorrido por zonas de anidación' },
        { time: '08:30', desc: 'Snack y avistamiento final' },
        { time: '09:00', desc: 'Regreso' },
      ],
      en: [
        { time: '06:00', desc: 'Pickup (early morning for best sighting)' },
        { time: '06:30', desc: 'Begin flamingo watching' },
        { time: '07:30', desc: 'Tour of nesting areas' },
        { time: '08:30', desc: 'Snack and final sighting' },
        { time: '09:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Flamingos rosas del Caribe', en: 'Caribbean pink flamingos' },
    urgency: true,
    image: img('photo-1500382017468-9049fed747ef'),
    gallery: [img('photo-1500382017468-9049fed747ef'), gal('photo-1470071459604-3b5ec3a7fe05')],
  },
  {
    id: 6,
    slug: { es: 'manglares-cuatrimoto', en: 'mangroves-atv' },
    title: { es: 'Tour Manglares + Cuatrimoto', en: 'Mangroves + ATV Tour' },
    subtitle: { es: 'Adrenalina y naturaleza en un solo tour', en: 'Adrenaline and nature in one tour' },
    description: {
      es: 'La combinación perfecta de velocidad y naturaleza. Recorre los senderos costeros en cuatrimoto, sintiendo el viento y la adrenalina mientras atraviesas caminos de arena y vegetación. Luego, cambia el motor por el remo y navega los manglares en kayak o chalana.\n\nDos mundos, una experiencia. De la velocidad a la paz, del motor al silencio. Este tour es para los que quieren todo en un día.',
      en: 'The perfect combination of speed and nature. Ride coastal trails on an ATV, feeling the wind and adrenaline as you cross sandy paths and vegetation. Then, trade the engine for a paddle and navigate the mangroves by kayak or boat.\n\nTwo worlds, one experience. From speed to peace, from engine to silence. This tour is for those who want it all in one day.',
    },
    shortDesc: {
      es: 'Cuatrimoto + kayak por manglares',
      en: 'ATV ride + mangrove kayaking',
    },
    duration: { es: '4 horas', en: '4 hours' },
    category: 'manglares',
    includes: {
      es: ['Transporte', 'Guía', 'Cuatrimoto', 'Casco', 'Kayak o chalana', 'Chaleco salvavidas', 'Agua'],
      en: ['Transportation', 'Guide', 'ATV', 'Helmet', 'Kayak or boat', 'Life jacket', 'Water'],
    },
    notIncludes: {
      es: ['Seguro de accidentes', 'Alimentos'],
      en: ['Accident insurance', 'Food'],
    },
    itinerary: {
      es: [
        { time: '08:00', desc: 'Recogida' },
        { time: '08:30', desc: 'Recorrido en cuatrimoto por la costa' },
        { time: '10:00', desc: 'Transición a kayak en manglares' },
        { time: '11:30', desc: 'Exploración de túneles de manglar' },
        { time: '12:00', desc: 'Regreso' },
      ],
      en: [
        { time: '08:00', desc: 'Pickup' },
        { time: '08:30', desc: 'ATV ride along the coast' },
        { time: '10:00', desc: 'Transition to mangrove kayaking' },
        { time: '11:30', desc: 'Explore mangrove tunnels' },
        { time: '12:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Aventura + naturaleza extrema', en: 'Adventure + extreme nature' },
    urgency: false,
    image: img('photo-1457269449834-928af64c684d'),
    gallery: [img('photo-1457269449834-928af64c684d')],
  },

  // ========== CATEGORY B: EXPERIENCIAS PREMIUM ==========
  {
    id: 7,
    slug: { es: 'picnic-bocana', en: 'inlet-picnic' },
    title: { es: 'Picnic en la Bocana', en: 'Inlet Picnic' },
    subtitle: { es: 'Un banquete frente al mar en una isla privada', en: 'A seaside feast on a private island' },
    description: {
      es: 'Imagina una isla privada frente a la bocana de Sisal. Una mesa vestida con mantel de lino, velas, flores frescas. Comida preparada con ingredientes locales: ceviche fresco, pescado tikinxic, frutas de temporada, bebidas artesanales. El sonido del mar de fondo.\n\nPerfecto para parejas, aniversarios, pedidas de mano, lunas de miel o simplemente para celebrar la vida. Experiencia privada con atención personalizada. Disponible también para grupos familiares.',
      en: 'Picture a private island at Sisal\'s inlet. A table set with linen, candles, fresh flowers. Food made with local ingredients: fresh ceviche, tikinxic fish, seasonal fruits, artisanal drinks. The ocean as your soundtrack.\n\nPerfect for couples, anniversaries, proposals, honeymoons, or simply celebrating life. Private experience with personalized attention. Also available for family groups.',
    },
    shortDesc: {
      es: 'Isla privada, picnic gourmet frente al mar',
      en: 'Private island, gourmet seaside picnic',
    },
    duration: { es: '5 horas', en: '5 hours' },
    category: 'premium',
    includes: {
      es: ['Transporte', 'Lancha privada', 'Picnic gourmet', 'Bebidas artesanales', 'Instalación completa', 'Guía', 'Atención personalizada'],
      en: ['Transportation', 'Private boat', 'Gourmet picnic', 'Artisanal drinks', 'Complete setup', 'Guide', 'Personalized service'],
    },
    notIncludes: {
      es: ['Transporte desde Mérida (disponible por costo adicional)'],
      en: ['Transportation from Mérida (available at extra cost)'],
    },
    itinerary: {
      es: [
        { time: '10:00', desc: 'Recogida en Sisal' },
        { time: '10:30', desc: 'Salida en lancha hacia la bocana' },
        { time: '11:00', desc: 'Llegada a la isla privada' },
        { time: '13:00', desc: 'Picnic gourmet' },
        { time: '14:30', desc: 'Tiempo libre en la isla' },
        { time: '15:00', desc: 'Regreso' },
      ],
      en: [
        { time: '10:00', desc: 'Pickup in Sisal' },
        { time: '10:30', desc: 'Boat departure to the inlet' },
        { time: '11:00', desc: 'Arrival at private island' },
        { time: '13:00', desc: 'Gourmet picnic' },
        { time: '14:30', desc: 'Free time on the island' },
        { time: '15:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Isla privada + picnic gourmet + romanticismo', en: 'Private island + gourmet picnic + romance' },
    urgency: true,
    image: img('photo-1504674900247-0877df9cc836'),
    gallery: [img('photo-1504674900247-0877df9cc836'), gal('photo-1555396273-367ea4eb4db5')],
  },
  {
    id: 8,
    slug: { es: 'playa-vip', en: 'vip-beach' },
    title: { es: 'Paquete Playa VIP', en: 'VIP Beach Package' },
    subtitle: { es: 'Relájate con estilo en la playa', en: 'Relax in style on the beach' },
    description: {
      es: 'Relájate como nunca en nuestra zona de playa VIP. Palapa privada con hamacas, camastros, sombra y brisa. Servicio de bebidas directamente a tu palapa. Comida de mar preparada al momento: ceviche, pescado a la talla, camarones.\n\nNo levantes un dedo. Solo disfruta el sol, el mar y la atención de nuestro equipo. Toallas, bloqueador, todo incluido. Una experiencia de lujo accesible en el paraíso.',
      en: 'Relax like never before in our VIP beach area. Private palapa with hammocks, loungers, shade, and breeze. Drink service directly to your palapa. Fresh seafood prepared on the spot: ceviche, grilled fish, shrimp.\n\nDon\'t lift a finger. Just enjoy the sun, sea, and attention from our team. Towels, sunscreen, everything included. An affordable luxury experience in paradise.',
    },
    shortDesc: {
      es: 'Palapa privada, comida y atención en la playa',
      en: 'Private palapa, food, and beach service',
    },
    duration: { es: 'Día completo', en: 'Full day' },
    category: 'premium',
    includes: {
      es: ['Palapa privada', 'Hamacas y camastros', 'Comida de mar', 'Bebidas', 'Atención personalizada', 'Toallas'],
      en: ['Private palapa', 'Hammocks and loungers', 'Seafood meal', 'Drinks', 'Personalized service', 'Towels'],
    },
    notIncludes: {
      es: ['Transporte (disponible por costo adicional)'],
      en: ['Transportation (available at extra cost)'],
    },
    itinerary: {
      es: [
        { time: '09:00', desc: 'Llegada a playa VIP' },
        { time: '09:30', desc: 'Instalación en palapa privada' },
        { time: '13:00', desc: 'Comida de mar servida en palapa' },
        { time: '16:00', desc: 'Tiempo libre' },
        { time: '18:00', desc: 'Fin del servicio' },
      ],
      en: [
        { time: '09:00', desc: 'Arrival at VIP beach' },
        { time: '09:30', desc: 'Settle into private palapa' },
        { time: '13:00', desc: 'Seafood lunch served at palapa' },
        { time: '16:00', desc: 'Free time' },
        { time: '18:00', desc: 'End of service' },
      ],
    },
    highlight: { es: 'Palapa privada + lujo accesible', en: 'Private palapa + affordable luxury' },
    urgency: false,
    image: img('photo-1507525428034-b723cf961d3e'),
    gallery: [img('photo-1507525428034-b723cf961d3e')],
  },

  // ========== CATEGORY C: TOURS MARÍTIMOS ==========
  {
    id: 9,
    slug: { es: 'tour-pesca', en: 'fishing-tour' },
    title: { es: 'Tour de Pesca', en: 'Fishing Tour' },
    subtitle: { es: 'Pescadores locales, ceviche a bordo', en: 'Local fishermen, ceviche on board' },
    description: {
      es: 'Zarpa al mar abierto con pescadores locales que conocen los mejores puntos de Sisal. Aprende técnicas de pesca tradicionales y atrapa tu propio pescado: mero, huachinango, pargo, entre otros.\n\nEl capitán prepara ceviche fresco a bordo con tu pesca del día. Una experiencia auténtica que combina la emoción de la pesca con los sabores del mar yucateco.',
      en: 'Set sail into open waters with local fishermen who know Sisal\'s best spots. Learn traditional fishing techniques and catch your own fish: grouper, red snapper, among others.\n\nThe captain prepares fresh ceviche on board with your daily catch. An authentic experience combining the thrill of fishing with Yucatecan sea flavors.',
    },
    shortDesc: {
      es: 'Pesca en mar abierto con ceviche incluido',
      en: 'Open sea fishing with included ceviche',
    },
    duration: { es: '6 horas', en: '6 hours' },
    category: 'maritimos',
    includes: {
      es: ['Transporte', 'Equipo de pesca completo', 'Capitán y tripulación', 'Ceviche fresco a bordo', 'Bebidas', 'Snacks'],
      en: ['Transportation', 'Full fishing gear', 'Captain and crew', 'Fresh ceviche on board', 'Drinks', 'Snacks'],
    },
    notIncludes: {
      es: ['Licencia de pesca', 'Fileteado para llevar'],
      en: ['Fishing license', 'Filleting to take home'],
    },
    itinerary: {
      es: [
        { time: '06:00', desc: 'Recogida' },
        { time: '07:00', desc: 'Zarpamos al mar abierto' },
        { time: '09:00', desc: 'Pesca en puntos clave' },
        { time: '12:00', desc: 'Preparación de ceviche a bordo' },
        { time: '13:00', desc: 'Regreso a puerto' },
      ],
      en: [
        { time: '06:00', desc: 'Pickup' },
        { time: '07:00', desc: 'Set sail to open waters' },
        { time: '09:00', desc: 'Fishing at key spots' },
        { time: '12:00', desc: 'Fresh ceviche on board' },
        { time: '13:00', desc: 'Return to port' },
      ],
    },
    highlight: { es: 'Ceviche a bordo', en: 'Ceviche on board' },
    urgency: false,
    image: img('photo-1504214208698-ea1916a2195a'),
    gallery: [img('photo-1504214208698-ea1916a2195a')],
  },
  {
    id: 10,
    slug: { es: 'snorkel-naufragio', en: 'snorkel-shipwreck' },
    title: { es: 'Snorkel en Naufragio', en: 'Shipwreck Snorkeling' },
    subtitle: { es: 'Explora un naufragio lleno de vida marina', en: 'Explore a shipwreck full of marine life' },
    description: {
      es: 'Las aguas cristalinas de Sisal esconden un secreto: un naufragio que se ha convertido en arrecife artificial. Peces de colores, corales, esponjas marinas, pulpos y más te esperan bajo la superficie.\n\nEquipo completo incluido. Guía certificado que te acompañará en todo momento. No necesitas experiencia previa, solo ganas de explorar un mundo submarino fascinante.',
      en: 'Sisal\'s crystal-clear waters hide a secret: a shipwreck that has become an artificial reef. Colorful fish, corals, marine sponges, octopuses, and more await you beneath the surface.\n\nFull gear included. Certified guide will accompany you at all times. No previous experience needed, just a desire to explore a fascinating underwater world.',
    },
    shortDesc: {
      es: 'Snorkel en naufragio con equipo completo',
      en: 'Shipwreck snorkeling with full gear',
    },
    duration: { es: '3 horas', en: '3 hours' },
    category: 'maritimos',
    includes: {
      es: ['Transporte', 'Equipo snorkel completo', 'Guía certificado', 'Chaleco salvavidas', 'Snack', 'Agua'],
      en: ['Transportation', 'Full snorkel gear', 'Certified guide', 'Life jacket', 'Snack', 'Water'],
    },
    notIncludes: {
      es: ['Fotos subacuáticas (disponibles por costo adicional)', 'Propinas'],
      en: ['Underwater photos (available at extra cost)', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '09:00', desc: 'Recogida' },
        { time: '09:30', desc: 'Llegada al punto de snorkel' },
        { time: '10:00', desc: 'Snorkel en el naufragio' },
        { time: '11:30', desc: 'Snack y descanso' },
        { time: '12:00', desc: 'Regreso' },
      ],
      en: [
        { time: '09:00', desc: 'Pickup' },
        { time: '09:30', desc: 'Arrival at snorkel spot' },
        { time: '10:00', desc: 'Snorkel at the shipwreck' },
        { time: '11:30', desc: 'Snack and rest' },
        { time: '12:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Equipo completo incluido', en: 'Full gear included' },
    urgency: false,
    image: img('photo-1546026423-cc4642628d2b'),
    gallery: [img('photo-1546026423-cc4642628d2b'), gal('photo-1551248429-40975aa4de74')],
  },

  // ========== CATEGORY D: EXCURSIONES (Tours de un día) ==========
  {
    id: 11,
    slug: { es: 'uxmal-museo-chocolate-cenotes', en: 'uxmal-chocolate-museum-cenotes' },
    title: { es: 'Uxmal + Museo del Chocolate + Cenotes', en: 'Uxmal + Chocolate Museum + Cenotes' },
    subtitle: { es: 'Pirámides mayas, cacao ancestral y cenotes', en: 'Mayan pyramids, ancient cacao, and cenotes' },
    description: {
      es: 'Viaje al corazón de la cultura maya. Explora la majestuosa zona arqueológica de Uxmal, Patrimonio de la Humanidad. Camina entre pirámides, palacios y templos que cuentan la historia de una civilización fascinante.\n\nLuego, disfruta del Museo del Chocolate donde aprenderás el proceso ancestral del cacao y degustarás chocolate hecho a la manera maya. Termina refrescándote en un cenote de aguas cristalinas.',
      en: 'Journey to the heart of Mayan culture. Explore the majestic Uxmal archaeological site, a UNESCO World Heritage site. Walk among pyramids, palaces, and temples that tell the story of a fascinating civilization.\n\nThen enjoy the Chocolate Museum where you\'ll learn the ancient cacao process and taste chocolate made the Mayan way. End by cooling off in a crystal-clear cenote.',
    },
    shortDesc: {
      es: 'Uxmal, chocolate artesanal y cenote en un día',
      en: 'Uxmal, artisanal chocolate, and cenote in one day',
    },
    duration: { es: '10 horas', en: '10 hours' },
    category: 'excursion',
    includes: {
      es: ['Transporte', 'Guía certificado', 'Entradas a Uxmal', 'Entrada al Museo del Chocolate', 'Entrada a cenote', 'Snack'],
      en: ['Transportation', 'Certified guide', 'Uxmal entrance fees', 'Chocolate Museum entrance', 'Cenote entrance', 'Snack'],
    },
    notIncludes: {
      es: ['Comida', 'Propinas', 'Bebidas adicionales'],
      en: ['Food', 'Tips', 'Additional drinks'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida' },
        { time: '08:30', desc: 'Llegada a Uxmal' },
        { time: '11:00', desc: 'Visita al Museo del Chocolate' },
        { time: '13:00', desc: 'Comida libre' },
        { time: '14:30', desc: 'Cenote escondido' },
        { time: '16:00', desc: 'Regreso' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup' },
        { time: '08:30', desc: 'Arrival at Uxmal' },
        { time: '11:00', desc: 'Chocolate Museum visit' },
        { time: '13:00', desc: 'Free lunch' },
        { time: '14:30', desc: 'Hidden cenote' },
        { time: '16:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Pirámide maya + chocolate + cenote', en: 'Mayan pyramid + chocolate + cenote' },
    urgency: false,
    image: img('photo-1559128010-7c1ad6e1b6a5'),
    gallery: [img('photo-1559128010-7c1ad6e1b6a5')],
  },
  {
    id: 12,
    slug: { es: 'cenotes-ocultos-tekit', en: 'hidden-cenotes-tekit' },
    title: { es: 'Cenotes Ocultos + Tekit', en: 'Hidden Cenotes + Tekit' },
    subtitle: { es: 'Cenotes vírgenes fuera del mapa turístico', en: 'Virgin cenotes off the tourist map' },
    description: {
      es: 'Descubre cenotes que pocos turistas conocen. Aguas cristalinas de color turquesa, grutas escondidas con estalactitas, tirolesa natural hacia el agua. Tekit te espera con sus pozos sagrados llenos de historia maya.\n\nUn día de aventura, saltos al agua y exploración de cavernas sumergidas. Ideal para los que buscan algo más allá de los cenotes turísticos convencionales.',
      en: 'Discover cenotes few tourists know about. Crystal turquoise waters, hidden grottos with stalactites, natural zip line into the water. Tekit awaits with its sacred wells full of Mayan history.\n\nA day of adventure, water jumps, and submerged cave exploration. Ideal for those seeking something beyond conventional tourist cenotes.',
    },
    shortDesc: {
      es: 'Cenotes secretos, grutas y tirolesa natural',
      en: 'Secret cenotes, grottos, and natural zip line',
    },
    duration: { es: '10 horas', en: '10 hours' },
    category: 'excursion',
    includes: {
      es: ['Transporte', 'Guía', 'Entradas a cenotes', 'Equipo de snorkel', 'Agua'],
      en: ['Transportation', 'Guide', 'Cenote entrance fees', 'Snorkel gear', 'Water'],
    },
    notIncludes: {
      es: ['Comida', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida' },
        { time: '09:00', desc: 'Llegada a Tekit' },
        { time: '09:30', desc: 'Cenote 1: grutas escondidas' },
        { time: '11:30', desc: 'Cenote 2: tirolesa y saltos' },
        { time: '13:00', desc: 'Comida libre' },
        { time: '16:00', desc: 'Regreso' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup' },
        { time: '09:00', desc: 'Arrival in Tekit' },
        { time: '09:30', desc: 'Cenote 1: hidden grottos' },
        { time: '11:30', desc: 'Cenote 2: zip line and jumps' },
        { time: '13:00', desc: 'Free lunch' },
        { time: '16:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Cenotes vírgenes + aventura', en: 'Virgin cenotes + adventure' },
    urgency: false,
    image: img('photo-1526304640581-d334cdbbf45e'),
    gallery: [img('photo-1526304640581-d334cdbbf45e')],
  },
  {
    id: 13,
    slug: { es: 'izamal-homun', en: 'izamal-homun' },
    title: { es: 'Izamal + Homún', en: 'Izamal + Homún' },
    subtitle: { es: 'La ciudad amarilla y los cenotes de ensueño', en: 'The yellow city and dream cenotes' },
    description: {
      es: 'Izamal, la ciudad de las tres culturas, pintada entera de amarillo. Recorre sus calles empedradas, visita el imponente convento franciscano, sube a la pirámide de Kinich Kakmó para una vista panorámica.\n\nLuego, Homún te espera con sus cenotes de agua turquesa. Nada en pozos sagrados rodeados de vegetación, donde la luz del sol se filtra creando un espectáculo de colores.',
      en: 'Izamal, the city of three cultures, painted entirely yellow. Walk its cobblestone streets, visit the imposing Franciscan convent, climb the Kinich Kakmó pyramid for a panoramic view.\n\nThen Homún awaits with its turquoise-water cenotes. Swim in sacred wells surrounded by vegetation, where sunlight filters through creating a spectacle of colors.',
    },
    shortDesc: {
      es: 'Ciudad amarilla + cenotes turquesa',
      en: 'Yellow city + turquoise cenotes',
    },
    duration: { es: '10 horas', en: '10 hours' },
    category: 'excursion',
    includes: {
      es: ['Transporte', 'Guía', 'Entradas a cenotes', 'Entrada a Izamal', 'Agua'],
      en: ['Transportation', 'Guide', 'Cenote entrance fees', 'Izamal entrance', 'Water'],
    },
    notIncludes: {
      es: ['Comida', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida' },
        { time: '08:30', desc: 'Llegada a Izamal' },
        { time: '10:30', desc: 'Traslado a Homún' },
        { time: '11:30', desc: 'Cenotes en Homún' },
        { time: '14:00', desc: 'Comida libre' },
        { time: '16:00', desc: 'Regreso' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup' },
        { time: '08:30', desc: 'Arrival in Izamal' },
        { time: '10:30', desc: 'Transfer to Homún' },
        { time: '11:30', desc: 'Cenotes in Homún' },
        { time: '14:00', desc: 'Free lunch' },
        { time: '16:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Ciudad amarilla + cenotes', en: 'Yellow city + cenotes' },
    urgency: false,
    image: img('photo-1469474968028-56623f02e42e'),
    gallery: [img('photo-1469474968028-56623f02e42e')],
  },
  {
    id: 14,
    slug: { es: 'tekax-mani', en: 'tekax-mani' },
    title: { es: 'Tekax + Maní', en: 'Tekax + Maní' },
    subtitle: { es: 'Aventura, historia y naturaleza', en: 'Adventure, history, and nature' },
    description: {
      es: 'Tekax te sorprende con su paisaje único de cerros y grutas. Explora cavernas con formaciones milenarias, admira la vista desde las alturas y siente la energía de la selva.\n\nManí, el pueblo donde se escribió la historia maya. Su convento, sus leyendas, su mercado. Un viaje que combina aventura, cultura y naturaleza en un solo día.',
      en: 'Tekax surprises with its unique landscape of hills and grottos. Explore caves with ancient formations, admire the view from the heights, and feel the energy of the jungle.\n\nManí, the town where Mayan history was written. Its convent, its legends, its market. A journey combining adventure, culture, and nature in one day.',
    },
    shortDesc: {
      es: 'Grutas, cerros y pueblo maya',
      en: 'Grottos, hills, and Mayan town',
    },
    duration: { es: '10 horas', en: '10 hours' },
    category: 'excursion',
    includes: {
      es: ['Transporte', 'Guía', 'Entradas', 'Agua'],
      en: ['Transportation', 'Guide', 'Entrance fees', 'Water'],
    },
    notIncludes: {
      es: ['Comida', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida' },
        { time: '09:00', desc: 'Llegada a Tekax' },
        { time: '09:30', desc: 'Exploración de grutas' },
        { time: '12:00', desc: 'Traslado a Maní' },
        { time: '13:00', desc: 'Comida libre y visita' },
        { time: '16:00', desc: 'Regreso' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup' },
        { time: '09:00', desc: 'Arrival in Tekax' },
        { time: '09:30', desc: 'Grotto exploration' },
        { time: '12:00', desc: 'Transfer to Maní' },
        { time: '13:00', desc: 'Free lunch and visit' },
        { time: '16:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Aventura + historia + naturaleza', en: 'Adventure + history + nature' },
    urgency: false,
    image: img('photo-1474511320723-9a56873867b5'),
    gallery: [img('photo-1474511320723-9a56873867b5')],
  },
  {
    id: 15,
    slug: { es: 'homun-izamal-variante', en: 'homun-izamal-variant' },
    title: { es: 'Homún + Izamal', en: 'Homún + Izamal' },
    subtitle: { es: 'Cenotes turquesa y ciudad colonial', en: 'Turquoise cenotes and colonial city' },
    description: {
      es: 'Comienza el día en Homún nadando en sus cenotes de agua turquesa. Pozos sagrados mayas rodeados de naturaleza, donde puedes saltar, bucear y flotar en aguas cristalinas.\n\nLuego descubre Izamal, la ciudad dorada de Yucatán. Sus pirámides, su convento franciscano, sus calles amarillas. Un viaje a través del tiempo y la cultura maya-colonial.',
      en: 'Start the day in Homún swimming in its turquoise-water cenotes. Mayan sacred wells surrounded by nature, where you can jump, dive, and float in crystal waters.\n\nThen discover Izamal, Yucatán\'s golden city. Its pyramids, its Franciscan convent, its yellow streets. A journey through Mayan-colonial time and culture.',
    },
    shortDesc: {
      es: 'Cenotes + ciudad colonial en un día',
      en: 'Cenotes + colonial city in one day',
    },
    duration: { es: '10 horas', en: '10 hours' },
    category: 'excursion',
    includes: {
      es: ['Transporte', 'Guía', 'Entradas a cenotes', 'Entrada a Izamal', 'Agua'],
      en: ['Transportation', 'Guide', 'Cenote entrance fees', 'Izamal entrance', 'Water'],
    },
    notIncludes: {
      es: ['Comida', 'Propinas'],
      en: ['Food', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '07:00', desc: 'Recogida' },
        { time: '08:00', desc: 'Llegada a Homún' },
        { time: '10:00', desc: 'Traslado a Izamal' },
        { time: '11:00', desc: 'Visita a Izamal' },
        { time: '14:00', desc: 'Comida libre' },
        { time: '16:00', desc: 'Regreso' },
      ],
      en: [
        { time: '07:00', desc: 'Pickup' },
        { time: '08:00', desc: 'Arrival in Homún' },
        { time: '10:00', desc: 'Transfer to Izamal' },
        { time: '11:00', desc: 'Izamal visit' },
        { time: '14:00', desc: 'Free lunch' },
        { time: '16:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Cenotes + ciudad colonial', en: 'Cenotes + colonial city' },
    urgency: false,
    image: img('photo-1455587734955-081b22074882'),
    gallery: [img('photo-1455587734955-081b22074882')],
  },

  // ========== CATEGORY E: EXPERIENCIA EXTREMA ==========
  {
    id: 16,
    slug: { es: 'sisal-nocturno-experiencia-intensa', en: 'sisal-night-intense-experience' },
    title: { es: 'Sisal Nocturno — Experiencia Intensa', en: 'Sisal Night — Intense Experience' },
    subtitle: { es: 'Del atardecer al amanecer en su máxima expresión', en: 'From sunset to sunrise at its fullest' },
    description: {
      es: 'La experiencia más intensa de Sisal. Desde el atardecer hasta el amanecer, vivirás la selva costera en su máximo esplendor. Navegación nocturna entre cocodrilos, caminata en la oscuridad total, observación de estrellas, fogata en la playa con cena, y desayuno al amanecer.\n\nPara los verdaderos aventureros que quieren sentir la naturaleza en estado puro. Guías expertos, equipo especializado y una experiencia que recordarás toda la vida.',
      en: 'The most intense Sisal experience. From sunset to sunrise, you\'ll live the coastal jungle at its fullest. Night navigation among crocodiles, total darkness hike, stargazing, beach bonfire with dinner, and sunrise breakfast.\n\nFor true adventurers who want to feel nature in its purest state. Expert guides, specialized equipment, and an experience you\'ll remember for life.',
    },
    shortDesc: {
      es: '12 horas de aventura extrema: cocodrilos, fogata, amanecer',
      en: '12 hours of extreme adventure: crocodiles, bonfire, sunrise',
    },
    duration: { es: '12 horas', en: '12 hours' },
    category: 'extrema',
    includes: {
      es: ['Transporte', 'Guía experto', 'Equipo especial (lámparas, casacas térmicas)', 'Cena frente a la fogata', 'Desayuno al amanecer', 'Chaleco salvavidas', 'Café artesanal'],
      en: ['Transportation', 'Expert guide', 'Special equipment (lights, thermal jackets)', 'Bonfire dinner', 'Sunrise breakfast', 'Life jacket', 'Artisanal coffee'],
    },
    notIncludes: {
      es: ['Seguro de viaje', 'Propinas'],
      en: ['Travel insurance', 'Tips'],
    },
    itinerary: {
      es: [
        { time: '18:00', desc: 'Recogida' },
        { time: '19:00', desc: 'Navegación nocturna entre cocodrilos' },
        { time: '21:00', desc: 'Cena en fogata en la playa' },
        { time: '23:00', desc: 'Observación de estrellas y caminata nocturna' },
        { time: '05:00', desc: 'Amanecer en el manglar' },
        { time: '06:00', desc: 'Desayuno' },
        { time: '07:00', desc: 'Regreso' },
      ],
      en: [
        { time: '18:00', desc: 'Pickup' },
        { time: '19:00', desc: 'Night navigation among crocodiles' },
        { time: '21:00', desc: 'Bonfire dinner on the beach' },
        { time: '23:00', desc: 'Stargazing and night hike' },
        { time: '05:00', desc: 'Sunrise in the mangrove' },
        { time: '06:00', desc: 'Breakfast' },
        { time: '07:00', desc: 'Return' },
      ],
    },
    highlight: { es: 'Cocodrilos + fogata + amanecer extremo', en: 'Crocodiles + bonfire + extreme sunrise' },
    urgency: true,
    image: img('photo-1519681393784-d120267933ba'),
    gallery: [img('photo-1519681393784-d120267933ba'), gal('photo-1519681393784-d120267933ba')],
  },
];

export const categories = ['manglares', 'premium', 'maritimos', 'excursion', 'extrema'] as const;

export function getTourBySlug(slug: string): TourData | undefined {
  return tours.find(t => t.slug.es === slug || t.slug.en === slug);
}

export function getToursByCategory(cat: string): TourData[] {
  return tours.filter(t => t.category === cat);
}
