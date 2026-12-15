import projects from '../data/projects';
import works from '../data/works';
import LineTitle from '../components/LineTitle';
import ProjectCard from '../components/ProjectCard';

export default function Work({ onOpen }) {
  return (
    <div className="container work-page">
      <header className="page-intro work-intro">
        <p className="eyebrow">
          Karya · {works.length} website · {projects.length} studi konsep
        </p>
        <LineTitle>Karya kami.</LineTitle>
        <div className="work-description">
          <p>
            Website dan aplikasi yang sudah tayang, dari profil usaha dan
            sekolah sampai alat internal tim. Buka tiap karya untuk melihat
            konteks dan apa yang kami kerjakan.
          </p>
        </div>
      </header>
      <section
        className="project-flex"
        data-layout="wrap"
        aria-label="Karya"
        data-lenis-prevent-horizontal
      >
        {works.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={index === 0}
            onOpen={onOpen}
          />
        ))}
      </section>
      <section className="work-studies" aria-labelledby="studies-title">
        <header className="section-heading">
          <div>
            <p className="label">Eksplorasi</p>
            <h2 id="studies-title">Studi desain yang kami buat sendiri.</h2>
          </div>
          <span className="concept-note">Bukan proyek klien</span>
        </header>
        <div className="project-flex" data-layout="wrap">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpen} />
          ))}
        </div>
      </section>
    </div>
  );
}
