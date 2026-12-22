import React from 'react';
import { Check, CheckCircle2, Minus } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { t } from '@/lib/translations';
import LogoLoop, { LogoItem } from './LogoLoop';
import { useTheme } from './ThemeProvider';

// Text-based logo badge component
const LogoBadge = ({ name }: { name: string }) => {
  const { theme } = useTheme();

  return (
    <span
      className={`font-semibold text-base px-5 py-2.5 rounded-lg transition-all duration-300 whitespace-nowrap ${
        theme === 'dark'
          ? 'bg-white/10 text-white/90 hover:bg-white/20'
          : 'bg-black/5 text-black/80 hover:bg-black/10'
      }`}
    >
      {name}
    </span>
  );
};

const SkillsSection = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const isEs = language === 'es';

  // Lifecycle coverage instead of self-rated percentages: a check means
  // hands-on experience in that stage, a dash means it is not his stage.
  // Stage order: Design, Fabrication, Inspection,
  // Installation/Mechanical Completion, Commissioning
  const lifecycleStages = isEs
    ? ['Diseño', 'Fabricación', 'Inspección', 'Instalación / Completamiento mecánico', 'Puesta en marcha']
    : ['Design', 'Fabrication', 'Inspection', 'Installation / Mechanical Completion', 'Commissioning'];

  const technicalSkills = [
    {
      name: isEs ? 'Recipientes a Presión' : 'Pressure Vessels',
      stages: [true, true, true, true, false],
    },
    {
      name: isEs
        ? 'Intercambiadores de Tubo y Coraza'
        : 'Shell & Tube Heat Exchangers',
      stages: [true, true, true, true, false],
    },
    {
      name: isEs ? 'Equipos Paquete' : 'Package Equipment',
      stages: [true, false, true, true, true],
    },
    {
      name: isEs ? 'Tuberías' : 'Piping',
      stages: [true, false, true, true, false],
    },
  ];

  const otherSkills = [
    "Problem Solving",
    "Team Collaboration",
    "Project Management",
    "CAD Design",
    "Agile Methodologies",
    "Technical Documentation"
  ];

  const otherSkillsTranslated = isEs ? [
    "Resolución de Problemas",
    "Colaboración en Equipo",
    "Gestión de Proyectos",
    "Manejo de CAD",
    "Metodologías Ágiles",
    "Documentación Técnica"
  ] : otherSkills;

  // English on the CEFR scale: B1 achieved, B2 in progress. A standard
  // scale plus the writing strength reads better than a "Fluent" label.
  const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const cefrAchieved = 3; // A1, A2, B1

  // Software logos for the logo loop - using consistent text badges
  const softwareLogos: LogoItem[] = [
    { node: <LogoBadge name="AutoCAD" />, title: "AutoCAD" },
    { node: <LogoBadge name="PVElite" />, title: "PVElite" },
    { node: <LogoBadge name="AMETank" />, title: "AMETank" },
    { node: <LogoBadge name="Python" />, title: "Python" },
    { node: <LogoBadge name="JavaScript" />, title: "JavaScript" },
    { node: <LogoBadge name="Excel" />, title: "Microsoft Excel" },
    { node: <LogoBadge name="Power BI" />, title: "Power BI" },
    { node: <LogoBadge name="ASPEN EDR" />, title: "ASPEN EDR" },
    { node: <LogoBadge name="HTRI" />, title: "HTRI" },
    { node: <LogoBadge name="Hexagon Tank" />, title: "Hexagon Tank" },
    { node: <LogoBadge name="OnShape" />, title: "OnShape" },
    { node: <LogoBadge name="BricsCAD" />, title: "BricsCAD" }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto container-padding">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="mb-6">{t('skillsTitle', language)}</h2>
          <p className="text-lg text-foreground/80">
            {t('skillsDescription', language)}
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-2">{t('technicalSkills', language)}</h3>
          <p className="text-foreground/70 mb-6">
            {isEs
              ? 'Cobertura a lo largo del ciclo de vida del proyecto, del diseño a la puesta en marcha.'
              : 'Coverage across the project lifecycle, from design to commissioning.'}
          </p>
          <div className="overflow-x-auto rounded-xl border border-border/50 bg-card/60 shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-sm sm:text-base">
              <caption className="sr-only">
                {isEs
                  ? 'Habilidades técnicas por etapa del ciclo de vida del proyecto'
                  : 'Technical skills by project lifecycle stage'}
              </caption>
              <thead>
                <tr className="bg-muted/50">
                  <th scope="col" className="w-[28%] px-4 py-4 text-left font-semibold">
                    <span className="sr-only">{t('technicalSkills', language)}</span>
                  </th>
                  {lifecycleStages.map((stage) => (
                    <th
                      key={stage}
                      scope="col"
                      className="px-2 py-4 text-center text-xs font-semibold sm:text-sm"
                    >
                      {stage}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {technicalSkills.map((skill) => (
                  <tr
                    key={skill.name}
                    className="border-t border-border/40 transition-colors hover:bg-muted/30"
                  >
                    <th scope="row" className="px-4 py-4 text-left font-medium">
                      {skill.name}
                    </th>
                    {skill.stages.map((covered, stageIndex) => (
                      <td key={lifecycleStages[stageIndex]} className="px-2 py-4 text-center">
                        {covered ? (
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue/15 text-brand-blue">
                            <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                            <span className="sr-only">{isEs ? 'Sí' : 'Yes'}</span>
                          </span>
                        ) : (
                          <>
                            <Minus className="mx-auto h-4 w-4 text-foreground/25" aria-hidden="true" />
                            <span className="sr-only">—</span>
                          </>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">{t('otherSkills', language)}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {otherSkillsTranslated.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="text-brand-teal h-5 w-5 flex-shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">{t('languages', language)}</h3>
            <div className="rounded-xl border border-border/50 bg-card/60 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium">{t('spanish', language)}</span>
                <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-sm font-medium text-brand-blue">
                  {t('native', language)}
                </span>
              </div>
              <div className="my-4 border-t border-border/40" />
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium">{t('english', language)}</span>
                <span className="whitespace-nowrap rounded-full bg-brand-blue/10 px-3 py-1 text-sm font-medium text-brand-blue">
                  {isEs ? 'B1 → B2 en curso' : 'B1 → B2 in progress'}
                </span>
              </div>
              <div
                className="mt-4 flex gap-1.5"
                role="img"
                aria-label={
                  isEs
                    ? 'Nivel de inglés B1 en la escala MCER, B2 en curso'
                    : 'English level B1 on the CEFR scale, B2 in progress'
                }
              >
                {cefrLevels.map((level, index) => (
                  <span
                    key={level}
                    aria-hidden="true"
                    className={`flex-1 rounded-md py-1.5 text-center text-[11px] font-semibold ${
                      index < cefrAchieved
                        ? 'bg-brand-blue text-white'
                        : index === cefrAchieved
                          ? 'border border-dashed border-brand-blue text-brand-blue'
                          : 'bg-muted text-foreground/40'
                    }`}
                  >
                    {level}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-teal" />
                <span className="text-sm text-foreground/70">
                  {isEs
                    ? 'Mi buena redacción técnica en inglés me permite desenvolverme con soltura en proyectos internacionales.'
                    : 'Strong technical writing in English, working smoothly on international projects.'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Software & Tools Logo Loop */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8 text-center">
            {isEs ? 'Software y Herramientas' : 'Software & Tools'}
          </h3>
          <div className="relative">
            <LogoLoop
              logos={softwareLogos}
              speed={60}
              direction="left"
              logoHeight={48}
              gap={64}
              pauseOnHover={true}
              fadeOut={true}
              scaleOnHover={true}
              ariaLabel="Software and tools logos"
              className={theme === 'dark' ? '[--logoloop-fadeColorAuto:hsl(222.2,84%,4.9%)]' : '[--logoloop-fadeColorAuto:hsl(210,40%,98%)]'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
