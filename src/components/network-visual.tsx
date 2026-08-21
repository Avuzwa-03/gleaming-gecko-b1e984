export function NetworkVisual({ className }: { className?: string }) {
  const nodes = [
    { x: 60, y: 80 },
    { x: 210, y: 40 },
    { x: 340, y: 110 },
    { x: 120, y: 200 },
    { x: 280, y: 230 },
    { x: 400, y: 190 },
    { x: 190, y: 320 },
    { x: 60, y: 300 },
  ]
  const links: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [2, 4],
    [3, 4],
    [4, 5],
    [3, 6],
    [6, 7],
    [3, 7],
    [4, 6],
  ]

  return (
    <svg
      viewBox="0 0 460 380"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="0.5"
        y="0.5"
        width="459"
        height="379"
        rx="24"
        stroke="#2A7F8E"
        strokeOpacity="0.15"
      />
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`grid-v-${i}`}
          x1={(i + 1) * 65}
          y1="0"
          x2={(i + 1) * 65}
          y2="380"
          stroke="#F4F6F8"
          strokeOpacity="0.06"
        />
      ))}
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#2A7F8E"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i === 3 || i === 4 ? 7 : 4.5}
          fill={i === 3 || i === 4 ? '#C9A227' : '#2A7F8E'}
          fillOpacity={i === 3 || i === 4 ? 0.9 : 0.75}
        />
      ))}
    </svg>
  )
}
