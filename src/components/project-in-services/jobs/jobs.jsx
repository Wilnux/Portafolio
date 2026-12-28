"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Jobs_Card from "./jobs-card.jsx";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, staggerDelay } from "@/components/animations";

export default function Jobs() {
  const { t } = useLanguage();

  // El orden debe coincidir con jobs.items en src/locales/projects-in-services/{en,es}.json
  const jobImages = [
    "/img/project-in-services/jobs/Job-Orgaanika.avif",
    "/img/project-in-services/jobs/Aula-Perspectalatam.avif",
    "/img/project-in-services/jobs/Cuevacorporacion.avif",
    "/img/project-in-services/jobs/Perspectalatam.avif",
    "/img/project-in-services/jobs/Job-Mined-World.avif",
    "/img/project-in-services/jobs/Job-GV.avif",
    "/img/project-in-services/jobs/Job-FWP.avif",
    "/img/project-in-services/jobs/Job-Equipo-Gen.avif",
    "/img/project-in-services/jobs/Job-WB.avif",
    "/img/project-in-services/jobs/Job-Identimax.avif",
    "/img/project-in-services/jobs/Job-UkiyoSteel.avif",
    "/img/project-in-services/jobs/Job-Gustavo.avif",
  ];

  const jobLinks = [
    [{ href: "https://us.orgaanika.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://aula.perspectalatam.com/aula-login/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://cuevacorporacion.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://perspectalatam.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://mined.world/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://gianvictorcueva.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://futureworldproducts.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://equipogen.com/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://worldbinary.pro/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://identimax.vercel.app/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://ukiyo-steel-six.vercel.app/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
    [{ href: "https://portafoliogustavo.vercel.app/", label: t.jobs.viewButton, icon: FaExternalLinkAlt }],
  ];

  return (
    <div>
      <article className="space-y-8 pt-12">
        <h2 className="text-3xl font-bold text-center text-[#d4a574]">
          {t.jobs.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.jobs.items.map((item, index) => (
            <Reveal key={index} delay={staggerDelay(index % 3)}>
              <Jobs_Card
                image={jobImages[index]}
                title={item.title}
                description={item.description}
                links={jobLinks[index]}
              />
            </Reveal>
          ))}
        </div>
      </article>
    </div>
  );
}
