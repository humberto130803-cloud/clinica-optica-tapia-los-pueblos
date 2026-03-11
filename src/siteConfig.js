const siteConfig = {
  name: 'Clínica Óptica Tapia Los Pueblos',
  shortName: 'Óptica Tapia',
  tagline: 'Cuidamos tu visión con calidez y profesionalismo',
  description:
    'Atención optométrica personalizada en el corazón de Los Pueblos, Panamá. Exámenes de la vista, lentes de armazón, lentes de contacto y más.',
  phone: '217-8117',
  whatsapp: '+507 217-8117',
  whatsappLink: 'https://wa.me/5072178117',
  whatsappText: 'Reserva tu cita por WhatsApp',
  address: 'Av. Blvd. los Pueblos, Panamá, Provincia de Panamá',
  mapsUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.3!2d-79.48!3d8.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOptica+Tapia!5e0!3m2!1ses!2spa!4v1700000000',

  hours: [
    { day: 'Lunes – Sábado', time: '9:00 a.m. – 5:30 p.m.' },
    { day: 'Domingo', time: 'Cerrado' },
  ],

  hoursNote:
    'Horario sujeto a confirmación. Contáctenos para más información.',

  services: [
    {
      icon: 'FaEye',
      title: 'Examen de la Vista',
      description:
        'Evaluación completa y precisa de tu salud visual para detectar cualquier problema a tiempo.',
    },
    {
      icon: 'FaUserMd',
      title: 'Consulta Optométrica',
      description:
        'Atención personalizada por profesionales con experiencia en el cuidado de la salud visual.',
    },
    {
      icon: 'FaGlasses',
      title: 'Lentes de Armazón',
      description:
        'Amplia variedad de monturas modernas y clásicas para todos los gustos y presupuestos.',
    },
    {
      icon: 'FaCircle',
      title: 'Lentes de Contacto',
      description:
        'Opciones de lentes de contacto adaptadas a tus necesidades de corrección y estilo de vida.',
    },
    {
      icon: 'FaPrescriptionBottleAlt',
      title: 'Lentes con Prescripción',
      description:
        'Lentes oftálmicos de alta calidad elaborados con tu prescripción exacta para una visión nítida.',
    },
    {
      icon: 'FaHeartbeat',
      title: 'Seguimiento Visual',
      description:
        'Control y seguimiento continuo de tu caso para garantizar la mejor evolución de tu salud visual.',
    },
  ],

  reviews: [
    {
      name: 'Juan Gutiérrez',
      role: 'Guía Local de Google',
      rating: 5,
      text: 'Muy buena atención, muy amables y buen seguimiento del caso.',
    },
    {
      name: 'Paciente Frecuente',
      role: 'Cliente',
      rating: 5,
      text: 'Excelente servicio, el personal es muy profesional y atento. Muy recomendado.',
    },
    {
      name: 'María López',
      role: 'Cliente',
      rating: 4,
      text: 'Me atendieron muy bien, resolvieron todas mis dudas sobre mis lentes. Buen precio y calidad.',
    },
  ],

  overallRating: 4.0,

  faq: [
    {
      q: '¿Necesito cita previa para mi examen de la vista?',
      a: 'Recomendamos agendar tu cita por WhatsApp para garantizar tu atención sin esperas. Sin embargo, también aceptamos pacientes sin cita según disponibilidad.',
    },
    {
      q: '¿Cuánto tiempo dura un examen de la vista?',
      a: 'Un examen completo de la vista dura entre 30 y 45 minutos. Te evaluamos de forma integral para darte la prescripción más precisa.',
    },
    {
      q: '¿Venden lentes para todas las edades?',
      a: 'Sí, atendemos a pacientes de todas las edades, desde niños hasta adultos mayores. Contamos con armazones y lentes para cada necesidad.',
    },
    {
      q: '¿Puedo pedir mis lentes con mi prescripción de otro médico?',
      a: 'Por supuesto. Puedes traer tu prescripción y te ayudamos a elegir las mejores lentes. También podemos realizarte un nuevo examen si lo prefieres.',
    },
    {
      q: '¿Cuánto tiempo tarda la entrega de los lentes?',
      a: 'El tiempo de entrega varía según el tipo de lente y prescripción. En general, los lentes de armazón están listos en pocos días. Te informamos el tiempo exacto al momento del pedido.',
    },
  ],

  trustStats: [
    { value: '10+', label: 'Años de experiencia' },
    { value: '4.0★', label: 'Calificación Google' },
    { value: '100%', label: 'Atención personalizada' },
    { value: 'Panama', label: 'Los Pueblos, Panamá' },
  ],
}

export default siteConfig
