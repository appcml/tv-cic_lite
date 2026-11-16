import type { Channel, MovieItem, SeriesItem } from '../types';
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
import seriesAnimeShonenImg from '../assets/images/series_anime_shonen_1794855975835.jpg';
import seriesAnimeDetectiveImg from '../assets/images/series_anime_detective_1794855976829.jpg';
import seriesKidsCartoonboxImg from '../assets/images/series_kids_cartoonbox_1794855977267.jpg';
import seriesScifiStarfleetImg from '../assets/images/series_scifi_starfleet_1794855977505.jpg';
import seriesMysteryNoirImg from '../assets/images/series_mystery_noir_1794855978076.jpg';
import seriesActionClassicImg from '../assets/images/series_action_classic_1794855978653.jpg';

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
    language: 'Inglés',
    imdbId: 'tt2285752',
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
    language: 'Inglés',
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
    language: 'Inglés',
    imdbId: 'tt1727587',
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
    language: 'Español',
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
    language: 'Inglés',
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
    language: 'Inglés',
    imdbId: 'tt1727587',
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
    language: 'Inglés',
    imdbId: 'tt2285752',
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
    language: 'Inglés',
    imdbId: 'tt1254207',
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
    language: 'Inglés',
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
    language: 'Inglés',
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
    language: 'Coreano',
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
            title: 'Pluto TV Dramas Coreanos Teen (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Dramas juveniles coreanos y romances asiáticos en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-6661d5424b10960008599fa3.m3u8',
            isHls: true,
          },
          {
            id: 'ep-kdr-104',
            number: 4,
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
    language: 'Español',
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
            title: 'Pluto TV Novelas LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Maratón diario de telenovelas románticas y drama familiar en español.',
            videoUrl: 'https://jmp2.uk/plu-5dcde0cc2efd2700090b7ff4.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-103',
            number: 3,
            title: 'Pluto TV Novelas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal alternativa con episodios continuos de telenovelas populares.',
            videoUrl: 'https://jmp2.uk/plu-5f512365abe1f50007d3ff56.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-104',
            number: 4,
            title: 'RCN Novelas en Vivo (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Telenovelas y dramas colombianos e hispanos transmitidos todo el día.',
            videoUrl: 'https://cdnlive.klicgo.net/rcnnovelas/live/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-105',
            number: 5,
            title: 'Televisa Telenovelas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Historias clásicas y contemporáneas en emisión ininterrumpida.',
            videoUrl: 'https://televisa-televisa-1-it.samsung.wurl.tv/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-nov-106',
            number: 6,
            title: 'Canela TV — Series y Novelas (1080p)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal gratuita en español con series, dramas y programación latina.',
            videoUrl: 'https://d3cx6yargdnl7q.cloudfront.net/canelatv.m3u8',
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
    language: 'Español',
    imdbId: 'tt0280277',
    synopsis:
      'Bloque infantil con Mr. Bean Animado en español, Hot Wheels Action, Pluto TV Kids, Caillou y caricaturas retro para los más pequeños.',
    image: 'https://images.metahub.space/poster/medium/tt0280277/img',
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
  {
    id: 'ser-naruto-onepiece',
    title: 'Naruto y One Piece (Español)',
    genre: 'Anime · Shonen Español',
    year: 2025,
    ageRating: '12+',
    language: 'Español',
    imdbId: 'tt0988824',
    synopsis:
      'Maratón gratuito 24/7 con las señales oficiales de Naruto, Naruto Shippuden y One Piece en español latino y España.',
    image: 'https://images.metahub.space/poster/medium/tt0988824/img',
    seasons: [
      {
        number: 1,
        title: 'Señales Shonen en Español',
        episodes: [
          {
            id: 'ep-shn-101',
            number: 1,
            title: 'Naruto en Español (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Episodios continuos de Naruto Uzumaki en la Aldea Oculta de la Hoja.',
            videoUrl: 'https://jmp2.uk/plu-5ee92e72fb286e0007285fec.m3u8',
            isHls: true,
          },
          {
            id: 'ep-shn-102',
            number: 2,
            title: 'Naruto Shippuden — LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Las misiones de la segunda parte de Naruto con calidad adaptable.',
            videoUrl: 'https://jmp2.uk/plu-64c92f965580090008084968.m3u8',
            isHls: true,
          },
          {
            id: 'ep-shn-103',
            number: 3,
            title: 'Naruto Shippuden — Señal Alterna (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal secundaria continua de Naruto Shippuden en español.',
            videoUrl: 'https://jmp2.uk/plu-64c92fea3c3344000869e8a9.m3u8',
            isHls: true,
          },
          {
            id: 'ep-shn-104',
            number: 4,
            title: 'One Piece Latinoamérica (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Luffy y la tripulación del Sombrero de Paja rumbo al Grand Line.',
            videoUrl: 'https://jmp2.uk/plu-5ff4b9ccf938f8000779eb99.m3u8',
            isHls: true,
          },
          {
            id: 'ep-shn-105',
            number: 5,
            title: 'One Piece España (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Emisión ininterrumpida de One Piece en castellano.',
            videoUrl: 'https://jmp2.uk/plu-680ba8992472a7200a183eb5.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-yugioh-conan',
    title: 'Yu-Gi-Oh! y Detective Conan',
    genre: 'Anime · Aventura',
    year: 2025,
    ageRating: '12+',
    language: 'Español',
    imdbId: 'tt0249327',
    synopsis:
      'Duelos de cartas, misterios por resolver y bloques continuos de anime en español y latino desde plataformas FAST gratuitas.',
    image: 'https://images.metahub.space/poster/medium/tt0249327/img',
    seasons: [
      {
        number: 1,
        title: 'Anime de Misterio y Duelos 24/7',
        episodes: [
          {
            id: 'ep-yug-101',
            number: 1,
            title: 'Yu-Gi-Oh! en Español (Rakuten TV 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Capítulos continuos de Yu-Gi-Oh! en español con streaming fluido.',
            videoUrl:
              'https://amg01796-amg01796c18-rakuten-es-7491.playouts.now.amagi.tv/playlist/amg01796-fastmediafast-yugiohees-rakutenes/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-yug-102',
            number: 2,
            title: 'Detective Conan — Serie Clásica (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Casos policiales y enigmas de Shinichi Kudo en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-629a066860ef810008267b70.m3u8',
            isHls: true,
          },
          {
            id: 'ep-yug-103',
            number: 3,
            title: 'Pluto TV Anime LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Selección latinoamericana de anime de acción, fantasía y aventura.',
            videoUrl: 'https://jmp2.uk/plu-5dcde17bf6591d0009839e02.m3u8',
            isHls: true,
          },
          {
            id: 'ep-yug-104',
            number: 4,
            title: 'MAX Anime — Maratón 24/7',
            durationLabel: 'En vivo',
            synopsis:
              'Señal continua dedicada a series japonesas clásicas y modernas.',
            videoUrl: 'https://cdnlive.klicgo.net/maxanime/live/playlist.m3u8',
            isHls: true,
          },
          {
            id: 'ep-yug-105',
            number: 5,
            title: 'Anime x HIDIVE — Señal 2 (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Estrenos y títulos destacados de catálogo anime gratuito.',
            videoUrl: 'https://jmp2.uk/plu-6793eaa4bc03978b9bc63db1.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-avatar-nick',
    title: 'Avatar, Tortugas Ninja y Sonic',
    genre: 'Dibujos Infantiles · Aventura',
    year: 2025,
    ageRating: 'ATP',
    language: 'Español',
    imdbId: 'tt0417299',
    synopsis:
      'Las series animadas de acción favoritas de varias generaciones: Avatar La Leyenda de Aang, Tortugas Ninja, Sonic y clásicos de los 90.',
    image: 'https://images.metahub.space/poster/medium/tt0417299/img',
    seasons: [
      {
        number: 1,
        title: 'Aventura Animada 24/7',
        episodes: [
          {
            id: 'ep-ava-101',
            number: 1,
            title: 'Avatar: La Leyenda de Aang (Español 24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Aang, Katara y Sokka dominan los cuatro elementos en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-6759ee82bd523200083b4f0f.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ava-102',
            number: 2,
            title: 'Tortugas Ninja — TMNT (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Leonardo, Raphael, Donatello y Michelangelo defienden la ciudad.',
            videoUrl: 'https://jmp2.uk/plu-62619405c733e8000732d1fe.m3u8',
            isHls: true,
          },
          {
            id: 'ep-ava-103',
            number: 3,
            title: 'Sonic TV — Aventuras de Sonic (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Velocidad y humor con el erizo azul más famoso de los videojuegos.',
            videoUrl:
              'https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2260',
            isHls: true,
          },
          {
            id: 'ep-ava-104',
            number: 4,
            title: "90's Kids — Caricaturas Clásicas (24/7)",
            durationLabel: 'En vivo',
            synopsis:
              'Maratón nostálgico con series animadas icónicas de los años 90.',
            videoUrl: 'https://jmp2.uk/plu-6452c814939a590008567a3b.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-bob-esponja',
    title: 'Bob Esponja y Club Nick',
    genre: 'Dibujos Infantiles · Comedia',
    year: 2025,
    ageRating: 'ATP',
    language: 'Español',
    imdbId: 'tt0206512',
    synopsis:
      'Diversión sin pausa con Bob Esponja Pantalones Cuadrados, ¡Oye Arnold!, Garfield y Doraemon en señales ligeras para toda la familia.',
    image: 'https://images.metahub.space/poster/medium/tt0206512/img',
    seasons: [
      {
        number: 1,
        title: 'Caricaturas 24/7',
        episodes: [
          {
            id: 'ep-bob-101',
            number: 1,
            title: 'Bob Esponja Pantalones Cuadrados (720p)',
            durationLabel: 'En vivo',
            synopsis:
              'Episodios continuos en Fondo de Bikini con calidad adaptable.',
            videoUrl: 'https://jmp2.uk/plu-6254598f5083f800076d8563.m3u8',
            isHls: true,
          },
          {
            id: 'ep-bob-102',
            number: 2,
            title: 'Bob Esponja — Señal Alterna (720p)',
            durationLabel: 'En vivo',
            synopsis:
              'Segunda señal continua de Bob Esponja y Patricio Estrella.',
            videoUrl: 'https://jmp2.uk/plu-5f1aca0b4e448e00075e7c5e.m3u8',
            isHls: true,
          },
          {
            id: 'ep-bob-103',
            number: 3,
            title: '¡Oye Arnold! — Hey Arnold! (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Las historias clásicas de Arnold, Helga y Gerald en el vecindario.',
            videoUrl: 'https://jmp2.uk/plu-66c79221b1a34600087e264d.m3u8',
            isHls: true,
          },
          {
            id: 'ep-bob-104',
            number: 4,
            title: 'Garfield y sus Amigos (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Las ocurrencias de Garfield, Odie y la granja Orson.',
            videoUrl: 'https://jmp2.uk/plu-677f927554f43dad4b3258aa.m3u8',
            isHls: true,
          },
          {
            id: 'ep-bob-105',
            number: 5,
            title: 'Doraemon — Canal 3Cat (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'El gato cósmico del futuro y sus inventos para Nobita.',
            videoUrl:
              'https://fast-tailor.3catdirectes.cat/v1/channel/doraemon/hls.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-reino-infantil',
    title: 'El Reino Infantil y Pequeños',
    genre: 'Dibujos Infantiles · Familiar',
    year: 2025,
    ageRating: 'ATP',
    language: 'Español',
    synopsis:
      'Canciones, cuentos y dibujos seguros en español para los más pequeños de la casa, optimizados para TV Box y celular.',
    image: seriesSpringImg,
    seasons: [
      {
        number: 1,
        title: 'Infantil en Español 24/7',
        episodes: [
          {
            id: 'ep-rei-101',
            number: 1,
            title: 'El Reino Infantil — Pluto TV (Español)',
            durationLabel: 'En vivo',
            synopsis:
              'La Granja de Zenón, canciones infantiles y rondas animadas 24/7.',
            videoUrl: 'https://jmp2.uk/plu-6523f672a6c38300088cb807.m3u8',
            isHls: true,
          },
          {
            id: 'ep-rei-102',
            number: 2,
            title: 'El Reino Infantil — Señal 2 (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Programación infantil musical y educativa en español.',
            videoUrl: 'https://jmp2.uk/plu-66fedd65d7de140008dccd66.m3u8',
            isHls: true,
          },
          {
            id: 'ep-rei-103',
            number: 3,
            title: 'Pluto TV Junior LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Series animadas tranquilas para edad preescolar en español.',
            videoUrl: 'https://jmp2.uk/plu-5dcde2ac4bc6c500094ab45b.m3u8',
            isHls: true,
          },
          {
            id: 'ep-rei-104',
            number: 4,
            title: 'Pluto TV Kids LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Dibujos animados y entretenimiento infantil latinoamericano.',
            videoUrl: 'https://jmp2.uk/plu-5dd6dae8ce788b0009eaf77b.m3u8',
            isHls: true,
          },
          {
            id: 'ep-rei-105',
            number: 5,
            title: 'Canal Infantil Extremadura (Español)',
            durationLabel: 'En vivo',
            synopsis:
              'Programación infantil abierta de televisión pública española.',
            videoUrl: 'https://cdn-canalextremadura.watchity.net/fast2/master.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-star-trek',
    title: 'Star Trek y Galáctica: Flota Estelar',
    genre: 'Ciencia Ficción · Espacio',
    year: 2025,
    ageRating: '12+',
    language: 'Español',
    imdbId: 'tt0060028',
    synopsis:
      'Viajes interestelares clásicos y modernos con Star Trek en español latino, su versión animada, Battlestar Galactica y cine de ciencia ficción.',
    image: 'https://images.metahub.space/poster/medium/tt0060028/img',
    seasons: [
      {
        number: 1,
        title: 'Señales Sci-Fi 24/7',
        episodes: [
          {
            id: 'ep-str-101',
            number: 1,
            title: 'Star Trek en Español LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Misiones de la flota estelar dobladas al español en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-5ec5761aabe4690007f6e047.m3u8',
            isHls: true,
          },
          {
            id: 'ep-str-102',
            number: 2,
            title: 'Star Trek: Series Animadas (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Aventuras animadas del universo Star Trek con baja latencia.',
            videoUrl: 'https://jmp2.uk/plu-69492467ae33e24d916e56cf.m3u8',
            isHls: true,
          },
          {
            id: 'ep-str-103',
            number: 3,
            title: 'Battlestar Galactica — Serie 24/7',
            durationLabel: 'En vivo',
            synopsis:
              'La flota sobreviviente huye de los Cylon en busca de la Tierra.',
            videoUrl: 'https://jmp2.uk/plu-69d7ebff029c431826bd328e.m3u8',
            isHls: true,
          },
          {
            id: 'ep-str-104',
            number: 4,
            title: 'Cine Sci-Fi by Pluto TV (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Películas y especiales de ciencia ficción espacial sin interrupciones.',
            videoUrl: 'https://jmp2.uk/plu-60c34592c911890007f29a73.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-sherlock-1954',
    title: 'Sherlock Holmes (Serie Clásica 1954)',
    genre: 'Misterio · Dominio Público',
    year: 1954,
    ageRating: '12+',
    language: 'Inglés',
    imdbId: 'tt0046642',
    synopsis:
      'Serie clásica de 1954 protagonizada por Ronald Howard en dominio público (Archive.org), con capítulos completos bajo demanda y señal 24/7.',
    image: 'https://images.metahub.space/poster/medium/tt0046642/img',
    seasons: [
      {
        number: 1,
        title: 'Temporada 1 — Episodios VOD',
        episodes: [
          {
            id: 'ep-shl-101',
            number: 1,
            title: 'La herencia Cunningham (T1·E01)',
            durationLabel: '26 min',
            synopsis:
              'Una joven heredera pide ayuda en Baker Street tras el misterioso fallecimiento de su padre.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E01_Cunningham%20Heritage.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-102',
            number: 2,
            title: 'El caso de Lady Beryl (T1·E02)',
            durationLabel: '26 min',
            synopsis:
              'Un crimen dentro de una mansión aristocrática pone a prueba las deducciones de Holmes.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E02_Lady%20Beryl.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-103',
            number: 3,
            title: 'El arma de Pensilvania (T1·E03)',
            durationLabel: '26 min',
            synopsis:
              'Un arma antigua vincula un robo en Londres con un secreto en Norteamérica.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E03_Pennsylvania%20Gun%20.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-104',
            number: 4,
            title: 'La vaquera de Texas (T1·E04)',
            durationLabel: '26 min',
            synopsis:
              'Una visitante estadounidense llega a Londres envuelta en una coartada imposible.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E04_Texas%20Cowgirl%20.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-105',
            number: 5,
            title: 'El fantasma beligerante (T1·E05)',
            durationLabel: '26 min',
            synopsis:
              'El Dr. Watson investiga un fenómeno espectral que oculta un plan delictivo.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E05_Belligerant%20Ghost.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-106',
            number: 6,
            title: 'La bailarina tímida (T1·E06)',
            durationLabel: '26 min',
            synopsis:
              'Desapariciones tras bambalinas en un teatro londinense llaman la atención de Scotland Yard.',
            videoUrl:
              'https://archive.org/download/the-adventures-of-sherlock-holmes-s-03-e-01-reluctant-carpenter/The%20Adventures%20of%20Sherlock%20Holmes_S01E06_Shy%20Ballerina%20.mp4',
            isHls: false,
          },
        ],
      },
      {
        number: 2,
        title: 'Casos Extra + Señal 24/7',
        episodes: [
          {
            id: 'ep-shl-201',
            number: 1,
            title: 'El carpintero reacio (Ep. 21)',
            durationLabel: '26 min',
            synopsis:
              'Un artesano es contratado a medianoche para construir una misteriosa caja.',
            videoUrl:
              'https://archive.org/download/25.-the-case-of-the-violent-suitor/21.%20The%20Case%20of%20the%20Reluctant%20Carpenter.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-202',
            number: 2,
            title: 'La profecía mortal (Ep. 22)',
            durationLabel: '26 min',
            synopsis:
              'Una predicción inquietante amenaza la vida de un coleccionista de antigüedades.',
            videoUrl:
              'https://archive.org/download/25.-the-case-of-the-violent-suitor/22.%20The%20Case%20of%20the%20Deadly%20Prophecy.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-203',
            number: 3,
            title: 'El enigma del tren nocturno (Ep. 24)',
            durationLabel: '26 min',
            synopsis:
              'Un pasajero desaparece de un vagón cerrado en pleno recorrido nocturno.',
            videoUrl:
              'https://archive.org/download/25.-the-case-of-the-violent-suitor/24.%20The%20Case%20of%20the%20Night%20Train%20Riddle.mp4',
            isHls: false,
          },
          {
            id: 'ep-shl-204',
            number: 4,
            title: 'Pluto TV Sherlock — Canal 24/7',
            durationLabel: 'En vivo',
            synopsis:
              'Señal continua dedicada a misterios e historias de Sherlock Holmes.',
            videoUrl: 'https://jmp2.uk/plu-5dc2c00abfed110009d97243.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-one-step-beyond',
    title: 'Al Otro Lado (One Step Beyond)',
    genre: 'Misterio · Ciencia Ficción',
    year: 1959,
    ageRating: '13+',
    language: 'Inglés',
    imdbId: 'tt0052442',
    synopsis:
      'Antología clásica de televisión de dominio público sobre fenómenos inexplicables, premoniciones y sucesos paranormales inspirados en hechos reales.',
    image: 'https://images.metahub.space/poster/medium/tt0052442/img',
    seasons: [
      {
        number: 1,
        title: 'Episodios Completos + Señal',
        episodes: [
          {
            id: 'ep-osb-101',
            number: 1,
            title: 'El cuarto oscuro (The Dark Room)',
            durationLabel: '25 min',
            synopsis:
              'Una fotógrafa descubre imágenes imposibles al revelar sus placas en el laboratorio.',
            videoUrl:
              'https://archive.org/download/OSB-04_The_Dark_Room/OSB-04_The_Dark_Room.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-102',
            number: 2,
            title: 'Prueba en Locust Street',
            durationLabel: '25 min',
            synopsis:
              'Una familia queda atrapada en su hogar ante un fenómeno inexplicable.',
            videoUrl:
              'https://archive.org/download/OSB-24_Ordeal_on_Locust_Street/OSB-24_Ordeal_on_Locust_Street.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-103',
            number: 3,
            title: 'Mensaje de Clara',
            durationLabel: '25 min',
            synopsis:
              'Una carta olvidada guía a una mujer hasta un secreto enterrado décadas atrás.',
            videoUrl:
              'https://archive.org/download/OSB-30_Message_from_Clara/OSB-30_Message_from_Clara.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-104',
            number: 4,
            title: 'Ilusión (T2·E01)',
            durationLabel: '25 min',
            synopsis:
              'Visiones recurrentes anticipan un incidente que nadie más puede ver.',
            videoUrl:
              'https://archive.org/download/S2E1Delusion/S2E1%20-%20Delusion.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-105',
            number: 5,
            title: 'La noche del crimen (T2·E05)',
            durationLabel: '25 min',
            synopsis:
              'Un testimonio imposible coincide con detalles ocultos de una investigación.',
            videoUrl:
              'https://archive.org/download/S2E5NIGHTOFTHEKILL/S2E5%20-%20%20NIGHT%20OF%20THE%20KILL.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-106',
            number: 6,
            title: 'El Explorador (T2·E26)',
            durationLabel: '25 min',
            synopsis:
              'Un aviador extraviado en el desierto recibe ayuda de una fuente inexplicable.',
            videoUrl:
              'https://archive.org/download/S2E26THEEXPLORER/S2E26%20-%20THE%20EXPLORER.mp4',
            isHls: false,
          },
          {
            id: 'ep-osb-107',
            number: 7,
            title: 'Misterios sin Resolver en Español (Pluto TV)',
            durationLabel: 'En vivo',
            synopsis:
              'Señal continua en español con enigmas históricos y casos sin resolver.',
            videoUrl: 'https://jmp2.uk/plu-5f4d882d5233170007ee880e.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-accion-retro',
    title: 'MacGyver, NCIS y Acción 24/7',
    genre: 'Acción · Series Clásicas',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    imdbId: 'tt0088559',
    synopsis:
      'Grandes clásicos de acción, investigación criminal y nostalgia televisiva en señales continuas gratuitas: MacGyver, NCIS, Walker, Sabrina y Beverly Hills 90210.',
    image: 'https://images.metahub.space/poster/medium/tt0088559/img',
    seasons: [
      {
        number: 1,
        title: 'Series en Emisión Continua',
        episodes: [
          {
            id: 'ep-acr-101',
            number: 1,
            title: 'MacGyver en Español LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Ingeniosas escapadas y misiones de Angus MacGyver sin depender de armas.',
            videoUrl: 'https://jmp2.uk/plu-63eb95baa99571000898a078.m3u8',
            isHls: true,
          },
          {
            id: 'ep-acr-102',
            number: 2,
            title: 'NCIS: Criminología Naval LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'El equipo del agente Gibbs resuelve casos complejos en emisión continua.',
            videoUrl: 'https://jmp2.uk/plu-63eb947c4e83e70008ab877b.m3u8',
            isHls: true,
          },
          {
            id: 'ep-acr-103',
            number: 3,
            title: 'Walker, Texas Ranger (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Acción clásica y artes marciales en las carreteras de Texas.',
            videoUrl: 'https://jmp2.uk/plu-635659445b4c4700076d2ad1.m3u8',
            isHls: true,
          },
          {
            id: 'ep-acr-104',
            number: 4,
            title: 'Sabrina, la Bruja Adolescente (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Comedia fantástica familiar con Sabrina, Hilda, Zelda y Salem.',
            videoUrl: 'https://jmp2.uk/plu-66276091cee0d900085fe053.m3u8',
            isHls: true,
          },
          {
            id: 'ep-acr-105',
            number: 5,
            title: 'Beverly Hills, 90210 (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Clásico drama juvenil de los años 90 en emisión ininterrumpida.',
            videoUrl: 'https://jmp2.uk/plu-5f4d83e0a382c00007bc02e7.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-robin-hood',
    title: 'Las Aventuras de Robin Hood (1955)',
    genre: 'Fantasía · Aventura',
    year: 1955,
    ageRating: 'ATP',
    language: 'Inglés',
    imdbId: 'tt0047706',
    synopsis:
      'Serie británica de aventuras medievales de dominio público (Archive.org) ambientada en el bosque de Sherwood junto al Pequeño Juan y Lady Marian.',
    image: 'https://images.metahub.space/poster/medium/tt0047706/img',
    seasons: [
      {
        number: 1,
        title: 'Episodios Completos VOD',
        episodes: [
          {
            id: 'ep-rob-101',
            number: 1,
            title: 'Ep. 10: La prueba de Sherwood (The Ordeal)',
            durationLabel: '25 min',
            synopsis:
              'Robin debe demostrar su lealtad para defender una aldea frente a los hombres del Sheriff.',
            videoUrl:
              'https://archive.org/download/Robin_Hood_10_The_Ordeal/Robin_Hood_10_The_Ordeal.mp4',
            isHls: false,
          },
          {
            id: 'ep-rob-102',
            number: 2,
            title: 'Ep. 32: Misión secreta (Secret Mission)',
            durationLabel: '25 min',
            synopsis:
              'Un mensaje cifrado obliga a Robin Hood a infiltrarse en el castillo de Nottingham.',
            videoUrl:
              'https://archive.org/download/Robin_Hood_32_Secret_Mission/Robin_Hood_32_Secret_Mission.mp4',
            isHls: false,
          },
          {
            id: 'ep-rob-103',
            number: 3,
            title: 'Ep. 66: El tesoro de York (The York Treasure)',
            durationLabel: '25 min',
            synopsis:
              'Una caravana real transporta impuestos injustos por los caminos del norte.',
            videoUrl:
              'https://archive.org/download/Robin_Hood_66_-_The_York_Treasure/Robin_Hood_66_-_The_York_Treasure.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-beverly-hillbillies',
    title: 'Los Beverly Ricos (Clásico 1962)',
    genre: 'Comedia · Dominio Público',
    year: 1962,
    ageRating: 'ATP',
    language: 'Inglés',
    imdbId: 'tt0055662',
    synopsis:
      'La inolvidable comedia familiar clásica (Archive.org) sobre la familia Clampett tras descubrir petróleo y mudarse a una mansión en Beverly Hills.',
    image: 'https://images.metahub.space/poster/medium/tt0055662/img',
    seasons: [
      {
        number: 1,
        title: 'Temporada 1 — Episodios Completos',
        episodes: [
          {
            id: 'ep-bev-101',
            number: 1,
            title: 'T1·E01: Petróleo en la montaña',
            durationLabel: '25 min',
            synopsis:
              'Jed Clampett dispara por accidente y descubre un yacimiento que cambia su vida.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E01%20-%20The%20Clampetts%20Strike%20Oil.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-102',
            number: 2,
            title: 'T1·E02: Instalándose en Beverly Hills',
            durationLabel: '25 min',
            synopsis:
              'La familia llega con su camioneta antigua a la vecindad más lujosa de California.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E02%20-%20Getting%20Settled.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-103',
            number: 3,
            title: 'T1·E03: De vuelta en la cabaña',
            durationLabel: '25 min',
            synopsis:
              'La abuela Clampett intenta adaptar sus costumbres rurales a la nueva mansión.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E03%20-%20Meanwhile%2C%20Back%20at%20the%20Cabin.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-104',
            number: 4,
            title: 'T1·E04: Conociendo a la Sra. Drysdale',
            durationLabel: '25 min',
            synopsis:
              'Choque cómico de personalidades entre los Clampett y sus elegantes vecinos.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E04%20-%20The%20Clampetts%20Meet%20Mrs.%20Drysdale.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-105',
            number: 5,
            title: 'T1·E05: Jed compra acciones',
            durationLabel: '25 min',
            synopsis:
              'Un malentendido financiero pone nervioso al banquero Milburn Drysdale.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E05%20-%20Jed%20Buys%20Stock.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-106',
            number: 6,
            title: 'T1·E06: Noche de Halloween',
            durationLabel: '25 min',
            synopsis:
              'La familia confunde los disfraces de sus vecinos con una visita sobrenatural.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E06%20-%20Trick%20or%20Treat.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-107',
            number: 7,
            title: 'T1·E07: Los sirvientes de la mansión',
            durationLabel: '25 min',
            synopsis:
              'Los Clampett creen que el personal contratado necesita ayuda con las tareas.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E07%20-%20The%20Servants.mp4',
            isHls: false,
          },
          {
            id: 'ep-bev-108',
            number: 8,
            title: 'T1·E08: Jethro va a la escuela',
            durationLabel: '25 min',
            synopsis:
              'Jethro intenta cursar sexto grado causando revuelo en el colegio privado.',
            videoUrl:
              'https://archive.org/download/TheBeverlyHillbillies/The%20Beverly%20Hillbillies/Season%201/The%20Beverly%20Hillbillies%20-%20S01E08%20-%20Jethro%20Goes%20to%20School.mp4',
            isHls: false,
          },
        ],
      },
    ],
  },
  {
    id: 'ser-comedia-southpark',
    title: 'South Park, La Niñera y Sitcoms',
    genre: 'Comedia · Español',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    imdbId: 'tt0121955',
    synopsis:
      'Maratón gratuito de humor y comedias de situación: South Park LatAm, Comedy Central en Español, La Niñera y comedias españolas.',
    image: 'https://images.metahub.space/poster/medium/tt0121955/img',
    seasons: [
      {
        number: 1,
        title: 'Canales de Comedia 24/7',
        episodes: [
          {
            id: 'ep-cmd-101',
            number: 1,
            title: 'South Park en Español LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Capítulos continuos de animación satírica en español latino.',
            videoUrl: 'https://jmp2.uk/plu-609ae5cd48d3200007b0a98e.m3u8',
            isHls: true,
          },
          {
            id: 'ep-cmd-102',
            number: 2,
            title: 'Comedy Central en Español (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Series de comedia, stand-up y humor continuo en español.',
            videoUrl: 'https://jmp2.uk/plu-5cf96dad1652631e36d43320.m3u8',
            isHls: true,
          },
          {
            id: 'ep-cmd-103',
            number: 3,
            title: 'Comedy Central Pluto TV LatAm (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Sitcoms y programación cómica latinoamericana 24 horas.',
            videoUrl: 'https://jmp2.uk/plu-5ffcc21a432945000762d06b.m3u8',
            isHls: true,
          },
          {
            id: 'ep-cmd-104',
            number: 4,
            title: 'La Niñera — The Nanny (24/7)',
            durationLabel: 'En vivo',
            synopsis:
              'Las ocurrencias de Fran Fine en la residencia Sheffield.',
            videoUrl: 'https://jmp2.uk/plu-6391cef9edb23c0008598cee.m3u8',
            isHls: true,
          },
          {
            id: 'ep-cmd-105',
            number: 5,
            title: 'Comedia Made in Spain (Pluto TV)',
            durationLabel: 'En vivo',
            synopsis:
              'Comedias y series españolas en emisión continua gratuita.',
            videoUrl: 'https://jmp2.uk/plu-5f1abce155a03d0007718834.m3u8',
            isHls: true,
          },
        ],
      },
    ],
  },
];

export const BUILTIN_MOVIES: MovieItem[] = [
  {
    id: 'mov-tears-of-steel',
    title: 'Tears of Steel',
    genre: 'Ciencia Ficción · Acción',
    year: 2012,
    ageRating: '13+',
    language: 'Inglés',
    imdbId: 'tt2285752',
    durationLabel: '12 min',
    synopsis:
      'En una Ámsterdam futurista, un grupo de ingenieros intenta contener una inteligencia artificial que amenaza la ciudad.',
    image: seriesSteelImg,
    videoUrl:
      'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
    isHls: true,
  },
  {
    id: 'mov-sintel',
    title: 'Sintel: La Búsqueda del Dragón',
    genre: 'Fantasía · Aventura',
    year: 2010,
    ageRating: '12+',
    language: 'Inglés',
    imdbId: 'tt1727587',
    durationLabel: '15 min',
    synopsis:
      'Una joven guerrera recorre tierras heladas para reencontrarse con el dragón que salvó en su juventud.',
    image: seriesSintelImg,
    videoUrl: 'https://archive.org/download/Sintel/sintel-2048-surround_512kb.mp4',
    isHls: false,
  },
  {
    id: 'mov-big-buck-bunny',
    title: 'Big Buck Bunny',
    genre: 'Animación · Comedia',
    year: 2008,
    ageRating: 'ATP',
    language: 'Inglés',
    imdbId: 'tt1254207',
    durationLabel: '10 min',
    synopsis:
      'Clásico animado abierto sobre un conejo pacífico que responde con ingenio a las travesuras de tres roedores.',
    image: seriesSpringImg,
    videoUrl:
      'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
    isHls: false,
  },
  {
    id: 'mov-cosmos-laundromat',
    title: 'Cosmos Laundromat',
    genre: 'Ciencia Ficción · Animación',
    year: 2015,
    ageRating: '13+',
    language: 'Inglés',
    imdbId: 'tt4952320',
    durationLabel: '12 min',
    synopsis:
      'En una isla desierta, una oveja abatida recibe una propuesta surrealista de un misterioso viajero.',
    image: heroHorizonImg,
    videoUrl:
      'https://archive.org/download/CosmosLaundromatFirstCycle/Cosmos%20Laundromat%20-%20First%20Cycle%20(1080p).mp4',
    isHls: false,
  },
  {
    id: 'mov-phantom-planet',
    title: 'El Planeta Fantasma (1961)',
    genre: 'Ciencia Ficción · Clásico',
    year: 1961,
    ageRating: 'ATP',
    language: 'Inglés',
    imdbId: 'tt0055294',
    durationLabel: '82 min',
    synopsis:
      'Película clásica de ciencia ficción de dominio público sobre astronautas atrapados en un asteroide misterioso.',
    image: 'https://images.metahub.space/poster/medium/tt0055294/img',
    videoUrl:
      'https://archive.org/download/the-phantom-planet-1961/The%20Phantom%20Planet%201961.mp4',
    isHls: false,
  },
  {
    id: 'mov-pluto-cine-clasico',
    title: 'Pluto TV Cine Clásico (24/7)',
    genre: 'Cine Clásico · 24/7',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Maratón continuo de grandes clásicos cinematográficos en emisión abierta gratuita.',
    image: seriesMysteryNoirImg,
    videoUrl: 'https://jmp2.uk/plu-609059dc63be6e0007b4eca6.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-cine-crimen',
    title: 'Pluto TV Cine Crimen (24/7)',
    genre: 'Terror y Suspenso · 24/7',
    year: 2025,
    ageRating: '16+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Thrillers policiacos, cine negro y suspenso criminal las 24 horas del día.',
    image: seriesActionClassicImg,
    videoUrl: 'https://jmp2.uk/plu-624af40c004f8000079b784d.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-cine-terror',
    title: 'Pluto TV Cine Terror LatAm (24/7)',
    genre: 'Terror y Suspenso · 24/7',
    year: 2025,
    ageRating: '16+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Cine de terror, suspenso sobrenatural y culto en español latino 24/7.',
    image: seriesChargeImg,
    videoUrl: 'https://jmp2.uk/plu-5dcddf1ed95e740009fef7ab.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-cine-comedia',
    title: 'Pluto TV Cine Comedia LatAm (24/7)',
    genre: 'Comedia · 24/7',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Películas de humor y comedia familiar en español listas para disfrutar.',
    image: seriesKidsRacingImg,
    videoUrl: 'https://jmp2.uk/plu-5dcdde78f080d900098550e4.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-cine-romance',
    title: 'Pluto TV Comedias Románticas (24/7)',
    genre: 'Drama y Romance · 24/7',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Historias románticas y comedias sentimentales en transmisión continua.',
    image: seriesNovelasDramaImg,
    videoUrl: 'https://jmp2.uk/plu-655b5d865812e80008843bd1.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-anime-movies',
    title: 'Pluto TV Anime Películas (24/7)',
    genre: 'Animación y Clásicos · 24/7',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Largometrajes animados japoneses de acción, fantasía y ciencia ficción.',
    image: seriesAnimeDetectiveImg,
    videoUrl: 'https://jmp2.uk/plu-67ed8f7e443f0671bc2b2368.m3u8',
    isHls: true,
  },
  {
    id: 'mov-pluto-scifi',
    title: 'Pluto TV Cine Sci-Fi (24/7)',
    genre: 'Ciencia Ficción · 24/7',
    year: 2025,
    ageRating: '13+',
    language: 'Español',
    durationLabel: 'En vivo',
    synopsis:
      'Cine futurista, invasiones espaciales y distopías en señal abierta 24/7.',
    image: heroHorizonImg,
    videoUrl: 'https://jmp2.uk/plu-60c34592c911890007f29a73.m3u8',
    isHls: true,
  },
];
