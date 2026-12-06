import { useState } from 'react'

export type CalloutTone = 'overlay' | 'pointer' | 'modifier'

export interface ControllerPin {
  id: string
  badge: string
  control: string
  /** Exact anchor point on the controller SVG in percentages (0-100). */
  x: number
  y: number
  /** Callout badge position relative to the controller SVG box (can extend past 0-100 into stage margins). */
  labelX: number
  labelY: number
  tone?: CalloutTone
}

export interface ControllerBinding {
  id: string
  /** Local pin IDs ("stick") or cross-hand qualified IDs ("left:grip", "right:trigger"). */
  pins: string[]
  input: string
  action: string
  description: string
  tone?: CalloutTone
}

export interface ControllerSide {
  id?: string
  title: string
  svgSrc: string
  svgWidth: number
  svgHeight: number
  mirror?: boolean
  pins: ControllerPin[]
  bindings: ControllerBinding[]
}

export interface ControllerDiagramProps {
  controllers: ControllerSide[]
}

const TONE_STYLES: Record<
  CalloutTone,
  {
    stroke: string
    fill: string
    glow: string
    badgeBg: string
    badgeBorder: string
    badgeText: string
    rowActiveClass: string
    pillClass: string
  }
> = {
  overlay: {
    stroke: 'var(--ctrl-overlay)',
    fill: 'var(--ctrl-overlay)',
    glow: 'var(--ctrl-overlay-glow)',
    badgeBg: 'var(--ctrl-overlay-bg)',
    badgeBorder: 'var(--ctrl-overlay)',
    badgeText: 'var(--ctrl-overlay-text)',
    rowActiveClass: 'controller-diagram__row--active-overlay',
    pillClass: 'controller-diagram__pill--overlay',
  },
  pointer: {
    stroke: 'var(--ctrl-pointer)',
    fill: 'var(--ctrl-pointer)',
    glow: 'var(--ctrl-pointer-glow)',
    badgeBg: 'var(--ctrl-pointer-bg)',
    badgeBorder: 'var(--ctrl-pointer)',
    badgeText: 'var(--ctrl-pointer-text)',
    rowActiveClass: 'controller-diagram__row--active-pointer',
    pillClass: 'controller-diagram__pill--pointer',
  },
  modifier: {
    stroke: 'var(--ctrl-modifier)',
    fill: 'var(--ctrl-modifier)',
    glow: 'var(--ctrl-modifier-glow)',
    badgeBg: 'var(--ctrl-modifier-bg)',
    badgeBorder: 'var(--ctrl-modifier)',
    badgeText: 'var(--ctrl-modifier-text)',
    rowActiveClass: 'controller-diagram__row--active-modifier',
    pillClass: 'controller-diagram__pill--modifier',
  },
}

function qualifyPinKey(sideKey: string, pinRef: string): string {
  return pinRef.includes(':') ? pinRef : `${sideKey}:${pinRef}`
}

export function ControllerDiagram({ controllers }: ControllerDiagramProps) {
  const [hoveredBindingPins, setHoveredBindingPins] = useState<string[] | null>(null)
  const [hoveredBindingKey, setHoveredBindingKey] = useState<string | null>(null)
  const [hoveredPinKey, setHoveredPinKey] = useState<string | null>(null)

  const sideKeys = controllers.map((c, i) => c.id ?? String(i))
  const allPins = new Map<string, ControllerPin>()
  controllers.forEach((side, i) => {
    const sKey = sideKeys[i]
    side.pins.forEach((pin) => {
      allPins.set(`${sKey}:${pin.id}`, pin)
    })
  })

  const hasAnyHighlight = hoveredBindingPins !== null || hoveredPinKey !== null

  const isPinHighlighted = (pinKey: string) => {
    if (hoveredPinKey === pinKey) return true
    if (hoveredBindingPins && hoveredBindingPins.includes(pinKey)) return true
    return false
  }

  return (
    <div className="controller-diagram">
      {controllers.map((side, sideIndex) => {
        const sKey = sideKeys[sideIndex]
        const targetImgHeight = 320
        const imgW = (side.svgWidth / side.svgHeight) * targetImgHeight
        const imgH = targetImgHeight
        const padX = Math.max(96, Math.round(imgW * 0.36))
        const padTop = 44
        const padBottom = 26
        const stageW = Math.round(imgW + padX * 2)
        const stageH = Math.round(imgH + padTop + padBottom)
        const imgX = (stageW - imgW) / 2
        const imgY = padTop

        const toStageX = (pct: number) => imgX + (pct / 100) * imgW
        const toStageY = (pct: number) => imgY + (pct / 100) * imgH

        return (
          <div key={side.title} className="controller-diagram__panel">
            <div className="controller-diagram__header">
              <span className="controller-diagram__title">{side.title}</span>
              <span className="controller-diagram__hint">Hover a binding to highlight</span>
            </div>

            <div className="controller-diagram__stage">
              <div
                className="controller-diagram__canvas"
                style={{
                  aspectRatio: `${stageW} / ${stageH}`,
                  width: `min(100%, calc(24rem * ${stageW} / ${stageH}))`,
                }}
              >
                <img
                  src={side.svgSrc}
                  alt=""
                  aria-hidden="true"
                  className={`controller-diagram__artwork${
                    side.mirror ? ' controller-diagram__artwork--mirrored' : ''
                  }`}
                  style={{
                    left: `${(imgX / stageW) * 100}%`,
                    top: `${(imgY / stageH) * 100}%`,
                    width: `${(imgW / stageW) * 100}%`,
                    height: `${(imgH / stageH) * 100}%`,
                    opacity: hasAnyHighlight ? 0.78 : 0.92,
                  }}
                />
                <svg
                  viewBox={`0 0 ${stageW} ${stageH}`}
                  className="controller-diagram__svg"
                  role="img"
                  aria-label={`${side.title} binding diagram`}
                >
                  {side.pins.map((pin) => {
                    const pinKey = `${sKey}:${pin.id}`
                    const tone = TONE_STYLES[pin.tone ?? 'overlay']
                    const highlighted = isPinHighlighted(pinKey)
                    const dimmed = hasAnyHighlight && !highlighted
                    const ax = toStageX(pin.x)
                    const ay = toStageY(pin.y)
                    const lx = toStageX(pin.labelX)
                    const ly = toStageY(pin.labelY)
                    const pillW = Math.max(26, pin.badge.length * 7.6 + 14)
                    const pillH = 24

                    return (
                      <g
                        key={pin.id}
                        className={`controller-diagram__pin${
                          dimmed ? ' controller-diagram__pin--dimmed' : ''
                        }`}
                        onMouseEnter={() => setHoveredPinKey(pinKey)}
                        onMouseLeave={() => setHoveredPinKey(null)}
                      >
                        <title>{pin.control}</title>
                        <line
                          x1={ax}
                          y1={ay}
                          x2={lx}
                          y2={ly}
                          stroke={tone.stroke}
                          strokeWidth={highlighted ? 2.4 : 1.6}
                          strokeDasharray={highlighted ? undefined : '3 3'}
                          strokeOpacity={highlighted ? 0.95 : 0.72}
                        />

                        {highlighted ? (
                          <circle cx={ax} cy={ay} r={11} fill={tone.glow} />
                        ) : null}

                        <circle
                          cx={ax}
                          cy={ay}
                          r={highlighted ? 5.5 : 4.2}
                          fill={tone.fill}
                          stroke="var(--ctrl-dot-stroke)"
                          strokeWidth={1.8}
                        />

                        <rect
                          x={lx - pillW / 2}
                          y={ly - pillH / 2}
                          width={pillW}
                          height={pillH}
                          rx={12}
                          fill={tone.badgeBg}
                          stroke={tone.badgeBorder}
                          strokeWidth={highlighted ? 2 : 1.4}
                        />

                        <text
                          x={lx}
                          y={ly + 4}
                          textAnchor="middle"
                          fill={tone.badgeText}
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="ui-sans-serif, system-ui, sans-serif"
                        >
                          {pin.badge}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>

            <div className="controller-diagram__bindings">
              {side.bindings.map((binding) => {
                const bindingKey = `${sKey}:${binding.id}`
                const qualifiedPins = binding.pins.map((ref) => qualifyPinKey(sKey, ref))
                const tone = TONE_STYLES[binding.tone ?? 'overlay']
                const highlighted =
                  hoveredBindingKey === bindingKey ||
                  (hoveredPinKey !== null && qualifiedPins.includes(hoveredPinKey))

                return (
                  <div
                    key={binding.id}
                    onMouseEnter={() => {
                      setHoveredBindingKey(bindingKey)
                      setHoveredBindingPins(qualifiedPins)
                    }}
                    onMouseLeave={() => {
                      setHoveredBindingKey(null)
                      setHoveredBindingPins(null)
                    }}
                    className={`controller-diagram__row${
                      highlighted ? ` ${tone.rowActiveClass}` : ''
                    }`}
                  >
                    <div className="controller-diagram__row-head">
                      {qualifiedPins.map((pinKey, idx) => {
                        const pin = allPins.get(pinKey)
                        if (!pin) return null
                        const pinTone = TONE_STYLES[pin.tone ?? 'overlay']
                        return (
                          <span key={pinKey} className="controller-diagram__pill-group">
                            {idx > 0 ? (
                              <span className="controller-diagram__plus">+</span>
                            ) : null}
                            <span
                              className={`controller-diagram__pill ${pinTone.pillClass}`}
                            >
                              {pin.badge}
                            </span>
                          </span>
                        )
                      })}
                      <span className="controller-diagram__action">{binding.action}</span>
                    </div>
                    <div className="controller-diagram__input">{binding.input}</div>
                    <div className="controller-diagram__desc">{binding.description}</div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
