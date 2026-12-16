import Container from '../layout/Container'
import Button from '../ui/Button'
import heroImage from '../../assets/images/hero/hero.jpg'

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="pt-6 lg:pt-8"
    >
      <Container>
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-8
            lg:grid-cols-2
          "
        >
          {/* Hero Content */}

          <div className="relative py-4 lg:py-0">

            {/* Vertical Decorative Line */}

            <div
              aria-hidden="true"
              className="
                absolute
                right-2.5
                top-4
                bottom-4
                w-0.5
                bg-secondary
                lg:top-0
                lg:bottom-0
              "
            />

            {/* Hero Title */}

            <div className="relative flex items-start">

              <div
                aria-hidden="true"
                className="
                  absolute
                  right-0
                  top-3.5
                  size-5
                  rounded-full
                  bg-secondary
                "
              />

              <div
                aria-hidden="true"
                className="
                  absolute
                  right-2.5
                  top-6
                  h-0.5
                  w-7
                  bg-secondary
                "
              />

              <h1
                id="hero-title"
                className="
                  pr-12
                  text-xl
                  leading-11
                  font-bold
                  text-heading
                  sm:text-2xl
                  lg:leading-12
                "
              >
                ویترین طلافروشی شما، حالا در دنیای آنلاین!
                برند خودتان را بسازید، آنلاین بفروشید.
              </h1>

            </div>

            {/* Hero Description */}

            <div className="relative mt-8">

              <div
                aria-hidden="true"
                className="
                  absolute
                  right-0
                  top-1/2
                  size-5
                  -translate-y-1/2
                  rounded-full
                  bg-secondary
                "
              />

              <div
                aria-hidden="true"
                className="
                  absolute
                  right-2.5
                  top-1/2
                  h-0.5
                  w-7
                  -translate-y-1/2
                  bg-secondary
                "
              />

              <p
                className="
                  pr-12
                  text-justify
                  text-base
                  leading-8
                  font-medium
                  text-foreground
                "
              >
                با فروشگاه اینترنتی اختصاصی خودتان، محصولات
                طلا و جواهر را به صورت آنلاین عرضه کنید،
                سفارش‌های مشتریان را مدیریت کنید و بدون
                محدودیت زمان و مکان، فروشگاه خود را در دسترس
                مشتریان قرار دهید.
              </p>

            </div>

            {/* Hero Action */}

            <div className="relative mt-8 flex items-center">

              <div
                aria-hidden="true"
                className="
                  absolute
                  right-2.5
                  top-1/2
                  h-0.5
                  w-10
                  -translate-y-1/2
                  bg-secondary
                "
              />

              <div className="pr-12">
                <Button
                  onClick={() => {
                    document
                      .getElementById('contact')
                      ?.scrollIntoView()
                  }}
                >
                  درخواست دمو و مشاوره
                </Button>
              </div>

            </div>

          </div>

          {/* Hero Image */}

          <div
            className="
              aspect-17/12
              w-full
              overflow-hidden
              rounded-image
              border
              border-border
              shadow-card
            "
          >
            <img
              src={heroImage}
              alt="نمای فروشگاه اینترنتی طلا و جواهر در لپ‌تاپ و موبایل"
              width={544}
              height={384}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </Container>
    </section>
  )
}

export default Hero
