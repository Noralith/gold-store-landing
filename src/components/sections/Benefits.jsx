import Container from '../layout/Container'
import { benefits } from '../../data/benefits'

function Benefits() {
  return (
    <section
      aria-label="مزایای فروشگاه اینترنتی"
      className="mt-9"
    >
      <Container>
        <ul
          className="
            grid
            grid-cols-2
            overflow-hidden
            rounded-card
            border-2
            border-secondary
            bg-surface/50
            lg:grid-cols-5
          "
        >
          {benefits.map((benefit, index) => (
            <li
              key={benefit.id}
              className={`
                flex
                min-h-27.5
                flex-col
                items-center
                justify-center
                gap-1
                border-secondary
                px-2
                py-2
                text-center
                lg:border-b-0
                ${
                  index < benefits.length - 1
                    ? 'border-b-2 lg:border-e-2'
                    : 'col-span-2 lg:col-span-1'
                }
                ${
                  index % 2 === 0 && index < benefits.length - 1
                    ? 'border-e-2'
                    : ''
                }
              `}
            >
              <img
                src={benefit.icon}
                alt=""
                width={56}
                height={56}
                className="size-14 object-contain"
              />

              <span
                className="
                  text-sm
                  leading-7
                  font-semibold
                  text-heading
                  sm:text-base
                "
              >
                {benefit.title}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Benefits
