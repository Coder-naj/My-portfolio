export const TechStack = ({ skills }) => {
  return (
    <section className="skills" id="skills" data-section-title="SKILLS">
      <header className="skills__intro">
        <p className="section-label">Toolkit — 005</p>
        <h2 className="skills__heading">Tools &amp; Technologies</h2>
        <p className="text-mute max-w-xl">
          The design tools I work in every day, and the web stack behind my live projects.
        </p>
      </header>
      <div className="tech-stack">
        {skills.map((skill) => (
          <div key={skill} className="tech-pill">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};