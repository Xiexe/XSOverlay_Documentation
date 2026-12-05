import Link from 'next/link'
import { Beta } from './beta'

export interface ControllerLayoutCardItem {
  title: string
  href: string
  leftSvg: string
  rightSvg: string
  mirrorRight?: boolean
  beta?: boolean
}

export interface ControllerLayoutCardsProps {
  items: ControllerLayoutCardItem[]
}

export function ControllerLayoutCards({ items }: ControllerLayoutCardsProps) {
  return (
    <div className="controller-cards">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="controller-card">
          <div className="controller-card__stage">
            <img
              src={item.leftSvg}
              alt=""
              aria-hidden="true"
              className="controller-card__svg"
            />
            <img
              src={item.rightSvg}
              alt=""
              aria-hidden="true"
              className={`controller-card__svg${
                item.mirrorRight ? ' controller-card__svg--mirrored' : ''
              }`}
            />
          </div>
          <div className="controller-card__footer">
            <span>{item.title}</span>
            {item.beta ? <Beta /> : null}
          </div>
        </Link>
      ))}
    </div>
  )
}
