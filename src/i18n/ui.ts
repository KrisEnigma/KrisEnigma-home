export const languages = { es: 'Español', en: 'English' };
export const defaultLang = 'es';
export const showDefaultLang = false;

export const ui = {
  es: {
    // Nav
    'nav.creator': 'Creador',
    'nav.pro': 'Profesional',
    'nav.contact': 'Contacto',
    'nav.home': 'Inicio',

    // Landing
    'landing.creator.tag': 'Creador, músico, gamer',
    'landing.creator.subtitle': 'Contenido de videojuegos y música desde 2005',
    'landing.creator.cta': 'Ver proyectos creativos',
    'landing.pro.tag': 'AI Solutions, Full-Stack Dev',
    'landing.pro.cta': 'Ver perfil profesional',
    'landing.headline': 'Una señal, dos frecuencias.',
    'landing.support': 'Como KrisEnigma hago música y contenido de videojuegos. Como Kris Escobar me dedico a AI Solutions y al desarrollo full-stack.',
    'landing.choose': 'Elige tu camino',

    // Creator
    'creator.tagline': 'Músico · Gamer · Creador de Contenido',
    'creator.bio.p1': '¡Hola! Soy <strong class="text-theme-primary italic font-uni-neue">KrisEnigma</strong>, gamer y músico. Los videojuegos y el rock me acompañan desde chico: crecí con un joystick en una mano y una guitarra en la otra. Me tocó vivir toda la evolución de los videojuegos, desde la época del Atari hasta la generación actual.',
    'creator.bio.p2': 'El año 2006 creé <strong class="text-theme-primary italic font-uni-neue">Tercer Ojo</strong>, un juego de enigmas que sigue activo hasta hoy, con una comunidad fiel que lo acompaña hace dos décadas. También mantengo <strong class="text-theme-primary italic font-uni-neue">Crónica</strong>, mi archivo personal con más de 900 juegos terminados.',
    'creator.bio.p3': 'El año 2010 armé <strong class="text-theme-primary italic font-uni-neue">Psycho Crusher</strong>, mi proyecto de rock de videojuegos, y desde entonces he recorrido Chile tocando temazos clásicos y modernos en guitarra eléctrica. Si has ido a eventos como <strong class="text-theme-primary italic font-uni-neue">Festigame</strong> o <strong class="text-theme-primary italic font-uni-neue">Minami Convention</strong>, probablemente me has escuchado. Tengo dos álbumes disponibles en todas las plataformas de música.',
    'creator.bio.p4': 'En la industria de los videojuegos he trabajado detrás y delante de la cámara: fui guionista, editor y presentador en canales de cable como <strong class="text-theme-primary italic font-uni-neue">ControlVG</strong> y <strong class="text-theme-primary italic font-uni-neue">NexoPlay</strong>, y he sido invitado en <strong class="text-theme-primary italic font-uni-neue">IGN Latam</strong>. Cubrí la E3 en Los Ángeles, donde entrevisté a Reggie Fils-Aimé (Nintendo of America) y a Ed Boon (NetherRealm Studios), entre muchos otros.',
    'creator.bio.p5': 'En Instagram y TikTok comparto datos rápidos y curiosidades de videojuegos. YouTube es donde me doy el tiempo: ahí analizo juegos y la industria con un enfoque crítico y artístico, en videos largos que me permiten ir más allá de la superficie. En Twitch transmito en vivo y comento los eventos más importantes del año, como The Game Awards.',
    'creator.bio.p6': 'Llevo dos décadas en esto y lo sigo disfrutando. Si tienes una idea para hacer algo juntos, escríbeme; me encantaría conversarlo.',
    'creator.sections.bio': 'Biografía',
    'creator.sections.content': 'Redes de Contenido',
    'creator.sections.projects': 'Proyectos',
    'creator.contact.label': 'Contacto',
    'creator.mediakit.label': 'Media Kit',
    'creator.reach.audience': 'Chile · México · Argentina',
    'creator.footer.tagline': 'Músico • Gamer • Creador de Contenido',

    // Pro
    'pro.tagline': 'AI Solutions & Technical Support · Full-Stack Developer',
    'pro.bio': 'Soy desarrollador full-stack. Hoy trabajo como Technical Customer Support Specialist en ElevenLabs, una de las plataformas de voz con IA líderes en el mundo, dentro de un equipo de soporte global de alto volumen. Ahí conozco de primera mano sus APIs, dónde suelen fallar y en qué se complican los clientes. Trabajo con Node.js, React, Next.js, TypeScript, Firebase, Supabase y Cloudflare Workers, y hace años que mantengo software propio en producción.',
    'pro.role': 'Technical Customer Support Specialist',
    'pro.company': 'ElevenLabs',
    'pro.since': 'Desde noviembre 2024',
    'pro.targeting': 'Apuntando a roles de AI Solutions Engineering',
    'pro.current': 'Rol actual',
    'pro.sections.projects': 'Proyectos Independientes',
    'pro.sections.stack': 'Stack Técnico',
    'pro.sections.experience': 'Experiencia',
    'pro.cv.label': 'Descargar CV',
    'pro.github.label': 'GitHub',
    'pro.linkedin.label': 'LinkedIn',
    'pro.contact.label': 'Contacto',
    'pro.years.active': 'años activo',

    // Contact
    'contact.title': 'Contacto',
    'contact.subtitle': 'Para consultas creativas o profesionales.',
    'contact.name': 'Nombre',
    'contact.name.placeholder': 'Tu nombre',
    'contact.email.placeholder': 'tu@email.com',
    'contact.subject': 'Motivo',
    'contact.subject.placeholder': 'Selecciona el motivo',
    'contact.message': 'Mensaje',
    'contact.message.placeholder': 'Tu mensaje...',
    'contact.submit': 'Enviar Mensaje',
    'contact.sending': 'Enviando mensaje...',
    'contact.success': '¡Gracias por tu mensaje! Te responderé pronto.',
    'contact.error': 'Error al enviar. Inténtalo de nuevo.',
    'contact.required': 'Todos los campos son obligatorios.',
    'contact.invalid.email': 'Revisa tu email, parece que tiene un error.',
    'contact.too.fast': 'Eso fue muy rápido. Espera unos segundos e inténtalo de nuevo.',
    'contact.rate': 'Demasiados mensajes seguidos. Inténtalo en unos minutos.',
    'contact.optgroup.creator': 'Creador',
    'contact.optgroup.pro': 'Profesional',
    'contact.optgroup.general': 'General',
    'contact.opt.collab': 'Colaboración',
    'contact.opt.sponsor': 'Patrocinio',
    'contact.opt.press': 'Medios / Prensa',
    'contact.opt.events': 'Eventos',
    'contact.opt.job': 'Oportunidad laboral',
    'contact.opt.freelance': 'Proyecto freelance',
    'contact.opt.consulting': 'Consultoría técnica',
    'contact.opt.questions': 'Preguntas',
    'contact.opt.feedback': 'Feedback',
    'contact.opt.other': 'Otros',

    // Shared
    'footer.rights': 'Todos los derechos reservados.',
    'footer.powered': 'Hecho a mano en Santiago de Chile.',
    'lang.toggle': 'EN',
    'lang.toggle.aria': 'Switch to English',

    // Accessibility
    'a11y.skip': 'Saltar al contenido',

    // 404
    'nf.title': 'Señal perdida',
    'nf.eyebrow': 'Error 404',
    'nf.lead': 'Esta página no existe, o se movió a otra frecuencia.',
    'nf.riddle': 'Pista para quien jugó Tercer Ojo: lo que buscas no está aquí, pero el camino de vuelta sí.',
    'nf.home': 'Volver al inicio',
    'nf.creator': 'Ver lado creador',
    'nf.pro': 'Ver lado profesional',

    // Easter egg
    'egg.title': 'Modo Psycho Crusher',
    'egg.body': '↑↑↓↓←→←→BA. Ya sabías el código. Escríbeme y cuéntame tu juego favorito.',
    'egg.close': 'Cerrar',
  },
  en: {
    // Nav
    'nav.creator': 'Creator',
    'nav.pro': 'Professional',
    'nav.contact': 'Contact',
    'nav.home': 'Home',

    // Landing
    'landing.creator.tag': 'Creator, musician, gamer',
    'landing.creator.subtitle': 'Making gaming content and original music since 2005',
    'landing.creator.cta': 'View creative projects',
    'landing.pro.tag': 'AI Solutions, Full-Stack Dev',
    'landing.pro.cta': 'View professional profile',
    'landing.headline': 'One signal, two frequencies.',
    'landing.support': 'As KrisEnigma I make music and gaming content. As Kris Escobar: AI solutions and full-stack development.',
    'landing.choose': 'Choose your path',

    // Creator
    'creator.tagline': 'Musician · Gamer · Content Creator',
    'creator.bio.p1': 'Hey! I\'m <strong class="text-theme-primary italic font-uni-neue">KrisEnigma</strong>, a gamer and musician raised on video games and rock. I grew up with a joystick in one hand and a guitar in the other. Since then I\'ve watched gaming change completely, from Atari to the current generation.',
    'creator.bio.p2': 'In 2006 I made <strong class="text-theme-primary italic font-uni-neue">Tercer Ojo</strong>, a puzzle game that\'s still running; its community has stuck around for two decades. I also keep <strong class="text-theme-primary italic font-uni-neue">Crónica</strong>, my personal archive: 900+ finished games.',
    'creator.bio.p3': 'I started <strong class="text-theme-primary italic font-uni-neue">Psycho Crusher</strong>, my video game rock project, in 2010. Since then I\'ve toured Chile playing classic and modern game soundtracks on electric guitar. If you\'ve been to <strong class="text-theme-primary italic font-uni-neue">Festigame</strong> or <strong class="text-theme-primary italic font-uni-neue">Minami Convention</strong>, you\'ve probably heard me. Two studio albums, on every major platform.',
    'creator.bio.p4': 'In the video game industry I\'ve worked behind the camera and in front of it: scriptwriter and editor, plus on-screen host for the cable channels <strong class="text-theme-primary italic font-uni-neue">ControlVG</strong> and <strong class="text-theme-primary italic font-uni-neue">NexoPlay</strong>. I\'ve also been a guest on <strong class="text-theme-primary italic font-uni-neue">IGN Latam</strong>. I covered E3 in Los Angeles, where I interviewed Reggie Fils-Aimé (Nintendo of America) and Ed Boon (NetherRealm Studios), among many others.',
    'creator.bio.p5': 'On Instagram and TikTok I share quick gaming facts and curiosities. YouTube is where I take my time: I look at games and the industry through a critical and artistic lens, in long-form videos that let me go past the surface. On Twitch I stream live and cover the biggest events of the year, like The Game Awards.',
    'creator.bio.p6': 'Two decades in, and I still enjoy it. If you have an idea for something we could do together, write to me; I\'d love to talk it over.',
    'creator.sections.bio': 'Biography',
    'creator.sections.content': 'Content Platforms',
    'creator.sections.projects': 'Projects',
    'creator.contact.label': 'Contact',
    'creator.mediakit.label': 'Media Kit',
    'creator.reach.audience': 'Chile · México · Argentina',
    'creator.footer.tagline': 'Musician • Gamer • Content Creator',

    // Pro
    'pro.tagline': 'AI Solutions & Technical Support · Full-Stack Developer',
    'pro.bio': 'I\'m a technical builder with a full-stack background. Right now I work as a Technical Customer Support Specialist at ElevenLabs (one of the world\'s leading AI voice platforms) on a high-volume, global support queue; I know its APIs and their failure modes firsthand, and I know where customers get stuck. When I build, I use Node.js, React, Next.js, TypeScript, Firebase, Supabase and Cloudflare Workers. And I ship. My own software has been running in production for years.',
    'pro.role': 'Technical Customer Support Specialist',
    'pro.company': 'ElevenLabs',
    'pro.since': 'Since November 2024',
    'pro.targeting': 'Targeting AI Solutions Engineering roles',
    'pro.current': 'Current role',
    'pro.sections.projects': 'Independent Projects',
    'pro.sections.stack': 'Technical Stack',
    'pro.sections.experience': 'Experience',
    'pro.cv.label': 'Download CV',
    'pro.github.label': 'GitHub',
    'pro.linkedin.label': 'LinkedIn',
    'pro.contact.label': 'Contact',
    'pro.years.active': 'years active',

    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'For creative or professional inquiries.',
    'contact.name': 'Name',
    'contact.name.placeholder': 'Your name',
    'contact.email.placeholder': 'you@email.com',
    'contact.subject': 'Subject',
    'contact.subject.placeholder': 'Select a subject',
    'contact.message': 'Message',
    'contact.message.placeholder': 'Your message...',
    'contact.submit': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.success': 'Thanks for your message! I\'ll get back to you soon.',
    'contact.error': 'Error sending. Please try again.',
    'contact.required': 'All fields are required.',
    'contact.invalid.email': 'Please check your email address.',
    'contact.too.fast': 'That was quick. Wait a few seconds and try again.',
    'contact.rate': 'Too many messages in a row. Please try again in a few minutes.',
    'contact.optgroup.creator': 'Creator',
    'contact.optgroup.pro': 'Professional',
    'contact.optgroup.general': 'General',
    'contact.opt.collab': 'Collaboration',
    'contact.opt.sponsor': 'Sponsorship',
    'contact.opt.press': 'Media / Press',
    'contact.opt.events': 'Events',
    'contact.opt.job': 'Job opportunity',
    'contact.opt.freelance': 'Freelance project',
    'contact.opt.consulting': 'Technical consulting',
    'contact.opt.questions': 'Questions',
    'contact.opt.feedback': 'Feedback',
    'contact.opt.other': 'Other',

    // Shared
    'footer.rights': 'All rights reserved.',
    'footer.powered': 'Handmade in Santiago, Chile.',
    'lang.toggle': 'ES',
    'lang.toggle.aria': 'Cambiar a Español',

    // Accessibility
    'a11y.skip': 'Skip to content',

    // 404
    'nf.title': 'Signal lost',
    'nf.eyebrow': 'Error 404',
    'nf.lead': "This page doesn't exist, or it moved to another frequency.",
    'nf.riddle': "A hint for Tercer Ojo players: what you're looking for isn't here, but the way back is.",
    'nf.home': 'Back to home',
    'nf.creator': 'See the creator side',
    'nf.pro': 'See the professional side',

    // Easter egg
    'egg.title': 'Psycho Crusher mode',
    'egg.body': '↑↑↓↓←→←→BA. Of course you knew the code. Write to me and tell me your favorite game.',
    'egg.close': 'Close',
  }
} as const;

export type Lang = keyof typeof ui;
export type TranslationKey = keyof typeof ui[typeof defaultLang];
