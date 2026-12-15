import { team } from '../data/content';

export default function TeamSection() {
  return (
    <section
      className="container section team-section"
      aria-labelledby="team-title"
    >
      <div className="support-section-heading" data-reveal>
        <p className="eyebrow">Tim Flexbox</p>
        <h2 id="team-title">Lima orang, satu arah.</h2>
        <p className="team-intro">
          Kenali orang-orang di balik desain, kode, dan setiap website yang kami
          bangun bersama.
        </p>
      </div>
      <ol className="member-grid">
        {team.map((member, i) => (
          <li
            className={`member-card ${i === 0 ? 'is-lead' : ''}`}
            key={member.name}
            data-reveal
          >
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
              <div className="member-top">
                <span className="member-position">{member.role}</span>
                <span className="member-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}/
                  {String(team.length).padStart(2, '0')}
                </span>
              </div>
              <h3>{member.name}</h3>
              <p className="member-specialty">{member.specialty}</p>
              <p className="member-focus">{member.focus}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
