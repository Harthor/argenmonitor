// ============================================================================
// Senadores de la Nacion Argentina — datos oficiales del Senado
// Fuente: https://www.senado.gob.ar/senadores/listados/agrupados-por-bloques
// 72 senadores, 14 bloques. Asistencia y alineamiento son valores demo.
// ============================================================================

export const senatorLawmakers = [
  // ---- LA LIBERTAD AVANZA (21) ----
  {
    id: "abdala", name: "Bartolome Abdala", photo: "assets/photos/abdala.gif",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "San Luis",
    role: "Senador nacional", attendance: 90, govAlignment: 91,
    lastUpdate: "2026-03-10", alert: "Alineamiento alto, con foco en gobernabilidad.",
    themes: {
      economia: { stance: "A favor", confidence: "Alta" },
      jubilaciones: { stance: "En revision", confidence: "Baja" },
      universidades: { stance: "En revision", confidence: "Baja" },
      transparencia: { stance: "A favor", confidence: "Media" },
      provincias: { stance: "A favor", confidence: "Media" },
    },
  },
  {
    id: "almeida-romina", name: "Romina Maria Almeida",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Entre Rios",
    role: "Senadora nacional", attendance: 88, govAlignment: 90,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "alvarez-rivero-carmen", name: "Carmen Alvarez Rivero",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Cordoba",
    role: "Senadora nacional", attendance: 91, govAlignment: 88,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "arrascaeta-ivanna", name: "Ivanna Marcela Arrascaeta",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "San Luis",
    role: "Senadora nacional", attendance: 86, govAlignment: 92,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "atauche", name: "Ezequiel Atauche", photo: "assets/photos/atauche.gif",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Jujuy",
    role: "Senador nacional", attendance: 94, govAlignment: 93,
    lastUpdate: "2026-03-10", alert: "Controla agenda y negociacion de quorum en el Senado.",
    themes: {
      economia: { stance: "A favor", confidence: "Alta" },
      jubilaciones: { stance: "En revision", confidence: "Baja" },
      universidades: { stance: "En revision", confidence: "Baja" },
      transparencia: { stance: "A favor", confidence: "Media" },
      provincias: { stance: "A favor", confidence: "Alta" },
    },
  },
  {
    id: "bedia-vilma", name: "Vilma Facunda Bedia",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Jujuy",
    role: "Senadora nacional", attendance: 87, govAlignment: 89,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "benegas-lynch-joaquin", name: "Joaquin Alberto Benegas Lynch",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Entre Rios",
    role: "Senador nacional", attendance: 85, govAlignment: 94,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "bullrich-patricia", name: "Patricia Bullrich",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "CABA",
    role: "Presidenta de bloque", attendance: 89, govAlignment: 97,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "cervi-mario", name: "Mario Pablo Cervi",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Neuquen",
    role: "Senador nacional", attendance: 86, govAlignment: 86,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "coto-agustin", name: "Agustin Pedro Coto",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Tierra del Fuego",
    role: "Senador nacional", attendance: 84, govAlignment: 88,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "fullone-enzo", name: "Enzo Paolo Fullone",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Rio Negro",
    role: "Senador nacional", attendance: 87, govAlignment: 85,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "godoy-juan-cruz", name: "Juan Cruz Godoy",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Chaco",
    role: "Senador nacional", attendance: 88, govAlignment: 90,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "guzman-coraita-gonzalo", name: "Gonzalo Guzman Coraita",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Salta",
    role: "Senador nacional", attendance: 90, govAlignment: 87,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "juez-luis", name: "Luis Alfredo Juez",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Cordoba",
    role: "Senador nacional", attendance: 93, govAlignment: 82,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "monte-de-oca-belen", name: "Maria Belen Monte de Oca",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Tierra del Fuego",
    role: "Senadora nacional", attendance: 85, govAlignment: 91,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "monteverde-agustin", name: "Agustin Anibal Monteverde",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "CABA",
    role: "Senador nacional", attendance: 92, govAlignment: 95,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "marquez-nadia", name: "Nadia Judith Marquez",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Neuquen",
    role: "Senadora nacional", attendance: 86, govAlignment: 89,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "olivera-lucero-bruno", name: "Bruno Antonio Olivera Lucero",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "San Juan",
    role: "Senador nacional", attendance: 87, govAlignment: 93,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "orozco-maria-emilia", name: "Maria Emilia Orozco",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Salta",
    role: "Senadora nacional", attendance: 89, govAlignment: 86,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "pagotto-juan-carlos", name: "Juan Carlos Pagotto",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "La Rioja",
    role: "Senador nacional", attendance: 85, govAlignment: 90,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "paoltroni-francisco", name: "Francisco Manuel Paoltroni",
    chamber: "Senado", bloc: "La Libertad Avanza", province: "Formosa",
    role: "Senador nacional", attendance: 91, govAlignment: 84,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- JUSTICIALISTA (21) ----
  {
    id: "bahl-adan", name: "Adan Humberto Bahl",
    chamber: "Senado", bloc: "Justicialista", province: "Entre Rios",
    role: "Senador nacional", attendance: 86, govAlignment: 12,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "bensusan-daniel", name: "Daniel Pablo Bensusan",
    chamber: "Senado", bloc: "Justicialista", province: "La Pampa",
    role: "Senador nacional", attendance: 88, govAlignment: 14,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "capitanich-jorge", name: "Jorge Milton Capitanich",
    chamber: "Senado", bloc: "Justicialista", province: "Chaco",
    role: "Senador nacional", attendance: 85, govAlignment: 8,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "corpacci-lucia", name: "Lucia Benigna Corpacci",
    chamber: "Senado", bloc: "Justicialista", province: "Catamarca",
    role: "Senadora nacional", attendance: 90, govAlignment: 15,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "de-pedro-eduardo", name: "Eduardo Enrique de Pedro",
    chamber: "Senado", bloc: "Justicialista", province: "Buenos Aires",
    role: "Senador nacional", attendance: 87, govAlignment: 9,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "di-tullio-juliana", name: "Juliana Di Tullio",
    chamber: "Senado", bloc: "Justicialista", province: "Buenos Aires",
    role: "Senadora nacional", attendance: 92, govAlignment: 7,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "fernandez-sagasti-anabel", name: "Anabel Fernandez Sagasti",
    chamber: "Senado", bloc: "Justicialista", province: "Mendoza",
    role: "Senadora nacional", attendance: 91, govAlignment: 10,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "gimenez-navarro-celeste", name: "Maria Celeste Gimenez Navarro",
    chamber: "Senado", bloc: "Justicialista", province: "San Juan",
    role: "Senadora nacional", attendance: 84, govAlignment: 16,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "gonzalez-maria-teresa", name: "Maria Teresa Gonzalez",
    chamber: "Senado", bloc: "Justicialista", province: "Formosa",
    role: "Senadora nacional", attendance: 89, govAlignment: 11,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "kirchner-alicia", name: "Alicia Kirchner",
    chamber: "Senado", bloc: "Justicialista", province: "Santa Cruz",
    role: "Senadora nacional", attendance: 82, govAlignment: 6,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "lewandowski-marcelo", name: "Marcelo Nestor Lewandowski",
    chamber: "Senado", bloc: "Justicialista", province: "Santa Fe",
    role: "Senador nacional", attendance: 93, govAlignment: 13,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "linares-carlos", name: "Carlos Alberto Linares",
    chamber: "Senado", bloc: "Justicialista", province: "Chubut",
    role: "Senador nacional", attendance: 86, govAlignment: 18,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "lopez-maria-florencia", name: "Maria Florencia Lopez",
    chamber: "Senado", bloc: "Justicialista", province: "La Rioja",
    role: "Senadora nacional", attendance: 88, govAlignment: 14,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "lopez-candida", name: "Candida Cristina Lopez",
    chamber: "Senado", bloc: "Justicialista", province: "Tierra del Fuego",
    role: "Senadora nacional", attendance: 83, govAlignment: 11,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "manzur-juan-luis", name: "Juan Luis Manzur",
    chamber: "Senado", bloc: "Justicialista", province: "Tucuman",
    role: "Senador nacional", attendance: 80, govAlignment: 20,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "marks-ana", name: "Ana Ines Marks",
    chamber: "Senado", bloc: "Justicialista", province: "Rio Negro",
    role: "Senadora nacional", attendance: 87, govAlignment: 12,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "mayans", name: "Jose Mayans", photo: "assets/photos/mayans.gif",
    chamber: "Senado", bloc: "Justicialista", province: "Formosa",
    role: "Presidente de bloque", attendance: 93, govAlignment: 10,
    lastUpdate: "2026-03-11", alert: "Oposicion dura, relevante para medir resistencia institucional.",
    themes: {
      economia: { stance: "En contra", confidence: "Alta" },
      jubilaciones: { stance: "A favor", confidence: "Media" },
      universidades: { stance: "A favor", confidence: "Alta" },
      transparencia: { stance: "Negociable", confidence: "Baja" },
      provincias: { stance: "En contra", confidence: "Media" },
    },
  },
  {
    id: "neder-jose-emilio", name: "Jose Emilio Neder",
    chamber: "Senado", bloc: "Justicialista", province: "Santiago del Estero",
    role: "Senador nacional", attendance: 84, govAlignment: 19,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "recalde-mariano", name: "Mariano Recalde",
    chamber: "Senado", bloc: "Justicialista", province: "CABA",
    role: "Senador nacional", attendance: 90, govAlignment: 8,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "soria-martin", name: "Martin Ignacio Soria",
    chamber: "Senado", bloc: "Justicialista", province: "Rio Negro",
    role: "Senador nacional", attendance: 85, govAlignment: 9,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "unac-sergio", name: "Sergio Mauricio Unac",
    chamber: "Senado", bloc: "Justicialista", province: "San Juan",
    role: "Senador nacional", attendance: 82, govAlignment: 17,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- UCR (10) ----
  {
    id: "abad-maximiliano", name: "Maximiliano Abad",
    chamber: "Senado", bloc: "UCR", province: "Buenos Aires",
    role: "Senador nacional", attendance: 90, govAlignment: 48,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "fama-flavio", name: "Flavio Sergio Fama",
    chamber: "Senado", bloc: "UCR", province: "Catamarca",
    role: "Senador nacional", attendance: 87, govAlignment: 55,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "galaretto-eduardo", name: "Eduardo Horacio Galaretto",
    chamber: "Senado", bloc: "UCR", province: "Santa Fe",
    role: "Senador nacional", attendance: 89, govAlignment: 52,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "juri-mariana", name: "Mariana Juri",
    chamber: "Senado", bloc: "UCR", province: "Mendoza",
    role: "Senadora nacional", attendance: 91, govAlignment: 50,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "kroneberger-daniel", name: "Daniel Ricardo Kroneberger",
    chamber: "Senado", bloc: "UCR", province: "La Pampa",
    role: "Senador nacional", attendance: 86, govAlignment: 45,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "losada-carolina", name: "Carolina Losada",
    chamber: "Senado", bloc: "UCR", province: "Santa Fe",
    role: "Senadora nacional", attendance: 93, govAlignment: 58,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "schneider-silvana", name: "Silvana Lorena Schneider",
    chamber: "Senado", bloc: "UCR", province: "Chaco",
    role: "Senadora nacional", attendance: 85, govAlignment: 42,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "suarez-rodolfo", name: "Rodolfo Alejandro Suarez",
    chamber: "Senado", bloc: "UCR", province: "Mendoza",
    role: "Senador nacional", attendance: 88, govAlignment: 60,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "valenzuela-mercedes", name: "Mercedes Gabriela Valenzuela",
    chamber: "Senado", bloc: "UCR", province: "Corrientes",
    role: "Senadora nacional", attendance: 84, govAlignment: 46,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "vischi-eduardo", name: "Eduardo Alejandro Vischi",
    chamber: "Senado", bloc: "UCR", province: "Corrientes",
    role: "Presidente de bloque", attendance: 92, govAlignment: 53,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- FRENTE PRO (3) ----
  {
    id: "cristina-andrea", name: "Andrea Marcela Cristina",
    chamber: "Senado", bloc: "Frente Pro", province: "Chubut",
    role: "Senadora nacional", attendance: 90, govAlignment: 68,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "goerling-lara-enrique", name: "Enrique Martin Goerling Lara",
    chamber: "Senado", bloc: "Frente Pro", province: "Misiones",
    role: "Presidente de bloque", attendance: 88, govAlignment: 72,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "huala-victoria", name: "Maria Victoria Huala",
    chamber: "Senado", bloc: "Frente Pro", province: "La Pampa",
    role: "Senadora nacional", attendance: 86, govAlignment: 65,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- CONVICCION FEDERAL (3) ----
  {
    id: "andrada-guillermo", name: "Guillermo Eduardo Andrada",
    chamber: "Senado", bloc: "Conviccion Federal", province: "Catamarca",
    role: "Senador nacional", attendance: 85, govAlignment: 38,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "mendoza-sandra", name: "Sandra Mariela Mendoza",
    chamber: "Senado", bloc: "Conviccion Federal", province: "Tucuman",
    role: "Senadora nacional", attendance: 87, govAlignment: 42,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "moises-carolina", name: "Maria Carolina Moises",
    chamber: "Senado", bloc: "Conviccion Federal", province: "Jujuy",
    role: "Presidenta de bloque", attendance: 90, govAlignment: 35,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- FRENTE CIVICO POR SANTIAGO (2) ----
  {
    id: "moreno-elia", name: "Elia Esther Del Carmen Moreno",
    chamber: "Senado", bloc: "Frente Civico por Santiago", province: "Santiago del Estero",
    role: "Senadora nacional", attendance: 86, govAlignment: 32,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "zamora-gerardo", name: "Gerardo Zamora",
    chamber: "Senado", bloc: "Frente Civico por Santiago", province: "Santiago del Estero",
    role: "Presidente de bloque", attendance: 84, govAlignment: 28,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- FRENTE RENOVADOR DE LA CONCORDIA SOCIAL (2) ----
  {
    id: "arce-carlos", name: "Carlos Omar Arce",
    chamber: "Senado", bloc: "Frente Renovador de la Concordia Social", province: "Misiones",
    role: "Presidente de bloque", attendance: 89, govAlignment: 38,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "rojas-decut-sonia", name: "Sonia Elizabeth Rojas Decut",
    chamber: "Senado", bloc: "Frente Renovador de la Concordia Social", province: "Misiones",
    role: "Senadora nacional", attendance: 87, govAlignment: 35,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- JUSTICIA SOCIAL FEDERAL (2) ----
  {
    id: "rejal-jesus", name: "Jesus Fernando Rejal",
    chamber: "Senado", bloc: "Justicia Social Federal", province: "La Rioja",
    role: "Senador nacional", attendance: 82, govAlignment: 25,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "salino-fernando", name: "Fernando Aldo Salino",
    chamber: "Senado", bloc: "Justicia Social Federal", province: "San Luis",
    role: "Presidente de bloque", attendance: 85, govAlignment: 30,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- PROVINCIAS UNIDAS (2) ----
  {
    id: "espinola-carlos", name: "Carlos Mauricio Espinola",
    chamber: "Senado", bloc: "Provincias Unidas", province: "Corrientes",
    role: "Presidente de bloque", attendance: 88, govAlignment: 48,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "vigo-alejandra", name: "Alejandra Maria Vigo",
    chamber: "Senado", bloc: "Provincias Unidas", province: "Cordoba",
    role: "Senadora nacional", attendance: 90, govAlignment: 45,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- MOVERE POR SANTA CRUZ (2) ----
  {
    id: "carambia-jose", name: "Jose Maria Carambia",
    chamber: "Senado", bloc: "Movere por Santa Cruz", province: "Santa Cruz",
    role: "Presidente de bloque", attendance: 80, govAlignment: 22,
    lastUpdate: "2026-03-10", themes: {},
  },
  {
    id: "gadano-natalia", name: "Natalia Elena Gadano",
    chamber: "Senado", bloc: "Movere por Santa Cruz", province: "Santa Cruz",
    role: "Senadora nacional", attendance: 83, govAlignment: 18,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- DESPIERTA CHUBUT (1) ----
  {
    id: "terenzi-edith", name: "Edith Elizabeth Terenzi",
    chamber: "Senado", bloc: "Despierta Chubut", province: "Chubut",
    role: "Senadora nacional", attendance: 85, govAlignment: 40,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- INDEPENDENCIA (1) ----
  {
    id: "avila-beatriz", name: "Beatriz Luisa Avila",
    chamber: "Senado", bloc: "Independencia", province: "Tucuman",
    role: "Senadora nacional", attendance: 87, govAlignment: 35,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- LA NEUQUINIDAD (1) ----
  {
    id: "corroza-julieta", name: "Julieta Corroza",
    chamber: "Senado", bloc: "La Neuquinidad", province: "Neuquen",
    role: "Senadora nacional", attendance: 86, govAlignment: 30,
    lastUpdate: "2026-03-10", themes: {},
  },

  // ---- PRIMERO LOS SALTENOS (1) ----
  {
    id: "royon-flavia", name: "Flavia Gabriela Royon",
    chamber: "Senado", bloc: "Primero los Saltenos", province: "Salta",
    role: "Senadora nacional", attendance: 88, govAlignment: 50,
    lastUpdate: "2026-03-10", themes: {},
  },
];
