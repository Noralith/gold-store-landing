import '../../styles/collaboration.css'
const collaborationSteps = [
  {
    id: 'discovery',
    number: '01',
    title: 'بررسی زمینه و نحوه همکاری',
    description:
      'در ابتدا با شناخت نوع فعالیت، ساختار کسب‌وکار و مدل فروش شما، زمینه‌های همکاری و ظرفیت‌های توسعه فروش آنلاین را بررسی می‌کنیم.',
  },
  {
    id: 'requirements',
    number: '02',
    title: 'دریافت و بررسی نیازمندی‌ها',
    description:
      'نیازها، انتظارات و چالش‌های کسب‌وکار شما را بررسی می‌کنیم تا امکانات و قابلیت‌های موردنیاز برای راه‌اندازی فروشگاه اختصاصی‌تان به‌درستی مشخص شوند.',
  },
  {
    id: 'proposal',
    number: '03',
    title: 'ارائه پیشنهاد همکاری و پروپوزال',
    description:
      'براساس بررسی‌های انجام‌شده، راهکار پیشنهادی، امکانات موردنیاز، جزئیات خدمات و شرایط همکاری را در قالب یک پروپوزال اختصاصی به شما ارائه می‌دهیم.',
  },
]

function Collaboration() {
  return (
    <section
      className="collaboration-section"
      aria-labelledby="collaboration-title"
    >
      <div className="collaboration-heading">
        <span aria-hidden="true" />
        <h2 id="collaboration-title">
          هر همکاری موفق، با شناخت درست آغاز می‌شود.
        </h2>
        <span aria-hidden="true" />
      </div>

      <p className="collaboration-intro">
        ما معتقدیم هر طلافروشی نیازها و شیوه فعالیت منحصربه‌فرد خودش را دارد.
        به همین دلیل، در تمام مراحل کنار شما هستیم تا با شناخت دقیق
        کسب‌وکارتان، بهترین راهکار را برای توسعه فروش آنلاین شما فراهم کنیم.
      </p>

      <div className="collaboration-steps" dir="rtl">
        {collaborationSteps.map((step, index) => (
          <article
            className="collaboration-step"
            key={step.id}
          >
            <div className="collaboration-step__header">
              {step.title}
            </div>

            <span
              className="collaboration-step__connector"
              aria-hidden="true"
            />

            <div className="collaboration-step__body">
              <p>{step.description}</p>
            </div>

            {index !== collaborationSteps.length - 1 && (
              <span
                className="collaboration-step__arrow"
                aria-hidden="true"
              />
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Collaboration
