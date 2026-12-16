
import Container from '../layout/Container'
import SectionTitle from '../ui/SectionTitle'
import FeatureSlider from './FeatureSlider'
import '../../styles/features.css'

function Features() {
  return (
    <section
      id="features"
      aria-label="امکانات و قابلیت‌های فروشگاه"
      className="mt-section"
    >
      <Container>
        <SectionTitle>
          امکانات و قابلیت‌ها
        </SectionTitle>

        <div className="mt-8 lg:mt-12">
          <FeatureSlider />
        </div>
      </Container>
    </section>
  )
}

export default Features
