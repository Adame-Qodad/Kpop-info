export interface Member {
  id: string
  stageName: string
  realName: string
  koreanName: string
  birthDate: string
  birthPlace: string
  nationality: string
  role: string
  shortDescription: string
  fullDescription: string
  debut: string
  personality: string[]
  musicalActivities: string[]
  soloCareer: string
  soloAlbums: { title: string; year: string; type: string }[]
  importantSongs: string[]
  collaborations: string[]
  achievements: string[]
  anecdotes: string[]
  quote?: string
  bt21Character: string
  image: string
  heroImage: string
  accentColor: string
  galleryImages: string[]
}

export interface Album {
  id: string
  title: string
  koreanTitle?: string
  releaseDate: string
  type: 'EP' | 'Album studio' | 'Compilation' | 'Single album' | 'Repackage'
  description: string
  mainTracks: string[]
  tracklist?: string[]
  cover: string
  era?: string
}

export interface TimelineEvent {
  id: string
  date: string
  year: number
  title: string
  description: string
  image?: string
  highlight?: boolean
}

export interface BT21Character {
  id: string
  name: string
  memberId: string
  memberName: string
  description: string
  personality: string
  image: string
  color: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: GalleryCategory
  width?: number
  height?: number
}

export type GalleryCategory =
  | 'groupe'
  | 'rm'
  | 'jin'
  | 'suga'
  | 'j-hope'
  | 'jimin'
  | 'v'
  | 'jung-kook'
  | 'concerts'
  | 'albums'
  | 'bt21'

export interface KpopTerm {
  term: string
  definition: string
}

export interface KpopGeneration {
  id: string
  name: string
  period: string
  characteristics: string[]
  notableGroups: string[]
}

export interface SoloProject {
  id: string
  memberId: string
  memberName: string
  title: string
  releaseDate: string
  type: string
  description: string
  cover: string
}
