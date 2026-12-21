import avatar from '../assets/avatar.webp'
import backpack from '../assets/backpack.png'

// Traced against the original 707 × 694 image. The cropped viewBox hides
// transparent margins and keeps the image and hit areas scaled together.
const parts = [
  {
    region: 'HEAD',
    label: 'Head',
    outline: 'M271 123 Q276 94 306 91 Q349 85 391 97 Q421 105 418 149 L412 224 Q410 247 395 249 Q345 258 289 250 Q274 248 273 227 Z',
  },
  {
    region: 'TORSO',
    label: 'Torso and arms',
    outline: 'M272 124 L201 112 L128 118 Q117 119 119 134 L150 329 Q151 337 160 338 L230 350 L237 441 L418 490 L445 447 L453 391 L547 409 Q562 411 565 398 L624 105 Q627 87 610 89 L471 97 Q451 97 450 112 L439 243 L402 242 Q388 255 329 253 L286 251 L274 235 Z',
  },
  {
    region: 'LEGS',
    label: 'Legs',
    outline: 'M237 441 L418 490 L445 447 L434 579 L406 647 L249 588 Z',
  },
]

export default function Avatar({ selected, message = 'Pick a part! :D', error, onSelectRegion }) {
  return (
    <section className="character" aria-label="Choose an inventory region">
      <div className="bubble" role={error ? 'alert' : 'status'}>{message}</div>
      <svg className="avatar" viewBox="101 75 541 590" role="group" aria-label="Avatar">
        <image href={avatar} width="707" height="694" pointerEvents="none" />
        {parts.map(({ region, label, outline }) => (
          <path
            key={region}
            className="body-part"
            d={outline}
            role="button"
            tabIndex={0}
            aria-label={label}
            aria-pressed={selected === region}
            onClick={() => onSelectRegion?.(region)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelectRegion?.(region)
              }
            }}
          />
        ))}
      </svg>
      <button
        className="backpack flex flex-col items-center"
        type="button"
        aria-label="Other items"
        aria-pressed={selected === 'OTHER'}
        onClick={() => onSelectRegion?.('OTHER')}
      >
        <img src={backpack} alt="" draggable="false" />
        <span>Other</span>
      </button>
    </section>
  )
}
