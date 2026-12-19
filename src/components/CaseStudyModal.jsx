import { useEffect, useRef } from "react";
import { useAudio } from "../context/SoundContext";

export const CaseStudyModal = ({ project, onClose }) => {
  const { playSynth } = useAudio();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (previous && typeof previous.focus === "function") previous.focus();
    };
  }, [project, onClose]);

  if (!project) return null;
  const titleId = `case-study-title-${project.id}`;

  return (
    <div className="case-study-modal is-open" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="case-study-modal__backdrop" onClick={onClose} />
      <div className="case-study-modal__dialog" data-lenis-prevent>
        <button
          ref={closeRef}
          type="button"
          className="modal-close-btn"
          aria-label="Close project details"
          onClick={() => {
            playSynth(350, "sine", 0.04);
            onClose();
          }}
          data-cursor="CLOSE"
        >
          ✕
        </button>

        <div className="case-study-modal__content">
          <div className="section-label">
            {project.categoryLabel} — {project.year}
          </div>
          <h2 id={titleId} className="case-study__title">
            {project.title}
          </h2>
          {project.role && <p className="case-study__role">My role: {project.role}</p>}
          <p className="case-study__desc">{project.description}</p>

          <div className="case-study__box">
            <h3 className="case-study__h">How it’s built</h3>
            <p className="case-study__muted">{project.solution}</p>
          </div>

          {project.highlights?.length > 0 && (
            <div className="case-study__block">
              <h3 className="case-study__h">Highlights</h3>
              <ul className="case-study__highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="case-study__tags">
            {project.tags.map((tag) => (
              <span key={tag} className="case-study__tag">
                {tag}
              </span>
            ))}
          </div>

          {project.links?.length > 0 && (
            <div className="case-study__links">
              {project.links.map((l) => (
                <a key={l.url} className="case-study__link" href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
