import Header from './components/layout/Header'
import Container from './components/layout/Container'
import Button from './components/ui/Button'
import SectionTitle from './components/ui/SectionTitle'

function App() {
  return (
    <div id="home">
      <Header />

      <main>
        {/* Temporary Hero */}

        <section className="min-h-[80vh] py-section">
          <Container>
            <h1 className="text-3xl font-bold leading-[56px]">
              ویترین طلافروشی شما، حالا در دنیای آنلاین!
            </h1>

            <div className="mt-xl">
              <Button>
                درخواست دمو و مشاوره
              </Button>
            </div>
          </Container>
        </section>

        {/* Temporary Features */}

        <section
          id="features"
          className="min-h-screen"
        >
          <Container>
            <SectionTitle>
              امکانات و قابلیت‌ها
            </SectionTitle>
          </Container>
        </section>

        {/* Temporary About */}

        <section
          id="about"
          className="min-h-screen"
        >
          <Container>
            <SectionTitle>
              درباره ما
            </SectionTitle>
          </Container>
        </section>
      </main>

      {/* Temporary Footer */}

      <footer
        id="contact"
        className="bg-secondary py-section"
      >
        <Container>
          <h2 className="text-center text-xl font-bold">
            تماس با ما
          </h2>
        </Container>
      </footer>
    </div>
  )
}

export default App
