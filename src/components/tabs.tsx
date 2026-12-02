'use client'

import { useState, type KeyboardEvent, type ReactNode } from 'react'

type Tab = { id: string; name: string }

type TabsProps<TabData extends Tab> = {
  id: string
  label: string
  items: readonly TabData[]
  renderPanel: (item: TabData) => ReactNode
}

export function Tabs<TabData extends Tab>({ id, label, items, renderPanel }: TabsProps<TabData>) {
  const [active, setActive] = useState(0)

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targetByKey: Record<string, number> = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }
    const next = targetByKey[event.key]
    if (next === undefined) return

    event.preventDefault()
    setActive(next)
    const buttons = event.currentTarget.parentElement?.querySelectorAll('button')
    buttons?.[next]?.focus()
  }

  return (
    <>
      <div className="tab-list" role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            id={`${id}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel-${item.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveFocus(event, index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          id={`${id}-panel-${item.id}`}
          key={item.id}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${item.id}`}
          tabIndex={index === active ? 0 : undefined}
          hidden={index !== active}
        >
          {index === active && renderPanel(item)}
        </div>
      ))}
    </>
  )
}
