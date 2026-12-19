import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const About = ({ profile }) => {
  const statsRef = useRef([]);

  useEffect(() => {
    statsRef.current.forEach((statEl) => {
      if (!statEl) return;
      const target = parseInt(statEl.dataset.count, 10);
      gsap.to(statEl, {
        scrollTrigger: { trigger: statEl, start: "top 85%" },
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: "power2.out"
      });
    });
  }, []);

  return (
    <section className="about-spread" id="about" data-section-title="ABOUT">
      <div className="about-spread__media" data-cursor="ME">
        <img
          src="./2.png"
          alt={`Portrait of ${profile.fullName || profile.name}`}
          loading="lazy"
        />
      </div>
      <div className="about-spread__copy">
        <p className="section-label">Profile — 002</p>
        <h2 className="display-lg">Designer first. Builder too.</h2>
        <p className="text-mute text-lg leading-relaxed mt-4">
          I’m {profile.fullName} ({profile.name}), a brand and motion designer from {profile.location}. I design logos and brand identities, animate them, and make 3D visuals. I use AI tools to explore ideas quickly, then finish every design by hand in Illustrator, Photoshop, After Effects and Blender.
        </p>
        <p className="text-mute text-lg leading-relaxed mt-4">
          In 2026 I started building the web apps my own projects needed: threshop.com for my handmade-crafts brand THREE, and Guru, a study planner for SSC &amp; HSC students. I design and direct them and build them with AI-assisted development, so they come out in Bangla and English, work well on phones and, where it helps, keep working offline.
        </p>
        <p className="text-mute text-lg leading-relaxed mt-4">
          I also studied pharmacy (B.Pharm, M.Pharm) and worked in sales at Sanofi and Nestlé Bangladesh.
        </p>

        <div className="about-spread__stats mt-8">
          {profile.stats.map((stat, idx) => (
            <div key={idx}>
              <div
                className="stat__num"
                data-count={stat.count}
                ref={(el) => (statsRef.current[idx] = el)}
              >
                0
              </div>
              <div className="stat__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};