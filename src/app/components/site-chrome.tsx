import Link from "next/link";

const navigation = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Our work", "/work"], ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  return <><div className="announcement"><span className="announcement-dot" /> INDEPENDENT DIGITAL STUDIO <span className="announcement-divider">/</span> PHILIPPINES</div><header className="site-header shell"><Link className="brand" href="/" aria-label="Asteron Interactive home"><span className="brand-mark">A</span><span className="brand-name">ASTERON<span>INTERACTIVE</span></span></Link><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><Link className="header-contact" href="/contact">Let&apos;s talk <span aria-hidden="true" className="arrow">↗</span></Link></header></>;
}

export function SiteFooter() {
  return <footer className="site-footer shell"><Link className="brand footer-brand" href="/"><span className="brand-mark">A</span><span className="brand-name">ASTERON<span>INTERACTIVE</span></span></Link><p>Building tomorrow&apos;s digital experiences.</p><div className="footer-links"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><span>© {new Date().getFullYear()} Asteron Interactive</span></div></footer>;
}

export function PageIntro({ number, title, accent, description }: { number: string; title: string; accent: string; description: string }) {
  return <section className="page-intro shell"><p className="eyebrow">{number} / ASTERON INTERACTIVE</p><h1>{title}<br /><em>{accent}</em></h1><p>{description}</p></section>;
}
