import type { Channel, SeriesItem } from '../types';
import heroHorizonImg from '../assets/images/hero_horizon_scifi_1794747748696.jpg';
import seriesSintelImg from '../assets/images/series_sintel_fantasy_1794747749434.jpg';
import seriesSteelImg from '../assets/images/series_steel_cyber_1794747749725.jpg';
import seriesSpringImg from '../assets/images/series_spring_nature_1794747750606.jpg';
import seriesChargeImg from '../assets/images/series_charge_action_1794747750309.jpg';
import seriesAnimeCyberImg from '../assets/images/series_anime_cyber_1794756359205.jpg';
import seriesAnimeAdventureImg from '../assets/images/series_anime_adventure_1794756360990.jpg';
import seriesKidsLlamasImg from '../assets/images/series_kids_llamas_1794756360883.jpg';
import seriesClassicHeroImg from '../assets/images/series_classic_superhero_1794756363538.jpg';
import seriesAnimeRetroImg from '../assets/images/series_anime_retro_1794757319083.jpg';
import seriesKdramaSeoulImg from '../assets/images/series_kdrama_seoul_1794757319734.jpg';
import seriesNovelasDramaImg from '../assets/images/series_novelas_drama_1794757318843.jpg';
import seriesKidsRacingImg from '../assets/images/series_kids_racing_1794757320493.jpg';

export const BUILTIN_CHANNELS: Channel[] = [
  {
    id: 'ch-01',
    number: '01',
    name: '24 Horas RTVE',
    category: 'Noticias',
    streamUrl: 'https://ztnr.rtve.es/ztnr/1694255.m3u8',
    isHls: true,
    country: 'ES',
    language: 'Español',
    currentProgram: 'Informativo 24 Horas en directo',
    nextProgram: 'Análisis Internacional',
    resolutionHint: 'HD Adaptativo',
  },
  {
    id: 'ch-02',
    number: '02',
    name: 'DW Español',
    category: 'Noticias',
    streamUrl: 'https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/index.m3u8',
    isHls: true,
    country: 'DE',
    language: 'Español',
    currentProgram: 'DW Noticias — Edición Internacional',
    nextProgram: 'Enlace Latinoamérica',
    resolutionHint: 'HD Adaptativo',
  },
  {
    id: 'ch-03',
    number: '03',
    name: 'France 24 Español',
    category: 'Noticias',
    streamUrl: 'https://static.france24.com/live/F24_ES_LO_HLS/live_web.m3u8',
    isHls: true,
    country: 'FR',
    language: 'Español',
    currentProgram: 'El Diario de la Actualidad',
    nextProgram: 'A Fondo: Reportajes',
    resolutionHint: 'Eco 480p',
  },
  {
    id: 'ch-04',
    number: '04',
    name: '13C Cultura',
    category: 'Ciencia',
    streamUrl: 'https://origin.dpsgo.com/ssai/event/GI-9cp_bT8KcerLpZwkuhw/master.m3u8',
    isHls: true,
    country: 'CL',
    language: 'Español',
    currentProgram: 'Documentales y Cultura en Vivo',
    nextProgram: 'Rutas Patrimoniales',
    resolutionHint: '360p – 1080p',
  },
  {
    id: 'ch-05',
    number: '05',
    name: '13T Series',
    category: 'Cine',
    streamUrl: 'https://origin.dpsgo.com/ssai/event/f4TrySe8SoiGF8Lu3EIq1g/master.m3u8',
    isHls: true,
    country: 'CL',
    language: 'Español',
    currentProgram: 'Maratón de Series 24/7',
    nextProgram: 'Ficción Nocturna',
    resolutionHint: '360p – 720p',
  },
  {
    id: 'ch-06',
    number: '06',
    name: '13 Kids',
    category: 'Animación',
    streamUrl: 'https://origin.dpsgo.com/ssai/event/LhHrVtyeQkKZ-Ye_xEU75g/master.m3u8',
    isHls: true,
    country: 'CL',
    language: 'Español',
    currentProgram: 'Programación Infantil Continua',
    nextProgram: 'Aventuras Animadas',
    resolutionHint: '360p – 1080p',
  },
  {
    id: 'ch-07',
    number: '07',
    name: 'NASA TV Público',
    category: 'Ciencia',
    streamUrl: 'https://ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8',
    isHls: true,
    country: 'US',
    language: 'Inglés',
    currentProgram: 'Estación Espacial Internacional en Directo',
    nextProgram: 'Crónicas de Exploración Planetaria',
    resolutionHint: '360p – 720p',
  },
  {
    id: 'ch-08',
    number: '08',
    name: 'Red Bull TV',
    category: 'Deportes',
    streamUrl: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
    isHls: true,
    country: 'AT',
    language: 'Inglés',
    currentProgram: 'Aventura & Deportes Extremos 24/7',
    nextProgram: 'Campeonato Mundial de Descenso',
    resolutionHint: 'HD Adaptativo',
  },
  {
    id: 'ch-09',
    number: '09',
    name: 'Cine Abierto HLS',
    category: 'Cine',
    streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    isHls: true,
    country: 'INT',
    language: 'Universal',
    currentProgram: 'Big Buck Bunny (Multi-Bitrate 360p–1080p)',
    nextProgram: 'Selección Independiente',
    resolutionHint: '360p – 1080p',
  },
  {
    id: 'ch-10',
    number: '10',
    name: 'Canal Acero Sci-Fi',
    category: 'Cine',
    streamUrl:
      'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
    isHls: true,
    country: 'NL',
    language: 'Inglés',
    currentProgram: 'Tears of Steel — Ciencia Ficción',
    nextProgram: 'Cortometrajes VFX',
    resolutionHint: '480p – 720p',
  },
];

export const BUILTIN_SERIES: SeriesItem[] = [
  {
    id: 'ser-horizonte',
    title: 'Horizonte Orbital',
    genre: 'Ciencia Ficción · Drama',
    year: 2025,
    ageRating: '13+',
    synopsis:
      'Tras el colapso de las comunicaciones terrestres, una expedición solitaria asciende hacia el anillo orbital abandonado para reactivar la señal de enlace antes del invierno solar.',
    image: heroHorizonImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-hor-101',
            number: 1,
            title: 'Señal en la bruma (HLS Adaptativo)',
            durationLabel: '12 min',
            synopsis:
              'La comandante Vega localiza la baliza de emergencia en la meseta de basalto y establece contacto con la estación central.',
            videoUrl:
              'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
            isHls: true,
          },
          {
            id: 'ep-hor-102',
            number: 2,
            title: 'Órbita silenciosa (HLS Multi-Bitrate)',
            durationLabel: '10 min',
            synopsis:
              'El ascenso al primer módulo revela registros intactos de la tripulación original y un desvío energético inexplicable.',
            videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
            isHls: true,
          },
          {
            id: 'ep-hor-103',
            number: 3,
            title: 'Puente de acero (Elephants Dream)',
            durationLabel: '11 min',
            synopsis:
              'Una tormenta electromagnética obliga a redirigir los reactores auxiliares de forma manual.',
            videoUrl: 'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
            isHls: false,
          },
        ],
      },
      {
        number: 2,
        title: 'Temporada 2',
        episodes: [
          {
            id: 'ep-hor-201',
            number: 1,
            title: 'Retorno al sector norte',
            durationLabel: '10 min',
            synopsis:
              'Seis meses después del reinicio, nuevas coordenadas aparecen transmitidas desde la superficie lunar.',
            videoUrl: 'https://test-streams.mux.dev/pts_shift/master.m3u8',
            isHls: true,
          },
          {
            id: 'ep-hor-202',
            number: 2,
            title: 'Andrómeda — Serie Sci-Fi (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Episodios continuos de la serie clásica de ciencia ficción espacial Andrómeda.',
            videoUrl: 'https://jmp2.uk/plu-5e8db96bccae160007c71eec.m3u8',
            isHls: true,
          },
          {
            id: 'ep-hor-203',
            number: 3,
            title: 'Cosmos Laundromat (Primer Ciclo HD)',
            durationLabel: '12 min',
            synopsis:
              'Cortometraje animado de ciencia ficción surrealista en alta definición.',
            videoUrl:
              'https://archive.org/download/CosmosLaundromatFirstCycle/Cosmos%20Laundromat%20-%20First%20Cycle%20(1080p).mp4',
            isHls: false,
          },
          {
            id: 'ep-hor-204',
            number: 4,
            title: 'El Planeta Fantasma (Clásico Sci-Fi 1961)',
            durationLabel: '82 min',
            synopsis:
              'Película clásica de ciencia ficción espacial de dominio público restaurada.',
            videoUrl:
              'https://archive.org/download/the-phantom-planet-1961/The%20Phantom%20Planet%201961.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-anime-cyber',
    title: 'Código Neo-Tokio',
    genre: 'Anime · Cyberpunk',
    year: 2025,
    ageRating: '13+',
    synopsis:
      'En los distritos nocturnos de Neo-Tokio, pilotos e infiltradores digitales protegen los servidores de memoria contra corporaciones clandestinas. Incluye señales Anime 24/7 y episodios en demanda.',
    image: seriesAnimeCyberImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-anc-101',
            number: 1,
            title: 'Maratón Anime x HIDIVE (Señal 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Emisión continua de series de anime de acción, ciencia ficción y suspenso con calidad adaptativa.',
            videoUrl: 'https://jmp2.uk/stvp-US15000032I',
            isHls: true,
          },
          {
            id: 'ep-anc-102',
            number: 2,
            title: 'Selección FilmRise Anime (Señal 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Bloque continuo de anime clásico y contemporáneo optimizado para reproducción ligera.',
            videoUrl: 'https://jmp2.uk/stvp-US3500004M7',
            isHls: true,
          },
          {
            id: 'ep-anc-103',
            number: 3,
            title: 'Pluto TV Anime — Canal 24/7',
            durationLabel: 'En vivo',
            synopsis:
              'Series de anime en rotación continua con ajuste automático de ancho de banda.',
            videoUrl: 'https://jmp2.uk/plu-5f12136385bccc00070142ed.m3u8',
            isHls: true,
          },
          {
            id: 'ep-anc-104',
            number: 4,
            title: 'Operación Agente 327 (Episodio HD)',
            durationLabel: '4 min',
            synopsis:
              'Misión especial de infiltración con coreografía animada de alto ritmo y audio envolvente.',
            videoUrl:
              'https://archive.org/download/agent-327-operation-barbershop/Agent%20327%20Operation%20Barbershop.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-anime-alas',
    title: 'Alas del Horizonte',
    genre: 'Anime · Aventura',
    year: 2025,
    ageRating: '12+',
    synopsis:
      'Jóvenes navegantes cruzan archipiélagos flotantes en busca de reliquias antiguas y dragones legendarios. Combina señal anime continua con episodios completos bajo demanda.',
    image: seriesAnimeAdventureImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-ana-101',
            number: 1,
            title: "Estrenos It's Anime (Señal 24/7)",
            durationLabel: 'En vivo',
            synopsis:
              'Programación ininterrumpida de anime shonen, fantasía y aventuras para toda hora.',
            videoUrl: 'https://jmp2.uk/stvp-US11000020V',
            isHls: true,
          },
          {
            id: 'ep-ana-102',
            number: 2,
            title: 'La ruta del dragón (Episodio completo)',
            durationLabel: '15 min',
            synopsis:
              'Una joven espadachina desafía las montañas heladas para reencontrarse con su compañero alado.',
            videoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4',
            isHls: false,
          },
          {
            id: 'ep-ana-103',
            number: 3,
            title: 'Ciudadela mecánica (Episodio completo)',
            durationLabel: '11 min',
            synopsis:
              'Travesía por los engranajes internos de una torre suspendida entre las nubes.',
            videoUrl: 'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-kids-llamas',
    title: 'Caminandes: Las Llamas',
    genre: 'Dibujos Infantiles · Comedia',
    year: 2024,
    ageRating: 'ATP',
    synopsis:
      'Koro es una llama inquieta y divertida de la Patagonia que siempre termina en enredos graciosos intentando cruzar caminos, alcanzar frutas deliciosas y hacer nuevos amigos.',
    image: seriesKidsLlamasImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1 — Cortos completos',
        episodes: [
          {
            id: 'ep-lla-101',
            number: 1,
            title: 'Llama Drama: El cruce de la montaña',
            durationLabel: '2 min',
            synopsis:
              'Koro intenta cruzar una solitaria carretera patagónica sin que el tráfico interrumpa su siesta.',
            videoUrl:
              'https://archive.org/download/Caminandes1LlamaDrama/01_llama_drama_1080p.mp4',
            isHls: false,
          },
          {
            id: 'ep-lla-102',
            number: 2,
            title: 'Gran Dillama: La fruta prohibida',
            durationLabel: '3 min',
            synopsis:
              'Una jugosa baya al otro lado de la cerca eléctrica desata el ingenio más cómico de Koro.',
            videoUrl:
              'https://archive.org/download/Caminandes2GranDillama/02_gran_dillama_1080p.mp4',
            isHls: false,
          },
          {
            id: 'ep-lla-103',
            number: 3,
            title: 'Llamigos: Aventura en la nieve',
            durationLabel: '3 min',
            synopsis:
              'En pleno invierno, Koro compite con un pingüino testarudo por un árbol repleto de bayas.',
            videoUrl:
              'https://archive.org/download/CaminandesLlamigos/Caminandes_%20Llamigos-1080p.mp4',
            isHls: false,
          },
        ],
      },
      {
        number: 2,
        title: 'Señal Infantil en Español',
        episodes: [
          {
            id: 'ep-lla-201',
            number: 1,
            title: '13 Kids — Dibujos Animados 24/7 (Español)',
            durationLabel: 'En vivo',
            synopsis:
              'Transmisión continua de dibujos animados y contenido infantil en español.',
            videoUrl:
              'https://origin.dpsgo.com/ssai/event/LhHrVtyeQkKZ-Ye_xEU75g/master.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-clasicos-animados',
    title: 'Guardianes y Clásicos Animados',
    genre: 'Dibujos Infantiles · Clásicos',
    year: 2024,
    ageRating: 'ATP',
    synopsis:
      'Antología remasterizada de dibujos animados clásicos de dominio público y canales infantiles 24/7 con aventuras para ver en familia.',
    image: seriesClassicHeroImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1 — Clásicos',
        episodes: [
          {
            id: 'ep-cla-101',
            number: 1,
            title: 'Superman (1941): El Científico Loco',
            durationLabel: '10 min',
            synopsis:
              'El episodio inaugural clásico de Fleischer Studios donde un rayo gigante amenaza Metrópolis.',
            videoUrl: 'https://archive.org/download/superman_1941/superman_1941_512kb.mp4',
            isHls: false,
          },
          {
            id: 'ep-cla-102',
            number: 2,
            title: 'Popeye conoce a Simbad el Marino',
            durationLabel: '16 min',
            synopsis:
              'Clásico a todo color donde Popeye enfrenta criaturas gigantes en la isla misteriosa.',
            videoUrl:
              'https://archive.org/download/popeye-the-sailor-meets-sinbad-the-sailor-1080p/service-mbrs-ntscrm-00068306-00068306.mp4',
            isHls: false,
          },
          {
            id: 'ep-cla-103',
            number: 3,
            title: 'Félix el Gato: Travesuras clásicas',
            durationLabel: '8 min',
            synopsis:
              'Aventura animada clásica de dominio público restaurada para reproducción fluida.',
            videoUrl:
              'https://archive.org/download/FelixGetsRevenge1922/Felix%20Gets%20Revenge%20%5B1922%5D.mp4',
            isHls: false,
          },
          {
            id: 'ep-cla-104',
            number: 4,
            title: 'Kartoon Channel! (Maratón Infantil 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal continua de dibujos animados y caricaturas familiares con ajuste automático de calidad.',
            videoUrl: 'https://jmp2.uk/stvp-US2900015RO',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-sintel',
    title: 'Crónicas de Sintel',
    genre: 'Fantasía · Aventura',
    year: 2024,
    ageRating: '12+',
    synopsis:
      'En un continente congelado y dividido por antiguos reinos, una joven guerrera recorre ruinas olvidadas buscando al último dragón que rescató cuando era apenas una cría.',
    image: seriesSintelImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-sin-101',
            number: 1,
            title: 'La ceniza y la escama (Película completa)',
            durationLabel: '15 min',
            synopsis:
              'El viaje comienza entre los muros cubiertos de nieve del paso occidental.',
            videoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4',
            isHls: false,
          },
          {
            id: 'ep-sin-102',
            number: 2,
            title: 'El santuario del norte (Avance HD)',
            durationLabel: '1 min',
            synopsis:
              'Secuencia remasterizada del cruce por el valle helado.',
            videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-acero',
    title: 'Lágrimas de Acero',
    genre: 'Cyberpunk · Acción',
    year: 2024,
    ageRating: '16+',
    synopsis:
      'En una Ámsterdam reconstruida tras la guerra sintética, un equipo de ingenieros intenta desactivar una inteligencia híbrida que ha tomado el control de la red energética.',
    image: seriesSteelImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-ste-101',
            number: 1,
            title: 'Protocolo Celia (HLS Adaptativo)',
            durationLabel: '12 min',
            synopsis:
              'El escuadrón ingresa al perímetro bajo lluvia intensa para negociar la liberación del núcleo central.',
            videoUrl:
              'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ste-102',
            number: 2,
            title: 'Lluvia de neón (Elephants Dream)',
            durationLabel: '11 min',
            synopsis:
              'Incursión en la arquitectura mecánica del núcleo central.',
            videoUrl: 'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-primavera',
    title: 'Senderos del Alba',
    genre: 'Dibujos Infantiles · Familiar',
    year: 2023,
    ageRating: 'ATP',
    synopsis:
      'Aventuras animadas en código abierto optimizadas para reproducirse fluidamente en televisores y BoxTV de baja potencia, junto a señal infantil continua.',
    image: seriesSpringImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-pri-101',
            number: 1,
            title: 'El despertar del valle (Big Buck Bunny)',
            durationLabel: '10 min',
            synopsis:
              'En el corazón del bosque alto, la calma matinal se ve interrumpida por un trío de ardillas traviesas.',
            videoUrl:
              'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
            isHls: false,
          },
          {
            id: 'ep-pri-102',
            number: 2,
            title: 'Praderas en movimiento (HLS Ligero)',
            durationLabel: '10 min',
            synopsis:
              'Versión adaptativa con selector de calidad 360p/480p/720p para ahorro de datos.',
            videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
            isHls: true,
          },
          {
            id: 'ep-pri-103',
            number: 3,
            title: 'HappyKids TV (Caricaturas 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal infantil en vivo con canciones, cuentos y series animadas para los más pequeños.',
            videoUrl: 'https://jmp2.uk/stvp-USBC44000072I',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-carga',
    title: 'Carga Crítica',
    genre: 'Suspenso · Industrial',
    year: 2025,
    ageRating: '16+',
    synopsis:
      'En una planta subterránea desconectada de la red estatal, un técnico descubre que las baterías de respaldo siguen alimentando una cámara sellada desde hace veinte años.',
    image: seriesChargeImg,
    seasons: [
      {
        number: 1,
        title: 'Temporada 1',
        episodes: [
          {
            id: 'ep-car-101',
            number: 1,
            title: 'Sector cuatro (Elephants Dream)',
            durationLabel: '11 min',
            synopsis:
              'Las máquinas gigantes del nivel inferior cobran vida al cruzar la compuerta de hormigón.',
            videoUrl: 'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
            isHls: false,
          },
          {
            id: 'ep-car-102',
            number: 2,
            title: 'Ruta de escape (Corto de prueba)',
            durationLabel: '1 min',
            synopsis:
              'Secuencia rápida de calibración de video MP4 para BoxTV.',
            videoUrl: 'https://media.w3.org/2010/05/video/movie_300.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-anime-retro',
    title: 'RetroCrush: Anime Clásico',
    genre: 'Anime · Acción Retro',
    year: 2025,
    ageRating: '13+',
    synopsis:
      'Colección de anime clásico de los años 80 y 90 con mechas, artes marciales y películas animadas en rotación continua 24/7.',
    image: seriesAnimeRetroImg,
    seasons: [
      {
        number: 1,
        title: 'Señales Anime 24/7',
        episodes: [
          {
            id: 'ep-ret-101',
            number: 1,
            title: 'RetroCrush Anime Clásico (1080p)',
            durationLabel: 'En vivo',
            synopsis:
              'Maratón de anime clásico de acción y aventuras retro de los estudios japoneses más icónicos.',
            videoUrl:
              'https://linear-899.frequency.stream/dist/cineverse/899/hls/master/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ret-102',
            number: 2,
            title: 'Pluto TV Anime Acción (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Batallas shonen, torneos y series de acción animada sin interrupciones.',
            videoUrl: 'https://jmp2.uk/plu-604b79c558393100078faeef.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ret-103',
            number: 3,
            title: 'Pluto TV Anime Películas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Largometrajes animados y especiales de anime en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-67ed8f7e443f0671bc2b2368.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ret-104',
            number: 4,
            title: 'Pluto TV Anime Clásicos (Canal Alterno)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal adicional con episodios consecutivos de series anime populares.',
            videoUrl: 'https://jmp2.uk/plu-5812b7d3249444e05d09cc49.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-kdrama-seoul',
    title: 'Crónicas de Seúl: K-Drama',
    genre: 'Drama · K-Drama',
    year: 2025,
    ageRating: '13+',
    synopsis:
      'Selección de dramas coreanos e internacionales en emisión continua, ideales para maratones nocturnos con calidad adaptable para BoxTV.',
    image: seriesKdramaSeoulImg,
    seasons: [
      {
        number: 1,
        title: 'Señales de Drama',
        episodes: [
          {
            id: 'ep-kdr-101',
            number: 1,
            title: 'K-Drama by CJ ENM (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Dramas coreanos románticos, familiares y de suspenso directamente desde Seúl.',
            videoUrl: 'https://jmp2.uk/stvp-US17000164B',
            isHls: true,
          },
          {
            id: 'ep-kdr-102',
            number: 2,
            title: 'BBC Drama — Series Británicas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Miniseries de época, misterio y suspenso en emisión continua.',
            videoUrl: 'https://jmp2.uk/stvp-US3700005GP',
            isHls: true,
          },
          {
            id: 'ep-kdr-103',
            number: 3,
            title: 'Pluto TV Cine Drama (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Historias dramáticas y cine independiente con bitrate adaptable.',
            videoUrl: 'https://jmp2.uk/plu-5f1210d14ae1f80007bafb1d.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-novelas-es',
    title: 'Pasiones y Novelas Clásicas',
    genre: 'Drama · Español',
    year: 2025,
    ageRating: '13+',
    synopsis:
      'Las grandes telenovelas y series dramáticas en español reunidas en señales continuas listas para ver desde el sofá sin cortes.',
    image: seriesNovelasDramaImg,
    seasons: [
      {
        number: 1,
        title: 'Canales de Novelas en Español',
        episodes: [
          {
            id: 'ep-nov-101',
            number: 1,
            title: 'Telemundo Telenovelas Clásicas (Español)',
            durationLabel: 'En vivo',
            synopsis:
              'Capítulos inolvidables de las producciones más recordadas en español.',
            videoUrl: 'https://jmp2.uk/plu-5cf96cc422df39f1a338d165.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-102',
            number: 2,
            title: 'Pluto TV Novelas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Maratón diario de telenovelas románticas y drama familiar.',
            videoUrl: 'https://jmp2.uk/plu-5f512365abe1f50007d3ff56.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-103',
            number: 3,
            title: 'Televisa Telenovelas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Historias clásicas y contemporáneas en emisión ininterrumpida.',
            videoUrl: 'https://televisa-televisa-1-it.samsung.wurl.tv/playlist.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-kids-mundo',
    title: 'Mundo Animado Infantil',
    genre: 'Dibujos Infantiles · Comedia',
    year: 2025,
    ageRating: 'ATP',
    synopsis:
      'Bloque infantil con Mr. Bean Animado en español, Hot Wheels Action, Pluto TV Kids, Caillou y caricaturas retro para los más pequeños.',
    image: seriesKidsRacingImg,
    seasons: [
      {
        number: 1,
        title: 'Dibujos y Series Infantiles 24/7',
        episodes: [
          {
            id: 'ep-mun-101',
            number: 1,
            title: 'Mr. Bean Animado — Español (1080p)',
            durationLabel: 'En vivo',
            synopsis:
              'Las ocurrencias animadas de Mr. Bean y su inseparable Teddy en español.',
            videoUrl:
              'https://amg00627-amg00627c30-rakuten-es-3990.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanescc-rakutenes/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-mun-102',
            number: 2,
            title: 'Hot Wheels Action (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Carreras extremas, pistas acrobáticas y aventuras animadas para niños.',
            videoUrl: 'https://jmp2.uk/stvp-US2900013AY',
            isHls: true,
          },
          {
            id: 'ep-mun-103',
            number: 3,
            title: 'Pluto TV Kids (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Programación infantil variada con series y caricaturas todo el día.',
            videoUrl: 'https://jmp2.uk/plu-5ad8d54be738977e2c310940.m3u8',
            isHls: true,
          },
          {
            id: 'ep-mun-104',
            number: 4,
            title: 'Pluto TV Retro Toons (Caricaturas Clásicas)',
            durationLabel: 'En vivo',
            synopsis:
              'Caricaturas nostálgicas de todas las épocas optimizadas para BoxTV.',
            videoUrl: 'https://jmp2.uk/plu-5c5c2b9d8002db3c3e0b1c6d.m3u8',
            isHls: true,
          },
          {
            id: 'ep-mun-105',
            number: 5,
            title: 'Caillou y Aventuras Preescolares',
            durationLabel: 'En vivo',
            synopsis:
              'Historias tranquilas, canciones y aprendizajes para edad preescolar.',
            videoUrl: 'https://jmp2.uk/stvp-USBD50000048H',
            isHls: true,
          },
        ],
      },
    ],
  },
];
