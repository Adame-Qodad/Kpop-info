import type { BT21Character } from '../types'

export const bt21Characters: BT21Character[] = [
  {
    id: 'koya',
    name: 'KOYA',
    memberId: 'rm',
    memberName: 'RM',
    description:
      'Koya est un koala intelligent et rêveur, créé par RM. Il s\'endort souvent en pleine réflexion profonde, perdant parfois son nœud dans son sommeil. Il représente la nature calme et réfléchie de RM.',
    personality: 'Intelligent, rêveur, calme, studieux',
    image: '/images/bt21/koya.svg',
    color: '#6366f1',
  },
  {
    id: 'rj',
    name: 'RJ',
    memberId: 'jin',
    memberName: 'Jin',
    description:
      'RJ est un alpaga doux et gourmand, créé par Jin. Il cuisine avec passion et mange avec appétit. Son apparence moelleuse cache une personnalité chaleureuse et généreuse.',
    personality: 'Gourmand, doux, sociable, affectueux',
    image: '/images/bt21/rj.svg',
    color: '#ec4899',
  },
  {
    id: 'shooky',
    name: 'SHOOKY',
    memberId: 'suga',
    memberName: 'SUGA',
    description:
      'Shooky est un petit biscuit au gingembre au caractère fort, créé par SUGA. Malgré sa petite taille, il est courageux et déterminé. Il déteste le lait — comme SUGA.',
    personality: 'Courageux, têtu, indépendant, passionné',
    image: '/images/bt21/shooky.svg',
    color: '#8b5cf6',
  },
  {
    id: 'mang',
    name: 'MANG',
    memberId: 'j-hope',
    memberName: 'j-hope',
    description:
      'Mang est un cheval de danse énergique avec un masque mystérieux, créé par j-hope. Il ne retire jamais son masque, ajoutant une touche d\'intrigue à sa personnalité joyeuse et dansante.',
    personality: 'Énergique, mystérieux, joyeux, créatif',
    image: '/images/bt21/mang.svg',
    color: '#f59e0b',
  },
  {
    id: 'chimmy',
    name: 'CHIMMY',
    memberId: 'jimin',
    memberName: 'Jimin',
    description:
      'Chimmy est un chiot jaune passionné qui veut être le meilleur dans tout ce qu\'il fait, créé par Jimin. Il porte toujours un bandana jaune et déborde d\'enthousiasme.',
    personality: 'Passionné, déterminé, mignon, perfectionniste',
    image: '/images/bt21/chimmy.svg',
    color: '#f472b6',
  },
  {
    id: 'tata',
    name: 'TATA',
    memberId: 'v',
    memberName: 'V',
    description:
      'Tata est un alien aux super-pouvoirs venus de la planète BT, créé par V. Il a un cœur pur et veut sauver le monde. Son corps est divisé en deux couleurs, reflétant son côté unique.',
    personality: 'Curieux, altruiste, unique, aventurier',
    image: '/images/bt21/tata.svg',
    color: '#10b981',
  },
  {
    id: 'cooky',
    name: 'COOKY',
    memberId: 'jung-kook',
    memberName: 'Jung Kook',
    description:
      'Cooky est un lapin musclé au caractère déterminé, créé par Jung Kook. Ne vous fiez pas à son apparence mignonne — il est incroyablement fort et compétitif.',
    personality: 'Fort, compétitif, mignon, déterminé',
    image: '/images/bt21/cooky.svg',
    color: '#ef4444',
  },
]

export function getBT21ByMemberId(memberId: string): BT21Character | undefined {
  return bt21Characters.find((c) => c.memberId === memberId)
}
