#!/usr/bin/env node
/**
 * Génère des images SVG placeholder pour le site BTS.
 * Usage: node scripts/generate-images.mjs
 */
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..', 'public', 'images')

function ensureDir(path) {
  if (!existsSync(path)) mkdirSync(path, { recursive: true })
}

function svgPlaceholder({ width = 800, height = 600, title, subtitle, colors, emoji }) {
  const [c1, c2, c3] = colors
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="50%" style="stop-color:${c2}"/>
      <stop offset="100%" style="stop-color:${c3}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="50%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0a0a0f"/>
  <rect width="100%" height="100%" fill="url(#bg)" opacity="0.7"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <text x="50%" y="45%" font-family="Arial,sans-serif" font-size="${width > 600 ? 120 : 80}" text-anchor="middle" fill="white" opacity="0.9">${emoji || '💜'}</text>
  <text x="50%" y="58%" font-family="Arial,sans-serif" font-size="${width > 600 ? 48 : 32}" font-weight="bold" text-anchor="middle" fill="white">${title}</text>
  ${subtitle ? `<text x="50%" y="68%" font-family="Arial,sans-serif" font-size="20" text-anchor="middle" fill="white" opacity="0.7">${subtitle}</text>` : ''}
</svg>`
}

function writeSvg(dir, name, opts) {
  ensureDir(dir)
  writeFileSync(join(dir, name), svgPlaceholder(opts))
}

// BTS group images
const btsDir = join(root, 'bts')
writeSvg(btsDir, 'bts-hero.svg', { width: 1920, height: 1080, title: 'BTS', subtitle: '방탄소년단', colors: ['#581c87', '#9333ea', '#c026d3'], emoji: '💜' })
writeSvg(btsDir, 'bts-group.svg', { width: 1280, height: 720, title: 'BTS', subtitle: 'Bangtan Sonyeondan', colors: ['#4c1d95', '#7c3aed', '#a855f7'] })
writeSvg(btsDir, 'bts-concert.svg', { width: 1280, height: 720, title: 'Live', subtitle: 'Concert', colors: ['#312e81', '#6d28d9', '#db2777'] })
writeSvg(btsDir, 'bts-stage.svg', { width: 1280, height: 720, title: 'Stage', subtitle: 'Performance', colors: ['#1e1b4b', '#5b21b6', '#9333ea'] })
writeSvg(btsDir, 'bts-un.svg', { width: 1280, height: 720, title: 'ONU', subtitle: 'Speech', colors: ['#1e3a5f', '#4338ca', '#6366f1'] })
writeSvg(btsDir, 'bts-debut.svg', { width: 800, height: 600, title: '2013', subtitle: 'Début', colors: ['#374151', '#6b21a8', '#9333ea'] })
writeSvg(btsDir, 'bts-solo.svg', { width: 800, height: 600, title: 'Solo Era', subtitle: '2022-2024', colors: ['#581c87', '#9333ea', '#ec4899'] })
writeSvg(btsDir, 'bts-military.svg', { width: 800, height: 600, title: 'Service', subtitle: 'Militaire', colors: ['#1f2937', '#374151', '#4b5563'] })
writeSvg(btsDir, 'bts-return.svg', { width: 800, height: 600, title: '2026', subtitle: 'Retour', colors: ['#581c87', '#9333ea', '#f472b6'] })

// Members
const members = [
  { id: 'rm', name: 'RM', color: ['#312e81', '#6366f1', '#818cf8'] },
  { id: 'jin', name: 'Jin', color: ['#831843', '#ec4899', '#f9a8d4'] },
  { id: 'suga', name: 'SUGA', color: ['#4c1d95', '#8b5cf6', '#c4b5fd'] },
  { id: 'j-hope', name: 'j-hope', color: ['#78350f', '#f59e0b', '#fcd34d'] },
  { id: 'jimin', name: 'Jimin', color: ['#831843', '#f472b6', '#fbcfe8'] },
  { id: 'v', name: 'V', color: ['#064e3b', '#10b981', '#6ee7b7'] },
  { id: 'jung-kook', name: 'Jung Kook', color: ['#7f1d1d', '#ef4444', '#fca5a5'] },
]
const membersDir = join(root, 'members')
members.forEach((m) => {
  writeSvg(membersDir, `${m.id}.svg`, { width: 600, height: 800, title: m.name, colors: m.color })
  writeSvg(membersDir, `${m.id}-hero.svg`, { width: 1920, height: 800, title: m.name, colors: m.color })
})

// Gallery copies
const galleryDir = join(root, 'gallery')
members.forEach((m) => {
  const short = m.id === 'j-hope' ? 'jhope' : m.id === 'jung-kook' ? 'jk' : m.id
  writeSvg(galleryDir, `${short}-1.svg`, { width: 600, height: 600, title: m.name, colors: m.color })
  writeSvg(galleryDir, `${short}-2.svg`, { width: 600, height: 800, title: m.name, colors: m.color })
})

// Albums
const albums = [
  '2-cool-4-skool', 'o-rul8-2', 'skool-luv-affair', 'dark-and-wild',
  'hyyh-pt1', 'hyyh-pt2', 'hyyh-young-forever', 'wings', 'you-never-walk-alone',
  'love-yourself-her', 'love-yourself-tear', 'love-yourself-answer',
  'mots-persona', 'mots-7', 'be', 'dynamite', 'butter', 'permission-to-dance', 'proof',
  'indigo', 'jack-in-the-box', 'face', 'layover', 'golden', 'd-day', 'the-astronaut',
]
const albumsDir = join(root, 'albums')
albums.forEach((id, i) => {
  const hue = (i * 37) % 360
  writeSvg(albumsDir, `${id}.svg`, {
    width: 500, height: 500,
    title: id.replace(/-/g, ' ').toUpperCase().slice(0, 12),
    colors: [`hsl(${hue}, 60%, 20%)`, `hsl(${hue}, 70%, 40%)`, `hsl(${hue}, 80%, 55%)`],
    emoji: '🎵',
  })
})

// BT21 - stylized character cards (not copying official designs)
const bt21 = [
  { id: 'koya', name: 'KOYA', emoji: '🐨', colors: ['#312e81', '#6366f1', '#818cf8'] },
  { id: 'rj', name: 'RJ', emoji: '🦙', colors: ['#831843', '#ec4899', '#f9a8d4'] },
  { id: 'shooky', name: 'SHOOKY', emoji: '🍪', colors: ['#4c1d95', '#8b5cf6', '#c4b5fd'] },
  { id: 'mang', name: 'MANG', emoji: '🐴', colors: ['#78350f', '#f59e0b', '#fcd34d'] },
  { id: 'chimmy', name: 'CHIMMY', emoji: '🐶', colors: ['#854d0e', '#eab308', '#fde047'] },
  { id: 'tata', name: 'TATA', emoji: '👽', colors: ['#064e3b', '#10b981', '#6ee7b7'] },
  { id: 'cooky', name: 'COOKY', emoji: '🐰', colors: ['#7f1d1d', '#ef4444', '#fca5a5'] },
]
const bt21Dir = join(root, 'bt21')
bt21.forEach((c) => {
  writeSvg(bt21Dir, `${c.id}.svg`, { width: 400, height: 400, title: c.name, colors: c.colors, emoji: c.emoji })
})

console.log('✅ Images SVG générées dans public/images/')
