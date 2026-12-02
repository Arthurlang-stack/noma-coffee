import { houses } from '../content'
import { Photo } from './photo'
import styles from './houses.module.css'

export function SpaceGallery() {
  return (
    <div className={styles.houses}>
      {houses.map((house) => (
        <article className={`${styles.house} ${styles[house.layout]}`} aria-labelledby={`casa-${house.id}-title`} key={house.id}>
          <header className={styles.heading}>
            <h3 id={`casa-${house.id}-title`}>{house.name}</h3>
            <p>{house.description}</p>
          </header>
          {house.photos.map((photo) => (
            <figure className={`${styles.figure} ${styles[photo.role]}`} key={photo.photo} data-house-photo>
              <div className={`media ${styles.frame}`} data-house-frame>
                <Photo
                  name={photo.photo}
                  alt={photo.alt}
                  sizes={photo.role === 'interior' ? '(max-width: 760px) 95vw, 70vw' : '(max-width: 760px) 78vw, 38vw'}
                />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </article>
      ))}
    </div>
  )
}
