// Per-skill icon + color (mirrors original tech->lucide map, applied to YOUR skills).
// Unknown skills fall back to `Code`. Matches ignore case, `(xx%)`, and ` — …` / ` • …` suffixes.
import * as Lucide from 'lucide-react'

const ICON_MAP = {
  // frontend / web
  react: ['Atom', '#61DAFB'],
  'react.js': ['Atom', '#61DAFB'],
  'next.js': ['Hexagon', '#ffffff'],
  typescript: ['Braces', '#3178C6'],
  javascript: ['Braces', '#F7DF1E'],
  'javascript — vanilla • gsap • lenis': ['Braces', '#F7DF1E'],
  html: ['FileCode', '#E34F26'],
  html5: ['FileCode', '#E34F26'],
  css: ['Palette', '#1572B6'],
  css3: ['Palette', '#1572B6'],
  scss: ['Palette', '#CC6699'],
  sass: ['Palette', '#CC6699'],
  tailwind: ['Wind', '#06B6D4'],
  tailwindcss: ['Wind', '#06B6D4'],
  vite: ['Zap', '#646CFF'],
  webpack: ['Package', '#8DD6F9'],
  redux: ['Workflow', '#764ABC'],
  vue: ['Triangle', '#4FC08D'],
  angular: ['Shield', '#DD0031'],
  graphql: ['Waypoints', '#E10098'],
  figma: ['Figma', '#F24E1E'],
  gsap: ['Sparkles', '#88CE02'],
  'gsap advanced': ['Sparkles', '#88CE02'],
  lenis: ['Move', '#ffffff'],

  // backend / languages
  'node.js': ['Server', '#5FA04E'],
  nodejs: ['Server', '#5FA04E'],
  express: ['Layers', '#ffffff'],
  'express.js': ['Layers', '#ffffff'],
  python: ['Terminal', '#3776AB'],
  'c++': ['Cpu', '#00599C'],
  cpp: ['Cpu', '#00599C'],
  dsa: ['Network', '#22c55e'],
  'dsa — learning': ['Network', '#22c55e'],
  'deeper dsa': ['Network', '#22c55e'],
  'system design basics': ['Network', '#8b5cf6'],
  flask: ['Beaker', '#ffffff'],
  django: ['Shield', '#44B78B'],
  fastapi: ['Zap', '#009688'],
  php: ['Code', '#777BB4'],
  go: ['Triangle', '#00ADD8'],
  rust: ['Shield', '#CE422B'],
  java: ['Coffee', '#ED8B00'],

  // ai / cv
  opencv: ['Scan', '#5C3EE8'],
  mediapipe: ['Hand', '#0097A7'],
  numpy: ['Hash', '#4DABCF'],
  'yolov4-tiny': ['Eye', '#00FFFF'],
  'web speech api': ['Mic', '#3b82f6'],
  'openverse api': ['Image', '#FFE01B'],

  // database
  mongodb: ['Database', '#47A248'],
  postgresql: ['Database', '#336791'],
  mysql: ['Database', '#4479A1'],
  redis: ['Database', '#DC382D'],
  sqlite: ['Database', '#003B57'],
  supabase: ['Database', '#3ECF8E'],
  firebase: ['Database', '#FFCA28'],

  // tools / workflow / devops
  git: ['GitBranch', '#F05032'],
  github: ['Github', '#ffffff'],
  'vs code': ['Code2', '#007ACC'],
  'rest apis': ['Webhook', '#22c55e'],
  'rest api': ['Webhook', '#22c55e'],
  api: ['Webhook', '#22c55e'],
  docker: ['Box', '#2496ED'],
  kubernetes: ['Boxes', '#326CE5'],
  aws: ['Cloud', '#FF9900'],
  cloudflare: ['Cloud', '#F38020'],
  'cloud & devops': ['Cloud', '#0284c7'],
  'cloud and devops': ['Cloud', '#0284c7'],
  linux: ['Terminal', '#FCC624'],
  nginx: ['Server', '#009639'],
  vercel: ['Triangle', '#ffffff'],
  render: ['Cloud', '#46E3B7'],
  'ci/cd': ['Workflow', '#2088FF'],
}

function normalize(name) {
  let s = String(name || '').trim().toLowerCase()
  // strip "(70%)", "(95%) — Semantic & Accessible", " — …", " • …", " - …"
  s = s.replace(/\s*\([^)]*\)\s*/g, ' ').trim()      // remove parentheticals
  s = s.replace(/\s+[—–-]\s+.*$/u, '').trim()         // strip " — …"
  s = s.replace(/\s+•\s+.*$/u, '').trim()             // strip " • …"
  s = s.replace(/\s+/g, ' ').trim()
  return s
}

export function resolveSkill(name) {
  const raw = normalize(name)
  const hit =
    ICON_MAP[raw] ||
    ICON_MAP[raw.replace(/\s+/g, '')] ||
    null
  const iconName = hit ? hit[0] : 'Code'
  const color = hit ? hit[1] : '#ffffff'
  const Icon = Lucide[iconName] || Lucide.Code || null
  return { Icon, color, iconName }
}

// `SkillIcon` — renders per-skill lucide icon, falls back to `</>`.
export default function SkillIcon({ name, size = 15 }) {
  const { Icon, color } = resolveSkill(name)
  if (!Icon) return <span className="skill-code-bracket">{"</>"}</span>
  return <Icon size={size} color={color} className="skill-brand-icon" />
}
