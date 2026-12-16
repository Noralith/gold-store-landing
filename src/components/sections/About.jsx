
import Container from '../layout/Container'
import teamImage from '../../assets/images/about/team-meeting.jpg'
import '../../styles/about.css'

function About() {
  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-title"
    >
      <Container>
        <div className="about-panel">
          <div className="about-heading">
            <span aria-hidden="true" />
            <h2 id="about-title">درباره ما</h2>
            <span aria-hidden="true" />
          </div>

          <div className="about-content">
            <h3 className="about-lead">
              ما فقط راهکار ارائه نمی‌دهیم؛ در مسیر فروش آنلاین طلا همراه شما هستیم.
            </h3>

            <div className="about-description">
              <p>
                ما یک مجموعه نرم‌افزاری با تمرکز تخصصی بر توسعه پلتفرم‌های
                فروش آنلاین طلا هستیم. با تکیه بر تجربه عملی خود در
                راه‌اندازی و فعالیت یک استارتاپ فروشگاهی طلا، نیازها و
                چالش‌های این بازار را به‌خوبی می‌شناسیم.
              </p>

              <p>
                هدف ما ایجاد همکاری مؤثر با طلافروشان و ارائه راهکارهای
                نرم‌افزاری متناسب با نیاز کسب‌وکار آن‌ها برای توسعه فروش
                آنلاین است.
              </p>
            </div>

            <div className="about-divider" />

            <p className="about-closing">
              ما در کنار شما هستیم تا با شناخت نیازهای کسب‌وکارتان،
              مسیر مناسبی برای ورود به دنیای فروش آنلاین طلا پیدا کنیم.
            </p>

            <button
              type="button"
              className="about-cta"
              onClick={handleContactClick}
            >
              درخواست مشاوره و شروع همکاری
            </button>
          </div>

          <div className="about-image-wrapper">
            <img
              src={teamImage}
              alt="تیم در حال همکاری و برنامه‌ریزی برای توسعه فروش آنلاین"
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
