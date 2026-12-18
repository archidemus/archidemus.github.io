import { ArrowUp, ArrowUpRight } from "lucide-react";
import me from "@/assets/me.webp";
import { experience, profile } from "@/data/portfolio";

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
      <span className="sr-only"> (abre en otra pestaña)</span>
    </a>
  );
}

function Introduction() {
  return (
    <section className="intro" aria-labelledby="name">
      <div className="identity">
        <h1 id="name">{profile.name}</h1>
        <p className="role">{profile.role}</p>
      </div>
      <div className="portrait">
        <img src={me.src} alt={profile.name} width={me.width} height={me.height} />
      </div>
      <p className="bio" id="about">
        Dirijo el desarrollo de tecnología para minería subterránea. En Zentia conectamos sensores y
        software para que el jefe de turno pueda ubicar personas y equipos bajo tierra.
      </p>
      <div className="actions">
        <ExternalLink className="primary" href={profile.zentia}>
          Conocer Zentia
        </ExternalLink>
        <a href={`mailto:${profile.email}`}>Escríbeme</a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="projects" className="section experience">
      <h2 className="label" id="projects">
        Experiencia
      </h2>
      <ol className="timeline" id="stack">
        {experience.map(({ company, period, current, role, contribution, project }) => (
          <li key={company} data-current={current}>
            <div className="position">
              <h3>{company}</h3>
              <p>{role}</p>
            </div>
            <p className="period">{period}</p>
            <div className="contribution">
              <p>
                {contribution}
                {project && ` ${project.context}`}
              </p>
              {project && <ExternalLink href={project.url}>{project.source}</ExternalLink>}
            </div>
          </li>
        ))}
      </ol>
      <p className="education">
        Ingeniero Civil Informático <span>· Universidad Técnica Federico Santa María</span>
      </p>
    </section>
  );
}

export default function PersonalPortfolio() {
  return (
    <div className="page" id="hero">
      <header className="masthead">
        <a href="#hero" className="wordmark" aria-label="Ignacio Norambuena, inicio">
          IN<span>_</span>
        </a>
        <span>Santiago, Chile</span>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </header>
      <main>
        <Introduction />
        <Experience />
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <h2 className="label" id="contact-title">
            Contacto
          </h2>
          <a href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight aria-hidden="true" />
          </a>
        </section>
      </main>
      <footer>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <a className="top" href="#hero" aria-label="Volver al inicio">
          <ArrowUp size={19} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
