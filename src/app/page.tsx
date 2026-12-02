import { Clock3, Mail } from 'lucide-react'
import { Brand, Emblem, Wordmark } from '../components/brand'
import { CoffeeCollection, MenuCollection } from '../components/collections'
import { SpaceGallery } from '../components/gallery'
import { Header } from '../components/header'
import { Motion } from '../components/motion'
import { HeroPhoto, Photo } from '../components/photo'
import { CoffeeProcess } from '../components/process'
import { CoffeeEssence } from '../components/coffee-essence'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div id="inicio">
        <Header />
        <main id="conteudo" tabIndex={-1}>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-photo media">
              <HeroPhoto />
            </div>
            <div className="hero-shade" aria-hidden="true" />
            <div className="hero-inner shell">
              <div className="hero-content">
                <p className="kicker hero-kicker"><Emblem /> Cafeterias &amp; torrefação própria</p>
                <h1 id="hero-title" tabIndex={-1}>
                  <span className="headline-mask"><span>Mais que café.</span></span>
                  <span className="headline-mask"><em>Um ritual.</em></span>
                </h1>
                <p className="hero-description">Cafés de produtores brasileiros, torrados pela NOMA, servidos e vendidos nas nossas casas.</p>
              </div>
            </div>
          </section>

          <section id="manifesto" className="manifesto paper" aria-labelledby="manifesto-title">
            <div className="shell manifesto-layout">
              <div className="manifesto-copy">
                <p className="kicker label-rule">Nosso manifesto</p>
                <h2 id="manifesto-title" tabIndex={-1}>O tempo de<br /> <em>uma xícara.</em></h2>
                <p>Antes do primeiro gole, tem o cheiro do grão moído, o som da água e o calor da cerâmica entre as mãos.</p>
                <p>É para esse instante que a NOMA existe. Trabalhamos com produtores de diferentes regiões do Brasil, selecionamos os grãos e torramos cada lote na nossa torrefação. É esse café que você encontra nas nossas casas, da xícara ao pacote.</p>
              </div>
              <figure className="manifesto-figure">
                <div className="manifesto-photo media">
                  <Photo name="manifesto" alt="Barista preparando café coado com uma chaleira de bico fino" sizes="(max-width: 760px) 92vw, 45vw" />
                </div>
                <figcaption>Preparo manual na bancada da NOMA</figcaption>
                <Emblem className="manifesto-emblem" />
              </figure>
            </div>
          </section>

          <CoffeeEssence />

          <section id="cafes" className="origins dark" aria-labelledby="origins-title">
            <div className="shell">
              <div className="split-heading">
                <div>
                  <p className="kicker label-rule">Cafés especiais</p>
                  <h2 id="origins-title" tabIndex={-1}>Territórios<br /><em>em grão.</em></h2>
                </div>
                <p>Cinco origens brasileiras compõem a linha da nossa torrefação. Você encontra todos os cafés em grãos, em pacotes de 250 g, nas casas NOMA.</p>
              </div>
              <CoffeeCollection />
            </div>
          </section>

          <section id="cardapio" className="menu-section paper" aria-labelledby="menu-title">
            <div className="shell">
              <div className="split-heading">
                <div>
                  <p className="kicker label-rule">Das nossas casas</p>
                  <h2 id="menu-title" tabIndex={-1}>O <em>cardápio.</em></h2>
                </div>
                <p>Nas cafeterias NOMA, nossos cafés acompanham fornadas artesanais. Escolha entre espresso, coados feitos na hora e extrações a frio.</p>
              </div>
              <MenuCollection />
              <p className="menu-note">Itens e preços ilustrativos.</p>
            </div>
          </section>

          <CoffeeProcess />

          <section id="espaco" className="space-section paper" aria-labelledby="space-title">
            <div className="shell">
              <div className="split-heading">
                <div>
                  <p className="kicker label-rule">Nossos espaços</p>
                  <h2 id="space-title" tabIndex={-1}>As casas <em>NOMA.</em></h2>
                </div>
                <p>Quatro casas imaginadas para a rede NOMA. Madeira, cerâmica e café de torra própria dão unidade a espaços com ritmos diferentes.</p>
              </div>
              <SpaceGallery />
            </div>
          </section>

          <section id="visite" className="visit-section dark" aria-labelledby="visit-title">
            <div className="shell visit-layout">
              <div className="visit-invitation">
                <p className="kicker label-rule">Nas casas NOMA</p>
                <h2 id="visit-title" tabIndex={-1}>O café <em>está passando.</em></h2>
                <p>Conheça nossas casas, experimente os cafés da nossa torrefação e escolha um pacote para preparar no seu ritmo.</p>
                <a className="button primary-button" href="#espaco">Conhecer as casas</a>
              </div>
              <div className="visit-details">
                <Emblem className="visit-emblem" />
                <dl>
                  <div>
                    <dt><Clock3 size={18} aria-hidden /> Horários ilustrativos das casas</dt>
                    <dd>Terça a sexta · 8h às 18h<br />Sábado e domingo · 9h às 17h</dd>
                  </div>
                  <div>
                    <dt><Mail size={18} aria-hidden /> Contato ilustrativo</dt>
                    <dd>oi@nomacoffee.example</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="shell">
            <div className="footer-top">
              <Brand />
            </div>
            <Wordmark className="footer-wordmark" />
            <p className="footer-note">NOMA COFFEE · Projeto conceitual de uma rede brasileira de cafeterias especiais com torrefação própria.</p>
          </div>
        </footer>
      </div>
      <Motion />
    </>
  )
}
