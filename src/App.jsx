import { useState, useEffect, useRef } from "react";
import { servicesData } from "./data/servicesData";
import articles from "./data/articlesData";
import { getPage, office } from "./seo";
export function Icon({ name = "scale", ...props }) {
  const p = {
    scale: (
      <>
        <path d="M12 3v17M5 21h14M4 7h16M6 7l-4 8h8L6 7Zm12 0-4 8h8l-4-8Z" />
        <path d="M2 15c0 4 8 4 8 0m4 0c0 4 8 4 8 0" />
      </>
    ),
    phone: <path d="m7 3-3 1c-4 5 11 20 16 16l1-3-5-3-2 2-6-6 2-2-3-5Z" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 5 10 8L22 5" />
      </>
    ),
    book: (
      <>
        <path d="M12 5v16M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-2-1-6-2-10 1Z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  };
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {p[name] || p.scale}
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="/" aria-label="Doğan Hukuk Bürosu anasayfa">
      <span className="brand-mark">
        <Icon />
      </span>
      <span>
        DOĞAN<span className="brand-sub">HUKUK BÜROSU</span>
      </span>
    </a>
  );
}
function Header({ path }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main">
        İçeriğe geç
      </a>
      <div className="topbar">
        <div className="container">
          <span>Lüleburgaz, Kırklareli</span>
          <a href={office.emailHref}>
            <Icon name="mail" />
            {office.email}
          </a>
          <a href={office.telHref}>
            <Icon name="phone" />
            {office.phone}
          </a>
        </div>
      </div>
      <header>
        <div className="container nav">
          <Brand />
          <button
            className="menu-toggle"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Kapat" : "Menü"} <span>{open ? "×" : "☰"}</span>
          </button>
          <nav
            id="navigation"
            className={open ? "is-open" : ""}
            aria-label="Ana menü"
          >
            {[
              ["/", "Anasayfa"],
              ["/about", "Hakkımızda"],
              ["/services", "Çalışma Alanları"],
              ["/makaleler", "Makaleler"],
              ["/contact", "İletişim"],
            ].map(([url, label]) => (
              <a
                href={url}
                key={url}
                aria-current={
                  (url === "/" ? path === "/" : path.startsWith(url))
                    ? "page"
                    : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="nav-contact" href={office.telHref}>
            <Icon name="phone" /> Bize ulaşın
          </a>
        </div>
      </header>
    </>
  );
}
function ScaleFallback() {
  return (
    <svg className="scale-fallback" viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop stopColor="#76512c" />
          <stop offset=".5" stopColor="#e7c58b" />
          <stop offset="1" stopColor="#9a7040" />
        </linearGradient>
      </defs>
      <g fill="url(#gold)" stroke="url(#gold)" strokeWidth="5">
        <ellipse cx="250" cy="430" rx="88" ry="16" />
        <path d="M195 422h110l-28-27h-54Z" />
        <path d="M242 392V120h16v272Z" />
        <circle cx="250" cy="100" r="17" />
        <path d="m105 153 145-24 145 24v8l-145-12-145 12Z" />
        <g fill="none" strokeWidth="2">
          <path d="m116 158-48 118m48-118 48 118m220-118-48 118m48-118 48 118" />
        </g>
        <path d="M60 278h112c-7 54-104 54-112 0Zm268 0h112c-7 54-104 54-112 0Z" />
      </g>
    </svg>
  );
}
function Scales() {
  const ref = useRef(null),
    [ready, setReady] = useState(false);
  useEffect(() => {
    let dispose,
      cancelled = false;
    const target = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./scales.js")
        .then(({ mountScales }) => {
          if (!cancelled) dispose = mountScales(target, () => setReady(true));
        })
        .catch(() => {});
    });
    observer.observe(target);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);
  return (
    <div
      className={"scale-stage " + (ready ? "is-ready" : "")}
      ref={ref}
      role="img"
      aria-label="Fare hareketine tepki veren üç boyutlu adalet terazisi"
    >
      <div className="scale-orbit orbit-one" />
      <div className="scale-orbit orbit-two" />
      <ScaleFallback />
      <span className="scale-caption">HAK · DENGE · ADALET</span>
    </div>
  );
}
function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function ServiceList() {
  return (
    <div className="service-grid">
      {servicesData.map((s, i) => (
        <a className="service-card" href={"/services/" + s.slug} key={s.slug}>
          <Icon name={["scale", "shield", "book"][i % 3]} />
          <h3>
            {s.title.replace(" Avukatı", "").replace(/(?<!Hukuku)$/, " Hukuku")}
          </h3>
          <p>{s.shortDescription}</p>
          <span className="service-link">
            Alanı inceleyin <span aria-hidden="true">+</span>
          </span>
        </a>
      ))}
    </div>
  );
}
function ArticleList({ limit }) {
  return (
    <div className="article-grid">
      {articles.slice(0, limit || articles.length).map((a) => (
        <a className="article-card" href={"/makaleler/" + a.slug} key={a.slug}>
          <span className="article-category">{a.category}</span>
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <span className="article-bottom">
            {a.date}
            <span>Yazıyı okuyun</span>
          </span>
        </a>
      ))}
    </div>
  );
}
function ContactBand() {
  return (
    <section className="contact-band">
      <div className="container">
        <div>
          <Eyebrow>İLETİŞİM</Eyebrow>
          <h2>
            Hukuki sürecinizi
            <br />
            <em>birlikte değerlendirelim.</em>
          </h2>
        </div>
        <div>
          <p>Görüşme ve randevu için bizimle iletişime geçebilirsiniz.</p>
          <a className="button gold" href={office.telHref}>
            <Icon name="phone" />
            {office.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-lines" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>LÜLEBURGAZ · AVUKAT MEHMET DOĞAN</Eyebrow>
            <h1>
              Haklarınız için
              <br />
              <em>özenle,</em>
              <br />
              her adımda.
            </h1>
            <p>
              Lüleburgaz’da avukatlık ve hukuki danışmanlık.
              <br className="desktop" /> Her dosyaya titiz bir yaklaşım, her
              aşamada açık iletişim.
            </p>
            <div className="hero-actions">
              <a className="button gold" href="/contact">
                Görüşme için iletişime geçin
              </a>
              <a className="text-link" href="/services">
                Çalışma alanlarımız <span aria-hidden="true">+</span>
              </a>
            </div>
            <div className="hero-location">
              <Icon name="pin" />
              <span>
                Lüleburgaz, Kırklareli{" "}
                <span className="location-divider">/</span> Doğan Hukuk Bürosu
              </span>
            </div>
          </div>
          <Scales />
        </div>
        <div className="hero-bottom container">
          <span>Güvene dayalı bir hukuki yaklaşım.</span>
          <a href="#yaklasim">
            Büromuzu keşfedin <span>↓</span>
          </a>
        </div>
      </section>
      <div className="principles-strip">
        <div className="container">
          {[
            ["shield", "Mesleki gizlilik"],
            ["scale", "Özenli dosya takibi"],
            ["book", "Açık ve anlaşılır iletişim"],
          ].map(([icon, text]) => (
            <div key={text}>
              <Icon name={icon} />
              {text}
            </div>
          ))}
        </div>
      </div>
      <section className="section about-section" id="yaklasim">
        <div className="container about-grid">
          <div>
            <Eyebrow>BÜROMUZ HAKKINDA</Eyebrow>
            <h2>
              Hukukun rehberliğinde.
              <br />
              <em>Güvenin temelinde.</em>
            </h2>
            <a className="text-link dark" href="/about">
              Büromuzu tanıyın <span aria-hidden="true">+</span>
            </a>
          </div>
          <div className="about-copy">
            <p className="lead">
              Her hukuki mesele, kendine özgü bir değerlendirmeyi hak eder.
            </p>
            <p>
              Avukat Mehmet Doğan tarafından Lüleburgaz’da faaliyet gösteren
              Doğan Hukuk Bürosu, bireysel ve kurumsal müvekkillerine hukuki
              danışmanlık ve dava takibi hizmeti sunar.
            </p>
            <p>
              Dosyanızı kendi koşulları içinde ele alır; ihtiyaçlarınızı,
              belgelerinizi ve hukuki seçeneklerinizi birlikte değerlendiririz.
              Süreci anlaşılır kılmayı ve sizi her aşamada bilgilendirmeyi
              önemseriz.
            </p>
            <div className="signature">
              <span>Mehmet Doğan</span>
              <small>AVUKAT · LÜLEBURGAZ</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>ÇALIŞMA ALANLARIMIZ</Eyebrow>
              <h2>
                Hukuki ihtiyaçlarınıza
                <br />
                <em>özenli bir yaklaşım.</em>
              </h2>
            </div>
            <p>
              Danışmanlıktan dava takibine,
              <br />
              farklı hukuk alanlarında yanınızdayız.
            </p>
          </div>
          <ServiceList />
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <Eyebrow>ÇALIŞMA YAKLAŞIMIMIZ</Eyebrow>
          <div className="section-heading">
            <h2>
              İlk görüşmeden
              <br />
              <em>sürecin takibine.</em>
            </h2>
            <p>
              Karşınızdaki süreci anlayabilmeniz için
              <br />
              açık, planlı ve dikkatli çalışırız.
            </p>
          </div>
          <div className="process-grid">
            {[
              [
                "Sizi dinliyoruz",
                "İhtiyaçlarınızı ve olayın gelişimini ilk görüşmede ele alıyoruz.",
              ],
              [
                "Dosyanızı inceliyoruz",
                "Belgeleri ve hukuki seçenekleri somut olayın koşullarına göre değerlendiriyoruz.",
              ],
              [
                "Süreci takip ediyoruz",
                "Belirlenen yol haritası doğrultusunda işlemleri takip ediyor, sizi bilgilendiriyoruz.",
              ],
            ].map(([h, p]) => (
              <div key={h}>
                <span className="process-dot" />
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section journal-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>HUKUKİ YAZILAR</Eyebrow>
              <h2>
                Bilgiyle başlayan
                <br />
                <em>bir farkındalık.</em>
              </h2>
            </div>
            <a className="text-link dark" href="/makaleler">
              Tüm makaleler <span aria-hidden="true">+</span>
            </a>
          </div>
          <ArticleList limit={3} />
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>MERAK EDİLENLER</Eyebrow>
            <h2>
              Görüşme öncesinde
              <br />
              <em>bilmeniz gerekenler.</em>
            </h2>
          </div>
          <div>
            {[
              [
                "Nasıl randevu alabilirim?",
                "0543 605 35 17 numaralı telefondan veya avmehmetdogan1@gmail.com adresinden iletişime geçerek görüşme için randevu talep edebilirsiniz.",
              ],
              [
                "Büronuz nerede?",
                "Büromuz Kocasinan Mahallesi, Okullar Caddesi, Osmançeralp Apartmanı No:23 Kat:2 Daire:3, Lüleburgaz / Kırklareli adresindedir.",
              ],
              [
                "İlk görüşmeye ne getirmeliyim?",
                "Konunuzla ilgili sözleşme, tebligat, yazışma ve mevcut dosya belgelerini yanınızda bulundurabilirsiniz. Görüşme öncesinde hangi belgelerin gerekli olduğunu sorabilirsiniz.",
              ],
              [
                "Danışmanlık ücreti hakkında nasıl bilgi alabilirim?",
                "Danışmanlık ve avukatlık hizmeti ücretlidir. Görüşmenin ve talep edilen hizmetin kapsamı hakkında bilgi vererek ücretlendirmeyi doğrudan büromuzdan öğrenebilirsiniz.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Icon name="plus" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
function PageHero({ label, title, description }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs">
          <a href="/">Anasayfa</a>
          <span>/</span>
          <span>{label}</span>
        </div>
        <Eyebrow>DOĞAN HUKUK BÜROSU · LÜLEBURGAZ</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <PageHero
        label="Hakkımızda"
        title={
          <>
            Hukuki süreçlerde
            <br />
            <em>özen ve sorumluluk.</em>
          </>
        }
        description="Avukat Mehmet Doğan · Lüleburgaz, Kırklareli"
      />
      <section className="section">
        <div className="container about-grid">
          <div className="lawyer-panel">
            <Icon width="70" height="70" />
            <h2>Mehmet Doğan</h2>
            <span>AVUKAT</span>
            <hr />
            <p>
              Doğan Hukuk Bürosu
              <br />
              Lüleburgaz / Kırklareli
            </p>
            <a href={office.telHref}>{office.phone}</a>
            <a href={office.emailHref}>{office.email}</a>
          </div>
          <div className="prose">
            <h2>
              Her dosyada titizlik.
              <br />
              <em>Her aşamada iletişim.</em>
            </h2>
            <p>
              Doğan Hukuk Bürosu, Avukat Mehmet Doğan tarafından Lüleburgaz’da
              bireysel ve kurumsal müvekkillerine avukatlık ve hukuki
              danışmanlık hizmeti sunmaktadır.
            </p>
            <p>
              Çalışmalarımızı güvene dayalı iletişim, mesleki gizlilik ve özenli
              dosya takibi anlayışıyla yürütürüz. Hukuki ihtiyaçları doğru
              anlamayı, belgeleri ayrıntılı incelemeyi ve olası yolları
              anlaşılır biçimde açıklamayı önemseriz.
            </p>
            <p>
              Ceza, aile ve boşanma, iş, tazminat, gayrimenkul, kira, miras,
              icra ve idare hukuku alanlarında danışmanlık ve dava takibi
              yürütürüz. Her konu, kendi koşulları ve ilgili hukuki çerçeve
              içinde ele alınır.
            </p>
            <p>
              Lüleburgaz merkezli büromuzda görüşme yapmak için önceden
              iletişime geçerek randevu alabilirsiniz.
            </p>
            <a className="button ink" href="/contact">
              İletişim bilgileri
            </a>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
function Contact() {
  return (
    <>
      <PageHero
        label="İletişim"
        title={
          <>
            Sizi dinlemek için
            <br />
            <em>buradayız.</em>
          </>
        }
        description="Görüşme ve randevu talebiniz için büromuzla iletişime geçebilirsiniz."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <Eyebrow>İLETİŞİM BİLGİLERİ</Eyebrow>
            <h2>Doğan Hukuk Bürosu</h2>
            <div className="contact-item">
              <Icon name="phone" />
              <div>
                <span>Telefon</span>
                <a href={office.telHref}>{office.phone}</a>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="mail" />
              <div>
                <span>E-posta</span>
                <a href={office.emailHref}>{office.email}</a>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="pin" />
              <div>
                <span>Adres</span>
                <p>
                  {office.street}
                  <br />
                  Lüleburgaz / Kırklareli
                </p>
                <a
                  className="text-link dark"
                  href={office.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Yol tarifi alın <span aria-hidden="true">+</span>
                </a>
              </div>
            </div>
            <p className="contact-note">
              Görüşmeler randevu ile planlanır. Danışmanlık ve avukatlık
              hizmetleri ücretlidir.
            </p>
          </div>
          <div className="contact-message">
            <Eyebrow>GÖRÜŞME TALEBİ</Eyebrow>
            <h2>
              İlk adımı
              <br />
              <em>birlikte atalım.</em>
            </h2>
            <p>
              Randevu planlamak için bizi arayabilir veya e-posta
              gönderebilirsiniz. E-postanızda adınızı, iletişim numaranızı ve
              görüşmek istediğiniz konuyu kısaca belirtebilirsiniz.
            </p>
            <a className="button ink" href={office.telHref}>
              <Icon name="phone" />
              Telefonla arayın
            </a>
            <a
              className="button outline"
              href={
                office.emailHref + "?subject=G%C3%B6r%C3%BC%C5%9Fme%20talebi"
              }
            >
              <Icon name="mail" />
              E-posta uygulamasını açın
            </a>
            <p className="small">
              Kişisel ve hassas belgelerinizi göndermeden önce büromuzla
              görüşmenizi öneririz. E-posta bağlantısı cihazınızdaki posta
              uygulamasını açar.
            </p>
          </div>
        </div>
        <div className="container map-wrap">
          <iframe
            title="Doğan Hukuk Bürosu Lüleburgaz konumu"
            src="https://www.google.com/maps?q=41.4038239,27.3553619&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={office.maps} target="_blank" rel="noopener noreferrer">
            Google Haritalar’da aç
          </a>
        </div>
      </section>
    </>
  );
}
function ServiceDetail({ service }) {
  return (
    <>
      <PageHero
        label={service.title}
        title={
          <>
            Lüleburgaz
            <br />
            <em>{service.title}</em>
          </>
        }
        description={service.shortDescription}
      />
      <section className="section">
        <div className="container detail-grid">
          <article className="prose">
            <img
              className="detail-image"
              src={service.image}
              alt={service.title + " çalışma alanını temsil eden görsel"}
              width="1000"
              height="600"
            />
            <h2>
              {service.title
                .replace(" Avukatı", "")
                .replace(/(?<!Hukuku)$/, " Hukuku")}{" "}
              alanında hukuki destek
            </h2>
            {service.content.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2>Görüşme ve dosya değerlendirmesi</h2>
            <p>
              Lüleburgaz’daki büromuzda konunuzu görüşmek için randevu
              alabilirsiniz. İlgili belgelerinizi ve varsa size ulaşan
              tebligatları görüşmede paylaşmanız, dosyanın değerlendirilmesine
              yardımcı olur. Her dosyanın izlenecek yolu kendi koşullarına göre
              belirlenir.
            </p>
            <p className="notice">
              Bu sayfa genel bilgilendirme amacı taşır; somut olayınıza ilişkin
              hukuki görüş yerine geçmez.
            </p>
          </article>
          <aside className="detail-aside">
            <h3>Çalışma alanlarımız</h3>
            {servicesData.map((s) => (
              <a
                key={s.slug}
                href={"/services/" + s.slug}
                aria-current={s.slug === service.slug ? "page" : undefined}
              >
                {s.title}
              </a>
            ))}
            <div className="aside-contact">
              <Icon />
              <h3>Konunuzu görüşelim.</h3>
              <p>Randevu ve bilgi için bize ulaşın.</p>
              <a className="button gold" href={office.telHref}>
                {office.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
function Article({ article }) {
  return (
    <>
      <PageHero
        label="Hukuki makale"
        title={article.title}
        description={article.summary}
      />
      <section className="section">
        <article className="container prose article-prose">
          <div className="byline">
            <span>{article.author} · Avukat</span>
            <time>{article.date}</time>
          </div>
          <p className="article-source">
            Kaynak dayanağı: {article.sourceLabel}
          </p>
          {article.content
            .trim()
            .split(/\n\s*\n/)
            .map((p) => (
              <p key={p}>{p.trim()}</p>
            ))}
          <p className="notice">
            Bu yazı genel bilgilendirme amacı taşır. Mevzuat ve uygulama
            değişebilir; somut olayınıza ilişkin değerlendirme için bir avukata
            danışınız.
          </p>
          <a className="text-link dark" href="/makaleler">
            Tüm makaleler
          </a>
        </article>
      </section>
      <ContactBand />
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>
            Hukukun rehberliğinde,
            <br />
            özenli ve sorumlu bir yaklaşım.
          </p>
        </div>
        <div>
          <h3>Keşfedin</h3>
          <a href="/about">Hakkımızda</a>
          <a href="/services">Çalışma alanları</a>
          <a href="/makaleler">Hukuki makaleler</a>
          <a href="/contact">İletişim</a>
        </div>
        <div>
          <h3>Bize ulaşın</h3>
          <a href={office.telHref}>{office.phone}</a>
          <a href={office.emailHref}>{office.email}</a>
          <p>
            {office.street}
            <br />
            Lüleburgaz / Kırklareli
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Doğan Hukuk Bürosu</span>
        <a href="/gizlilik">Gizlilik</a>
        <span>Bu site genel bilgilendirme amacı taşır.</span>
      </div>
    </footer>
  );
}
export default function App({ path = "/" }) {
  path = path.replace(/\/$/, "") || "/";
  const page = getPage(path);
  let body;
  if (path === "/") body = <Home />;
  else if (path === "/about") body = <About />;
  else if (path === "/contact") body = <Contact />;
  else if (path === "/services")
    body = (
      <>
        <PageHero
          label="Çalışma Alanları"
          title={
            <>
              Hukuki ihtiyaçlarınız için
              <br />
              <em>çalışma alanlarımız.</em>
            </>
          }
          description="Lüleburgaz ve Kırklareli bölgesinde hukuki danışmanlık ve dava takibi."
        />
        <section className="section services-section">
          <div className="container">
            <ServiceList />
          </div>
        </section>
        <ContactBand />
      </>
    );
  else if (path === "/makaleler")
    body = (
      <>
        <PageHero
          label="Makaleler"
          title={
            <>
              Hukuka dair
              <br />
              <em>notlar ve bilgiler.</em>
            </>
          }
          description="Farklı hukuk alanlarında genel bilgilendirme yazıları. Somut olayınız için bireysel değerlendirme gerekir."
        />
        <section className="section">
          <div className="container">
            <ArticleList />
          </div>
        </section>
      </>
    );
  else if (page.service) body = <ServiceDetail service={page.service} />;
  else if (page.article) body = <Article article={page.article} />;
  else if (path === "/gizlilik")
    body = (
      <>
        <PageHero
          label="Gizlilik"
          title="Gizlilik hakkında"
          description="Web sitesi ve iletişim kanallarına ilişkin bilgilendirme."
        />
        <section className="section">
          <div className="container prose article-prose">
            <h2>İletişim ve kişisel bilgiler</h2>
            <p>
              Bu sitede üyelik, çevrimiçi ödeme veya mesaj veritabanına bağlı
              bir iletişim formu bulunmamaktadır. Telefon ve e-posta
              bağlantıları cihazınızdaki ilgili uygulamayı açar. Bize
              ilettiğiniz bilgiler, iletişim talebinizin karşılanması ve mesleki
              yükümlülükler kapsamında değerlendirilir.
            </p>
            <h2>Harita ve dış bağlantılar</h2>
            <p>
              İletişim sayfasındaki harita Google tarafından sağlanır. Haritayı
              yüklediğinizde IP adresi gibi bağlantı bilgileri Google’a
              iletilebilir. Dış bağlantılarda ilgili hizmet sağlayıcının
              gizlilik koşulları geçerlidir.
            </p>
            <h2>Gizlilik soruları</h2>
            <p>
              Kişisel verilerinizle ilgili talepleriniz için{" "}
              <a href={office.emailHref}>{office.email}</a> adresinden büromuzla
              iletişime geçebilirsiniz.
            </p>
          </div>
        </section>
      </>
    );
  else
    body = (
      <>
        <PageHero
          label="Sayfa bulunamadı"
          title="Bu sayfayı bulamadık."
          description="Aradığınız sayfa taşınmış veya mevcut olmayabilir."
        />
        <section className="section container">
          <a className="button ink" href="/">
            Anasayfaya dönün
          </a>
        </section>
      </>
    );
  return (
    <>
      <Header path={path} />
      <main id="main">{body}</main>
      <Footer />
    </>
  );
}
