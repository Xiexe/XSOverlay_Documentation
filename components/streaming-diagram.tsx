import React from 'react'

// How streaming moves data: the game and XSOverlay travel over separate links.
// Colors come from styles/reference.css so the diagram follows the site theme.

function Node({ x, y, lines, accent }: { x: number, y: number, lines: string[], accent?: boolean }) {
  const height = 60
  const lineHeight = 18
  const firstLine = y + height / 2 - ((lines.length - 1) * lineHeight) / 2
  return (
    <g className={accent ? 'streaming-diagram__node streaming-diagram__node--accent' : 'streaming-diagram__node'}>
      <rect x={x} y={y} width={180} height={height} rx={10} />
      {lines.map((line, i) => (
        <text key={line} x={x + 90} y={firstLine + i * lineHeight} textAnchor="middle" dominantBaseline="central">{line}</text>
      ))}
    </g>
  )
}

export function StreamingDiagram() {
  return (
    <svg
      className="streaming-diagram"
      viewBox="0 0 640 310"
      role="img"
      aria-label="The PC sends the SteamVR game to the Steam Frame through Steam Link. Separately, XSOverlay Streaming Host sends desktop and application windows straight to XSOverlay on the Steam Frame, and XSOverlay sends input back."
    >
      <defs>
        <marker id="streaming-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="streaming-diagram__arrowhead" />
        </marker>
        <marker id="streaming-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="streaming-diagram__arrowhead--accent" />
        </marker>
      </defs>

      <g className="streaming-diagram__device">
        <rect x={1} y={40} width={228} height={220} rx={14} />
        <rect x={411} y={40} width={228} height={220} rx={14} />
      </g>
      <text className="streaming-diagram__heading" x={115} y={24} textAnchor="middle">PC</text>
      <text className="streaming-diagram__heading" x={525} y={24} textAnchor="middle">Steam Frame</text>

      <Node x={25} y={66} lines={['SteamVR game']} />
      <Node x={25} y={174} lines={['XSOverlay', 'Streaming Host']} accent />
      <Node x={435} y={66} lines={['Steam Link']} />
      <Node x={435} y={174} lines={['XSOverlay']} accent />

      <line className="streaming-diagram__link" x1={205} y1={96} x2={433} y2={96} markerEnd="url(#streaming-arrow)" />
      <text className="streaming-diagram__label" x={320} y={84} textAnchor="middle">Game</text>

      <line className="streaming-diagram__link streaming-diagram__link--accent" x1={205} y1={194} x2={433} y2={194} markerEnd="url(#streaming-arrow-accent)" />
      <text className="streaming-diagram__label" x={320} y={182} textAnchor="middle">Desktop and windows</text>
      <line className="streaming-diagram__link streaming-diagram__link--accent" x1={207} y1={214} x2={435} y2={214} markerStart="url(#streaming-arrow-accent)" />
      <text className="streaming-diagram__label" x={320} y={234} textAnchor="middle">Input</text>

      <text className="streaming-diagram__note" x={115} y={290} textAnchor="middle">PC GPU encodes</text>
      <text className="streaming-diagram__note" x={320} y={290} textAnchor="middle">Same local network</text>
      <text className="streaming-diagram__note" x={525} y={290} textAnchor="middle">Frame decodes and composites</text>
    </svg>
  )
}
