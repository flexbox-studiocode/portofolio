import { team, channels } from '../data/content';

const instagram = channels.find(([label]) => label === 'Instagram');

export default function TeamSection() {
  return (
    <section
      className="container section team-section"
      aria-labelledby="team-title"
    >
      <header className="team-heading" data-reveal>
        <div>
          <p className="eyebrow">Kenali tim kami</p>
          <h2 id="team-title">Orang di balik Flexbox.</h2>
        </div>
        <p className="team-intro">
          Dari rancangan pertama sampai website siap digunakan, kami
          mengerjakannya bersama.
        </p>
      </header>
      <ol className="member-grid">
        {team.map((member, i) => (
          <li className="member-card" key={member.name} data-reveal>
            <div className="member-photo">
              <img
                src={member.photo}
                alt={`Foto ${member.name}, ${member.specialty} Flexbox`}
                width="1066"
                height="1600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="member-copy">
              <div className="member-name-row">
                <h3>{member.name}</h3>
                <span className="member-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="member-specialty">{member.specialty}</p>
              <p className="member-position">{member.role}</p>
              <p className="member-focus">{member.focus}</p>
            </div>
          </li>
        ))}
      </ol>
      <footer className="team-footer" data-reveal>
        <p>Lima peran yang saling melengkapi.</p>
        {instagram && (
          <a href={instagram[1]} target="_blank" rel="noreferrer">
            Keseharian kami di Instagram <span aria-hidden="true">↗</span>
          </a>
        )}
      </footer>
    </section>
  );
}
