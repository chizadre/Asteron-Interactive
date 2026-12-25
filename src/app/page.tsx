import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/site-chrome";

const services = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Purposeful websites and digital platforms designed to make complex ideas feel simple, clear, and memorable.",
    tags: ["Web design", "Web development", "Digital platforms"],
  },
  {
    number: "02",
    title: "Software & applications",
    description:
      "Useful tools and applications that solve real problems, support communities, and grow with the people who use them.",
    tags: ["Web apps", "Product development", "Integrations"],
  },
  {
    number: "03",
    title: "Creative technology",
    description:
      "The meeting point of design, storytelling, and technology—built for engaging, interactive experiences.",
    tags: ["Interactive media", "Visual systems", "Creative tools"],
  },
];

const products = [
  {
    name: "Streamer Overlay",
    category: "IN DEVELOPMENT · CREATOR TOOLS",
    description:
      "A flexible home for live-stream overlays, community interactions, and real-time stream experiences.",
    mark: "SO",
    status: "In development",
  },
  {
    name: "Asteron Labs",
    category: "EXPERIMENTS · DIGITAL PRODUCTS",
    description:
      "A space for exploring ideas, prototyping useful tools, and turning promising concepts into products.",
    mark: "AL",
    status: "Studio initiative",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <SiteHeader />
      {/* Existing homepage sections remain the primary landing experience. */}

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> DESIGNING WHAT&apos;S NEXT</p>
          <h1>Building tomorrow&apos;s<br /><em>digital experiences.</em></h1>
          <p className="hero-description">
            We bring technology and creativity together to shape thoughtful digital solutions—from useful software to experiences people remember.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore our work <ArrowIcon /></a>
            <a className="text-link" href="#about">Get to know Asteron <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span className="footnote-line" /> MULTIDISCIPLINARY DIGITAL SOLUTIONS</div>
        </div>

        <div className="hero-art" aria-label="Abstract Asteron brand artwork">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-core"><span>A</span></div>
          <div className="art-cross cross-one" />
          <div className="art-cross cross-two" />
          <div className="art-label label-top">IDEAS / 01</div>
          <div className="art-label label-bottom">BUILT FOR WHAT&apos;S NEXT</div>
          <div className="art-coordinate">14°35&apos; N<br />121°00&apos; E</div>
        </div>
      </section>

      <section className="trust-strip shell" aria-label="Our approach">
        <span>THOUGHTFUL BY DESIGN</span><i />
        <span>BUILT WITH PURPOSE</span><i />
        <span>MADE TO MOVE IDEAS FORWARD</span>
      </section>

      <section className="intro-section" id="about">
        <div className="shell intro-grid">
          <div>
            <p className="eyebrow">01 / THE STUDIO</p>
            <h2>Good technology<br />should <em>feel human.</em></h2>
          </div>
          <div className="intro-body">
            <p className="lead">Asteron Interactive is a multidisciplinary digital solutions company focused on making ideas useful, intuitive, and engaging.</p>
            <p>We work across software, web, and creative technology. Our approach is curious and collaborative: understand the problem, find the clearest direction, and build something that makes a difference.</p>
            <a className="inline-link" href="#contact">Start a conversation <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="services-section shell" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">02 / OUR CAPABILITIES</p><h2>Ideas into <em>impact.</em></h2></div>
          <p>Different disciplines. One shared intention: create digital work that works beautifully.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="card-top"><span>{service.number}</span><span className="card-symbol">✳</span></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-heading work-heading">
            <div><p className="eyebrow">03 / SELECTED INITIATIVES</p><h2>Made at <em>Asteron.</em></h2></div>
            <p>A growing collection of products and experiments shaped by real-world needs.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-visual">
                  <div className="product-visual-grid" />
                  <div className="product-monogram">{product.mark}</div>
                  <span className="product-status"><span /> {product.status}</span>
                </div>
                <div className="product-info">
                  <p className="eyebrow">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="product-note">A product by Asteron Interactive</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section shell" id="contact">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">04 / HAVE AN IDEA?</p>
            <h2>Let&apos;s make<br /><em>something matter.</em></h2>
          </div>
          <div className="contact-right">
            <p>Have a project, a question, or an interesting problem to solve? We&apos;d be glad to hear about it.</p>
            <a className="button button-primary" href="mailto:hello@asteroninteractive.com">Get in touch <ArrowIcon /></a>
            <span className="contact-small">Asteron Interactive · Daniel Melchizedek A. Jimenez</span>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

