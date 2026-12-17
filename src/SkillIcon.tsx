import { Bug, Settings } from 'lucide-react'
import type { skills } from './content'

const icons = {
  testing: (
    <>
      <path d="m33 47-5-5L7 63a6 6 0 0 0 9 9l21-21Z" fill="#9468ff" />
      <circle cx="46" cy="33" r="25" fill="#bc9fff" />
      <circle cx="46" cy="33" r="19" fill="white" />
      <Bug x="33" y="20" size={26} fill="#d6c3ff" transform="rotate(15 46 33)" />
      <path d="m14 12 4 5M6 24l7 2m48 39 6 5m2-14 8 2" />
    </>
  ),
  tools: (
    <>
      <g transform="rotate(-7 40 38)">
        <rect x="7" y="12" width="63" height="49" rx="7" fill="#91e0c0" />
        <path d="M7 26h63M18 19h.1m6 0h.1m6 0h.1" />
        <path d="m19 36 7 6-7 6m12 0h9" />
      </g>
      <Settings x="43" y="37" size={38} fill="white" strokeWidth={1.8} />
      <circle cx="62" cy="56" r="4.7" fill="#91e0c0" stroke="none" />
    </>
  ),
  mobile: (
    <>
      <g transform="rotate(10 36 40)">
        <rect x="15" y="6" width="39" height="67" rx="8" fill="#ffbd76" />
        <rect x="20" y="11" width="29" height="50" rx="4" fill="white" />
        <path d="M30 16h9m-9 51h9" />
        <path d="m27 37 5 5 10-12" strokeWidth="3.5" />
      </g>
      <path d="M67 10q2 13 14 15-12 2-14 15-2-13-14-15 12-2 14-15Z" fill="#ffbd76" />
      <path d="M63 51h10m-5-5v10M8 14l4 5" />
    </>
  ),
  docs: (
    <g transform="rotate(-8 41 40)">
      <rect x="14" y="10" width="49" height="62" rx="6" fill="#9dc9ff" />
      <path d="M20 18h37v48H20Z" fill="white" />
      <rect x="28" y="6" width="21" height="14" rx="4" fill="#9dc9ff" />
      <path d="M35 13h7m-16 19 2 2 4-5m5 3h12M26 43l2 2 4-5m5 3h12M26 54l2 2 4-5m5 3h6" />
      <path d="m49 56 22-29q3-4 7-1t1 7L57 62l-11 5Z" fill="#9dc9ff" />
      <path d="m49 56 8 6-11 5Zm18-24 8 6" fill="white" />
    </g>
  ),
}

export function SkillIcon({ name }: { name: typeof skills[number]['icon'] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 80" fill="none" stroke="currentColor"
      strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}
