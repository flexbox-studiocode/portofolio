import works from '../data/works';
import {
  services,
  stages,
  questions,
  testimonials,
  team,
} from '../data/content';
import LineTitle from '../components/LineTitle';
import Button from '../components/Button';
import ProjectCard from '../components/ProjectCard';
import TeamSection from '../components/TeamSection';

export default function Home({ onOpen }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="label" data-hero-support>
              Startup teknologi · Flexbox
            </p>
            <LineTitle id="hero-title" lines={['Kenalan dengan', 'Flexbox.']} />
            <div className="hero-foot" data-hero-support>
              <p>
                Tim kecil di balik website, desain UI/UX, dan solusi digital
                untuk usaha Anda. Dari membahas ide sampai siap digunakan, kami
                kerjakan bersama.
              </p>
              <div className="hero-actions">
                <Button href="/tentang">Kenali Flexbox</Button>
                <a className="button-outline" href="/karya">
                  Lihat karya
                </a>
              </div>
            </div>
          </div>
          <aside
            className="hero-brand-panel"
            data-hero-visual
            aria-label="Flexbox — Flexible Innovation in Technology"
          >
            <p className="hero-brand-top">Desain & pengembangan digital</p>
            <div className="hero-brand-identity">
              <img src="/logo.svg" width="96" height="96" alt="" />
              <div>
                <span className="hero-brand-name">
                  Flexbox<span className="hero-brand-dot">.</span>
                </span>
                <p>Flexible Innovation in Technology.</p>
              </div>
            </div>
            <dl className="hero-disciplines">
              <div>
                <dt>Website</dt>
                <dd>Dibangun sesuai kebutuhan usaha.</dd>
              </div>
              <div>
                <dt>UI/UX</dt>
                <dd>Alur dan tampilan yang mudah dipakai.</dd>
              </div>
              <div>
                <dt>Kolaborasi</dt>
                <dd>Dari ide, peninjauan, hingga peluncuran.</dd>
              </div>
            </dl>
            <div className="hero-brand-bottom">
              <div className="studio-people" aria-hidden="true">
                {team.map((member) => (
                  <span key={member.name}>
                    <img
                      src={member.photo}
                      alt=""
                      width="1066"
                      height="1600"
                      loading="eager"
                    />
                  </span>
                ))}
              </div>
              <p>
                Lima orang.
                <br />
                Satu tim yang saling melengkapi.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <div className="container studio-capabilities" aria-label="Bidang studio">
        <span>Desain & pengembangan website</span>
        <ul>
          <li>Web Engineering</li>
          <li>UI/UX Design</li>
          <li>Digital Solutions</li>
        </ul>
      </div>

      <section
        className="section container studio"
        aria-labelledby="studio-title"
      >
        <div className="studio-board" data-reveal>
          <div className="studio-board-top">
            <img src="/logo.svg" alt="" width="32" height="32" />
            <span>Independent digital studio</span>
          </div>
          <p className="studio-board-title">
            Ide Anda.
            <br />
            Kami bangun
            <br />
            <span>bersama.</span>
          </p>
          <div className="studio-board-bottom">
            <div className="studio-people" aria-hidden="true">
              {team.slice(0, 3).map((member) => (
                <span key={member.name}>
                  <img
                    src={member.photo}
                    alt=""
                    width="1066"
                    height="1600"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
            <p>
              Lima orang.
              <br />
              Desain hingga pengembangan.
            </p>
          </div>
        </div>
        <div className="studio-copy" data-reveal>
          <p className="label" data-index="01">
            Tentang studio
          </p>
          <h2 id="studio-title">
            Untuk kedai, toko, dan jasa yang ingin mudah ditemukan.
          </h2>
          <p>
            Pelanggan Anda membuka website untuk mencari jawaban: apa yang Anda
            tawarkan, di mana Anda berada, dan bagaimana cara menghubungi Anda.
            Kami memastikan jawaban itu ada di tempat yang tepat.
          </p>
          <Button href="/tentang" secondary>
            Kenali cara kerja kami
          </Button>
        </div>
      </section>

      <section
        className="section container home-services"
        aria-labelledby="services-title"
      >
        <header className="section-heading" data-reveal>
          <div>
            <p className="label" data-index="02">
              Layanan
            </p>
            <h2 id="services-title">Tiga cara kami membantu.</h2>
          </div>
          <Button href="/layanan" secondary>
            Detail layanan
          </Button>
        </header>
        <div className="service-cards">
          {services.map((service) => (
            <article className="service-card" key={service.number} data-reveal>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.audience}</p>
            </article>
          ))}
          <div className="service-card-dark-wrap" data-reveal>
            <a className="service-card service-card-dark" href="/kontak">
              <h3>Belum yakin yang mana?</h3>
              <p>Ceritakan usaha Anda. Kami bantu memilih.</p>
              <span className="service-cta-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="explorations" aria-labelledby="work-title">
        <div className="container">
          <header className="section-heading" data-reveal>
            <div>
              <p className="label" data-index="03">
                Karya
              </p>
              <h2 id="work-title">Website yang sudah kami bangun.</h2>
            </div>
            <Button href="/karya" secondary>
              Semua karya
            </Button>
          </header>
          <div className="project-fan">
            {works.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpen} />
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      {testimonials.length > 0 && (
        <section
          className="section container testimonials"
          aria-labelledby="testimonials-title"
        >
          <header data-reveal>
            <p className="label">Kata mereka</p>
            <h2 id="testimonials-title">
              Dari yang sudah bekerja bersama kami.
            </h2>
          </header>
          <div className="testimonial-list">
            {testimonials.map((item) => {
              const work = works.find((w) => w.id === item.work);
              return (
                <figure className="testimonial" key={item.quote} data-reveal>
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                    {work && <span className="project-code">{work.code}</span>}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <section
        className="section container process"
        aria-labelledby="process-title"
      >
        <header className="process-heading" data-reveal>
          <p className="label" data-index="04">
            Proses
          </p>
          <h2 id="process-title">Jelas dari percakapan pertama.</h2>
          <p>
            Anda tahu apa yang dikerjakan, kapan memberi masukan, dan apa
            langkah berikutnya.
          </p>
          <a className="text-link" href="/layanan#proses">
            Kenali proses kami <span aria-hidden="true">↗</span>
          </a>
        </header>
        <div className="process-copy">
          <ol className="process-steps">
            {stages.map((stage) => (
              <li key={stage.number} data-reveal>
                <span className="service-number">{stage.number}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section container home-faq"
        aria-labelledby="home-faq-title"
      >
        <header data-reveal>
          <p className="label" data-index="05">
            Pertanyaan umum
          </p>
          <h2 id="home-faq-title">Yang sering ditanyakan.</h2>
          <a className="text-link home-faq-more" href="/layanan#faq">
            Lihat semua {questions.length} pertanyaan
          </a>
        </header>
        <div className="faq-list" data-reveal>
          {questions.slice(0, 4).map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container closing" aria-labelledby="closing-title">
        <div className="closing-inner" data-reveal>
          <p className="label">Mulai sekarang</p>
          <h2 id="closing-title">
            Ceritakan usaha Anda. Kami bantu susun websitenya.
          </h2>
          <p>
            Tidak perlu brief lengkap. Cerita singkat tentang usaha Anda sudah
            cukup.
          </p>
          <Button href="/kontak">Hubungi kami</Button>
        </div>
      </section>
    </>
  );
}
