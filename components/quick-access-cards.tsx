import Link from 'next/link'
import { ModifierIcon, type ModifierIconName } from './modifier-icon'

export interface QuickAccessCardItem {
  title: string
  description: string
  href: string
  icon: ModifierIconName
}

export interface QuickAccessCardsProps {
  items: QuickAccessCardItem[]
}

export function QuickAccessCards({ items }: QuickAccessCardsProps) {
  return (
    <div className="quick-cards">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="quick-card">
          <div className="quick-card__bg-icon" aria-hidden="true">
            <ModifierIcon name={item.icon} inline />
          </div>
          <div className="quick-card__body">
            <div className="quick-card__title">{item.title}</div>
            <div className="quick-card__desc">{item.description}</div>
          </div>
        </Link>
      ))}
    </div>
  )
}
