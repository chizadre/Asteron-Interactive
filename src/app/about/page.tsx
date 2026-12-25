import { PageIntro, SiteFooter, SiteHeader } from "../components/site-chrome";

export const metadata = { title: "About — Asteron Interactive", description: "Meet Asteron Interactive, a multidisciplinary digital solutions company." };

export default function AboutPage() {
  return <main><SiteHeader /><PageIntro number="01" title="Good technology" accent="should feel human." description="We bring technology and creativity together to shape thoughtful digital solutions." /><section className="content-section"><div className="shell intro-grid"><div><p className="eyebrow">OUR APPROACH</p><h2>Curious by nature.<br /><em>Intentional by design.</em></h2></div><div className="intro-body"><p className="lead">Asteron Interactive is a multidisciplinary digital solutions company focused on making ideas useful, intuitive, and engaging.</p><p>We work across software, web, and creative technology. Our approach is collaborative: understand the problem, find a clear direction, and build something that moves the idea forward.</p></div></div></section><SiteFooter /></main>;
}
