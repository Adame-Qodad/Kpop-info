import type { KpopGeneration, KpopTerm } from '../types'

export const kpopGenerations: KpopGeneration[] = [
  {
    id: 'gen1',
    name: '1ère génération',
    period: 'Fin des années 1990 – début 2000',
    characteristics: [
      'Premiers groupes idols modernes en Corée du Sud',
      'Influence du hip-hop et du R&B américain',
      'Début du système de trainees dans les agences',
      'Popularité principalement locale',
    ],
    notableGroups: ['H.O.T.', 'Sechs Kies', 'S.E.S.', 'Fin.K.L.', 'g.o.d'],
  },
  {
    id: 'gen2',
    name: '2ème génération',
    period: '2003 – 2012',
    characteristics: [
      'Expansion de la Hallyu (vague coréenne) en Asie',
      'Développement des concepts de groupe variés',
      'Essor des émissions musicales télévisées',
      'Premières tournées internationales en Asie',
    ],
    notableGroups: ['TVXQ!', 'Super Junior', 'Girls\' Generation', 'BIGBANG', 'Wonder Girls', '2NE1', 'SHINee'],
  },
  {
    id: 'gen3',
    name: '3ème génération',
    period: '2012 – 2018',
    characteristics: [
      'Explosion mondiale de la K-pop via les réseaux sociaux',
      'Production musicale et chorégraphies de plus en plus sophistiquées',
      'Importance croissante de YouTube et des plateformes de streaming',
      'Fandoms globaux organisés et actifs',
    ],
    notableGroups: ['BTS', 'EXO', 'TWICE', 'BLACKPINK', 'SEVENTEEN', 'GOT7', 'Red Velvet'],
  },
  {
    id: 'gen4',
    name: '4ème génération',
    period: '2019 – 2023',
    characteristics: [
      'Records de ventes et de streaming mondiaux',
      'Concepts avant-gardistes et expérimentaux',
      'Dominance sur TikTok et les plateformes courtes',
      'Fusion de genres musicaux internationaux',
    ],
    notableGroups: ['Stray Kids', 'aespa', 'ENHYPEN', 'ITZY', '(G)I-DLE', 'TXT', 'NewJeans'],
  },
  {
    id: 'gen5',
    name: '5ème génération',
    period: '2024 – présent',
    characteristics: [
      'Nouvelle vague de groupes avec une présence digitale native',
      'Innovation dans les formats de contenu et l\'interaction fans-artistes',
      'Diversification des marchés cibles mondiaux',
      'Influence croissante sur la mode et la culture pop globale',
    ],
    notableGroups: ['ZEROBASEONE', 'RIIZE', 'ILLIT', 'TWS', 'BABYMONSTER'],
  },
]

export const kpopTerms: KpopTerm[] = [
  {
    term: 'Comeback',
    definition:
      'Retour d\'un artiste ou d\'un groupe avec une nouvelle musique après une période de promotion précédente. Un comeback inclut généralement un album, un MV et des performances télévisées.',
  },
  {
    term: 'Bias',
    definition:
      'Membre préféré d\'un groupe dans le cœur d\'un fan. C\'est la personne que l\'on soutient le plus particulièrement.',
  },
  {
    term: 'Bias Wrecker',
    definition:
      'Membre qui menace la place du bias — celui qui, par son charme soudain, fait hésiter un fan sur son membre préféré.',
  },
  {
    term: 'Maknae',
    definition:
      'Le membre le plus jeune d\'un groupe. En Corée, le maknae a souvent un rôle particulier au sein de la dynamique du groupe.',
  },
  {
    term: 'Leader',
    definition:
      'Membre désigné pour guider le groupe, représenter l\'équipe lors d\'interviews et maintenir la cohésion. Tous les groupes n\'en ont pas un officiellement nommé.',
  },
  {
    term: 'Trainee',
    definition:
      'Apprenti artiste sous contrat avec une agence, en formation avant un éventuel début. La période de trainee peut durer de quelques mois à plus de dix ans.',
  },
  {
    term: 'MV',
    definition:
      'Music Video — clip vidéo officiel accompagnant une chanson. Les MV de K-pop sont réputés pour leur production soignée et leurs concepts visuels.',
  },
  {
    term: 'Dance Practice',
    definition:
      'Vidéo montrant les membres répétant la chorégraphie officielle d\'une chanson, généralement filmée en studio avec un plan fixe.',
  },
  {
    term: 'Lightstick',
    definition:
      'Baton lumineux officiel d\'un fandom, utilisé lors des concerts pour créer des océans de lumière synchronisés aux couleurs du groupe.',
  },
  {
    term: 'Fandom',
    definition:
      'Communauté de fans d\'un artiste ou d\'un groupe. Chaque fandom a généralement un nom officiel (ex : ARMY pour BTS).',
  },
  {
    term: 'Album',
    definition:
      'Projet musical complet, généralement 8 pistes ou plus. En K-pop, les albums incluent souvent des photobooks, photocards et autres goodies.',
  },
  {
    term: 'Mini Album',
    definition:
      'Également appelé EP, contient généralement entre 4 et 7 pistes. Format très courant pour les comebacks en K-pop.',
  },
  {
    term: 'Single',
    definition:
      'Sortie centrée sur une ou deux pistes principales, sans album complet. Peut être un single digital ou un single album (CD physique).',
  },
  {
    term: 'Photocard',
    definition:
      'Carte collectible avec la photo d\'un membre, incluse aléatoirement dans les albums physiques. Objet très prisé par les collectionneurs.',
  },
]
