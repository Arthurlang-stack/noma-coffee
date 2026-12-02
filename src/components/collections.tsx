'use client'

import { useState, type CSSProperties } from 'react'
import { coffees, menu } from '../content'
import { Photo } from './photo'
import { PhotoSequence, usePhotoSequence } from './photo-sequence'
import { Tabs } from './tabs'

const price = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function OriginMap({ active }: { active: string }) {
  return (
    <svg viewBox="0 0 151 130" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeLinejoin="round">
        <path d="m71 41 0-12 7-7 0-11 15 2 6-6 11 4 2 8 13 1 14 12-6 15-9 7v9l-10 1-9-10-11 1-6-8H78Z" />
        <path d="m17 69 9-10 13-7 13 3 11-11 8-3 7 6h10l6 8 11-1 9 10 10-1-3 11-9 12-8 9-10 1-9 5-9-5-11 5-9-8-7-2-5-8-12 1-6-8h-9Z" />
        <path d="m17 87 12 0 3-3 12-1 5 8 7 2 9 8 11-5 9 5 9-5 7 5-10 10-13 2-15 11-12-5-10-9-11-1-11-9Z" />
        <path d="m124 63 10-1 5 8-5 12-14 11-8-7 9-12Z" />
        <path d="m42 67 9 21 24 6 33-12-11-50" opacity=".5" strokeDasharray="2 3" />
      </g>
      <g fill="currentColor" fontSize="8" opacity=".83">
        <text x="69" y="68">MG</text>
        <text x="103" y="23">BA</text>
        <text x="42" y="107">SP</text>
        <text x="129" y="91">ES</text>
      </g>
      {coffees.map(({ id, point: [x, y] }) => (
        <g key={id} data-map-active={id === active}>
          {id === active && <circle cx={x} cy={y} r="8" stroke="currentColor" />}
          <circle cx={x} cy={y} r="3" fill="currentColor" />
        </g>
      ))}
    </svg>
  )
}

export function CoffeeCollection() {
  return (
    <Tabs id="origens" label="Escolha a origem do café" items={coffees} renderPanel={(coffee) => (
      <article className="origin-card" style={{ '--origin-color': coffee.color } as CSSProperties}>
        <div className="coffee-panel">
          <figure className="coffee-photo media">
            <Photo name={coffee.id} alt={`Embalagem NOMA Coffee — ${coffee.name}`} className="origin-image" sizes="(max-width: 760px) 96vw, 58vw" />
            <figcaption>Café em grãos · 250 g</figcaption>
          </figure>
          <div className="coffee-profile">
            <p className="kicker">Origem · {coffee.origin}</p>
            <h3>{coffee.name}</h3>
            <p className="coffee-description">{coffee.description}</p>
            <dl>
              <div><dt>Notas</dt><dd>{coffee.notes.join(' · ')}</dd></div>
              <div><dt>Torra</dt><dd>{coffee.roast}</dd></div>
              <div>
                <dt>Intensidade</dt>
                <dd className="intensity">
                  <span className="intensity-markers" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => <i key={index} data-filled={index < coffee.strength} />)}
                  </span>
                  <span>{coffee.strength}/5</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="origin-terroir">
          <figure className="origin-landscape media">
            <Photo name={coffee.landscape} alt={coffee.landscapeAlt} className="origin-image" sizes="(max-width: 760px) 92vw, 44vw" />
            <figcaption>Paisagem ilustrativa</figcaption>
          </figure>
          <div className="origin-geography">
            <div className="origin-map">
              <OriginMap active={coffee.id} />
              <p>Mapa esquemático</p>
            </div>
            <div>
              <h4>{coffee.terrain}</h4>
              <p>{coffee.geography}</p>
            </div>
          </div>
        </div>
      </article>
    )} />
  )
}

function MenuCategory({ category }: { category: typeof menu[number] }) {
  const [chosen, setChosen] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const frame = usePhotoSequence(preview ?? chosen)
  const scenes = category.items.map(([, , , photo, alt]) => ({ photo, alt }))
  const [name, , , , , method] = category.items[frame.current]

  return (
    <div className="menu-panel" data-category={category.id}>
      <ul className="menu-items" onPointerLeave={() => setPreview(null)}>
        {category.items.map(([item, description, value], index) => (
          <li key={item}>
            <button
              type="button"
              aria-pressed={chosen === index}
              aria-controls="foto-cardapio"
              data-preview={preview === index}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setPreview(index)
              }}
              onClick={() => {
                setChosen(index)
                setPreview(null)
              }}
            >
              <span className="menu-item-copy"><span className="menu-item-name">{item}</span><span>{description}</span></span>
              <span className="price">{price.format(value)}</span>
            </button>
          </li>
        ))}
      </ul>
      <figure className="menu-photo-figure" id="foto-cardapio">
        <div className="menu-photo media">
          <PhotoSequence scenes={scenes} frame={frame} sizes="(max-width: 760px) 92vw, 42vw" />
        </div>
        <figcaption aria-live={preview === null ? 'polite' : 'off'}>
          <span>{name}</span>{method && <span>{method}</span>}
        </figcaption>
      </figure>
    </div>
  )
}

export function MenuCollection() {
  return (
    <Tabs id="categorias" label="Categorias do cardápio" items={menu} renderPanel={(category) => (
      <MenuCategory category={category} />
    )} />
  )
}
