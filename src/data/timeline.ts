import type { TimelineEvent } from '../types'

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'formation',
    date: '2010',
    year: 2010,
    title: 'Formation du groupe',
    description:
      'Bang Si-hyuk fonde Big Hit Entertainment et commence à recruter des trainees pour former un groupe de hip-hop. RM est le premier membre recruté, suivi progressivement par les six autres.',
    image: '/images/bts/bts-group.svg',
    highlight: true,
  },
  {
    id: 'debut',
    date: '13 juin 2013',
    year: 2013,
    title: 'Débuts officiels',
    description:
      'BTS (Bangtan Sonyeondan) débute avec le single album « 2 Cool 4 Skool » et le titre « No More Dream ». Le groupe est présenté comme un septuor hip-hop avec une identité axée sur la jeunesse coréenne.',
    image: '/images/bts/bts-debut.svg',
    highlight: true,
  },
  {
    id: 'early-years',
    date: '2013–2015',
    year: 2014,
    title: 'Premières années',
    description:
      'Sortie des albums « O!RUL8,2? », « Skool Luv Affair » et « Dark & Wild ». BTS développe sa base de fans en Corée du Sud et commence à se faire connaître pour ses performances énergiques et ses paroles engagées.',
    image: '/images/albums/skool-luv-affair.svg',
  },
  {
    id: 'hyyh',
    date: '2015–2016',
    year: 2015,
    title: 'The Most Beautiful Moment in Life',
    description:
      'La série « HYYH » (The Most Beautiful Moment in Life Pt. 1 & 2) marque un tournant artistique. « I Need U » et « Run » deviennent des hits majeurs. BTS remporte sa première victoire dans une émission musicale avec « I Need U ».',
    image: '/images/albums/hyyh-pt1.svg',
    highlight: true,
  },
  {
    id: 'wings',
    date: 'Octobre 2016',
    year: 2016,
    title: 'Wings',
    description:
      'Premier album studio complet « Wings », inspiré du roman « Demian » de Hermann Hesse. Chaque membre a une chanson solo. L\'album se vend à plus d\'un million de copies, établissant BTS comme force majeure de la K-pop.',
    image: '/images/albums/wings.svg',
    highlight: true,
  },
  {
    id: 'love-yourself',
    date: '2017–2018',
    year: 2017,
    title: 'Série Love Yourself',
    description:
      'Trilogie « Love Yourself » (Her, Tear, Answer) avec le message « Love Myself » en partenariat avec l\'UNICEF. « DNA » et « Fake Love » connaissent un succès mondial. BTS devient le premier groupe K-pop à performer aux American Music Awards (2017).',
    image: '/images/albums/love-yourself-tear.svg',
    highlight: true,
  },
  {
    id: 'international',
    date: '2018–2019',
    year: 2018,
    title: 'Percée internationale',
    description:
      'L\'album « Love Yourself: Tear » entre n°1 au Billboard 200 — première pour un groupe K-pop. BTS remplit des stades dans le monde entier avec la tournée « Love Yourself ». Discours à l\'ONU (2018) et performance au Grammy Awards (2019).',
    image: '/images/bts/bts-un.svg',
    highlight: true,
  },
  {
    id: 'map-of-the-soul',
    date: '2019–2020',
    year: 2019,
    title: 'Map of the Soul',
    description:
      'Série « Map of the Soul » inspirée des travaux de Carl Jung. « Boy With Luv » avec Halsey bat des records de vues YouTube. « Map of the Soul: 7 » consolide la domination mondiale du groupe.',
    image: '/images/albums/mots-7.svg',
  },
  {
    id: 'dynamite',
    date: 'Août 2020',
    year: 2020,
    title: 'Dynamite',
    description:
      'Premier single entièrement en anglais « Dynamite ». Premier n°1 au Billboard Hot 100 pour BTS. Le MV bat le record de vues YouTube en 24 heures. Nomination aux Grammy Awards.',
    image: '/images/albums/dynamite.svg',
    highlight: true,
  },
  {
    id: 'butter',
    date: 'Mai 2021',
    year: 2021,
    title: 'Butter',
    description:
      '« Butter » domine le Billboard Hot 100 pendant 10 semaines non consécutives. Performance aux Grammy Awards 2021. BTS devient ambassadeur de la présidence sud-coréenne pour la COP26 et la culture.',
    image: '/images/albums/butter.svg',
    highlight: true,
  },
  {
    id: 'permission-to-dance',
    date: 'Juillet 2021',
    year: 2021,
    title: 'Permission to Dance',
    description:
      'Single « Permission to Dance » en collaboration avec la BBC pour célébrer les Jeux olympiques de Tokyo. Message d\'espoir post-pandémie. Performance devant l\'Assemblée générale de l\'ONU (2021).',
    image: '/images/albums/permission-to-dance.svg',
  },
  {
    id: 'proof',
    date: 'Juin 2022',
    year: 2022,
    title: 'Proof — Anthologie',
    description:
      'Album anthologique « Proof » célébrant 9 ans de carrière, incluant trois nouveaux titres dont « Yet To Come ». BTS annonce une pause groupée pour permettre les projets solo et le service militaire.',
    image: '/images/albums/proof.svg',
    highlight: true,
  },
  {
    id: 'solo-era',
    date: '2022–2023',
    year: 2022,
    title: 'Période solo',
    description:
      'Chaque membre lance des projets solo : « Jack In The Box » (j-hope), « Indigo » (RM), « Layover » (V), « GOLDEN » (Jung Kook), « Face » et « Muse » (Jimin), « D-DAY » (SUGA), « The Astronaut » (Jin). Succès records sur les charts mondiaux.',
    image: '/images/bts/bts-solo.svg',
  },
  {
    id: 'military',
    date: '2022–2025',
    year: 2023,
    title: 'Service militaire',
    description:
      'Les membres de BTS s\'acquittent de leur service militaire obligatoire en Corée du Sud, conformément à la loi coréenne. Jin est le premier à s\'enrôler (décembre 2022), suivi par les autres membres.',
    image: '/images/bts/bts-military.svg',
  },
  {
    id: 'return',
    date: '2025',
    year: 2025,
    title: 'Retour et nouvelle ère',
    description:
      'Fin progressive du service militaire des membres. BTS annonce son retour complet en 2026 avec une tournée mondiale « Arirang » et de nouveaux projets groupés, marquant une nouvelle ère pour le septuor.',
    image: '/images/bts/bts-return.svg',
    highlight: true,
  },
]
