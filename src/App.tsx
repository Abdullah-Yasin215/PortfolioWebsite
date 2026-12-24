import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Layers,
  Mail,
  Moon,
  Server,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectItem,
  type ServiceIconName,
  type StatItem,
} from './data';
import { useCountUp, useInView, usePrefersReducedMotion, useScrollSpy, useTheme } from './hooks';
import { Avatar } from './components/Avatar';
import { ContactSection } from './components/ContactSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { RevealCard } from './components/RevealCard';
import { Sidebar, type NavItem } from './components/Sidebar';

function SocialLogo({ id }: { id: string }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.58 9.88h2.72v8.74H5.58V9.88Zm4.42 0h2.6v1.2h.04c.36-.69 1.25-1.42 2.57-1.42 2.75 0 3.26 1.81 3.26 4.16v4.8h-2.72v-4.25c0-1.01-.02-2.32-1.41-2.32-1.42 0-1.63 1.1-1.63 2.24v4.33H10V9.88Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47 0-.23-.01-.85-.01-1.67-2.71.59-3.28-1.31-3.28-1.31-.44-1.12-1.08-1.42-1.08-1.42-.88-.6.07-.59.07-.59.98.07 1.49 1 1.49 1 .87 1.49 2.28 1.06 2.83.81.09-.63.34-1.06.62-1.3-2.16-.25-4.43-1.08-4.43-4.8 0-1.06.38-1.93 1-2.61-.1-.25-.43-1.24.09-2.58 0 0 .82-.26 2.68 1a9.35 9.35 0 0 1 4.88 0c1.86-1.26 2.68-1 2.68-1 .52 1.34.19 2.33.09 2.58.62.68 1 1.55 1 2.61 0 3.73-2.27 4.55-4.44 4.79.35.3.66.89.66 1.8 0 1.3-.01 2.34-.01 2.66 0 .26.18.57.68.47A9.75 9.75 0 0 0 12 2.25Z" />
        </svg>
      );
    default:
      return <Mail className="h-[17px] w-[17px]" aria-hidden="true" />;
  }
}

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const iconClass = 'h-4 w-4 text-[#2C3138] dark:text-[#E5E7EB]';
  switch (name) {
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'server':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

function StatCounter({ stat, active }: { stat: StatItem; active: boolean }) {
  const count = useCountUp(stat.value, active);
  return (
    <div>
      <p className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#0F1114] tabular-nums dark:text-white sm:text-[42px]">
        {count}
        {stat.suffix ?? ''}
      </p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[#68707A] dark:text-[#9CA3AF]">
        {stat.label}
      </p>
    </div>
  );
}

export default function App() {
  const {
    profile,
    socials,
    stats,
    projects,
    services,
    skillGroups,
    experience,
    education,
    testimonials,
    blogPosts,
  } = portfolioData;

  const { isDark, toggleTheme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref: statsRef, isVisible: statsVisible } = useInView(0.2);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const hasResume = experience.length > 0 || education.length > 0;
  const hasTestimonials = testimonials.length > 0;
  const hasBlog = blogPosts.length > 0;

  const navItems: NavItem[] = useMemo(() => {
    const items: NavItem[] = [{ id: 'about', label: 'About' }];
    if (projects.length > 0) items.push({ id: 'portfolio', label: 'Portfolio' });
    if (services.length > 0) items.push({ id: 'services', label: 'Services' });
    if (hasTestimonials) items.push({ id: 'testimonials', label: 'Testimonials' });
    if (hasResume) items.push({ id: 'resume', label: 'Experience & Education' });
    if (hasBlog) items.push({ id: 'blog', label: 'Blog' });
    items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, [projects.length, services.length, hasTestimonials, hasResume, hasBlog]);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), [navItems]);
  const activeSection = useScrollSpy(sectionIds, 'about');

  const fullName = `${profile.firstName} ${profile.lastName}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-x-clip bg-[#eef2f5] text-[#0F1114] dark:bg-[#0B0D10] dark:text-[#F3F4F6]"
    >
      <div className="relative z-10 flex w-full max-w-[1200px] flex-col items-center px-4 pb-16 pt-7 sm:px-6 lg:px-8 lg:pt-10">
        {/* Exact Slate One two-tone display header */}
        <header className="mb-7 flex w-full flex-wrap items-center justify-between gap-4 sm:mb-9">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className="font-display text-[36px] font-extrabold leading-none tracking-[-0.04em] sm:text-[52px] lg:text-[62px]"
          >
            <span className="text-[#0F1114] dark:text-white">{profile.firstName} </span>
            <span className="text-[#B2BBC6] dark:text-[#4E5661]">{profile.lastName}</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav aria-label="Social links" className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noreferrer noopener'}
                  aria-label={social.label}
                  title={social.label}
                  className="glass-btn-light inline-flex h-10 w-10 items-center justify-center rounded-2xl text-[#0F1114] dark:text-[#F3F4F6]"
                >
                  <SocialLogo id={social.id} />
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="glass-btn-light inline-flex h-10 w-10 items-center justify-center rounded-2xl"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              aria-label="Go to contact section"
              title="Contact"
              className="glass-btn-dark inline-flex h-12 w-12 items-center justify-center rounded-[18px]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Main 1200px Slate One split: sticky dark sidebar + scrolling cards */}
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:items-start lg:gap-7">
          <Sidebar
            name={fullName}
            role={profile.role}
            initials={profile.initials}
            photoUrl={profile.photoUrl}
            availability={profile.availability}
            navItems={navItems}
            activeSection={activeSection}
          />

          <main className="min-w-0 space-y-6 lg:space-y-7">
            {/* 1. About Card */}
            <RevealCard id="about" immediate>
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[235px_minmax(0,1fr)] lg:grid-cols-[252px_minmax(0,1fr)] lg:gap-10">
                <div className="mx-auto w-full max-w-[260px] md:mx-0">
                  <Avatar
                    src={profile.photoUrl}
                    alt={`${fullName} portrait`}
                    initials={profile.initials}
                    variant="about"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                    {profile.greeting}
                  </p>

                  <h1 className="mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0F1114] dark:text-white sm:text-[38px] lg:text-[42px]">
                    {profile.headline}
                  </h1>

                  <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-[#525862] dark:text-[#B4BBC4]">
                    {profile.bio}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Core focus areas">
                    {profile.primaryTags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[#E4E8EC] bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#2C3138] dark:border-[#2C3037] dark:bg-[#1E2126]/80 dark:text-[#D1D5DB]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#contact"
                      className="glass-btn-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold whitespace-nowrap"
                    >
                      <span>Let&apos;s work together</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#portfolio"
                      className="glass-btn-light inline-flex items-center rounded-full px-6 py-3 text-[13px] font-semibold whitespace-nowrap"
                    >
                      <span>See my work</span>
                    </a>
                  </div>
                </div>
              </div>

              {stats.length > 0 && (
                <div
                  ref={statsRef}
                  className="mt-9 grid grid-cols-1 gap-6 border-t border-[#E9EDF1] pt-7 dark:border-[#26292E] sm:grid-cols-3 sm:gap-8"
                >
                  {stats.map((stat) => (
                    <StatCounter key={stat.label} stat={stat} active={statsVisible} />
                  ))}
                </div>
              )}
            </RevealCard>

            {/* 2. Projects Card (includes MentorHub) */}
            {projects.length > 0 && (
              <PortfolioSection projects={projects} onSelectProject={setSelectedProject} />
            )}

            {/* 3. Services / Core Skills Card */}
            {services.length > 0 && (
              <RevealCard id="services">
                <div className="mb-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                    Services &amp; Core Skills
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
                    What I do
                  </h2>
                </div>

                <div className="divide-y divide-[#ECEFF2] border-t border-[#ECEFF2] dark:divide-[#26292E] dark:border-[#26292E]">
                  {services.map((service) => {
                    const isOpen = expandedService === service.number;
                    return (
                      <div key={service.number} className="py-5 sm:py-6">
                        <button
                          type="button"
                          onClick={() => setExpandedService(isOpen ? null : service.number)}
                          aria-expanded={isOpen}
                          className="group flex w-full items-start gap-4 text-left sm:items-center sm:gap-6"
                        >
                          <span className="mt-1 shrink-0 font-mono text-[12px] tabular-nums text-[#868E96] dark:text-[#7E8691] sm:mt-0">
                            {service.number}
                          </span>

                          <span className="bubble-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#ECEFF2] bg-[#F8F9FA] dark:border-[#2A2E35] dark:bg-[#1C1F24]">
                            <ServiceIcon name={service.icon} />
                          </span>

                          <div className="min-w-0 flex-1">
                            <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.02em] text-[#0F1114] dark:text-white">
                              {service.title}
                            </h3>
                            <p className="mt-1 text-[14px] leading-relaxed text-[#58606A] dark:text-[#A9B1BB]">
                              {service.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            className={`mt-1 h-4 w-4 shrink-0 text-[#68707A] transition-transform duration-200 dark:text-[#9CA3AF] sm:mt-0 ${
                              isOpen
                                ? 'rotate-90 text-[#0F1114] dark:text-white'
                                : 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F1114] dark:group-hover:text-white'
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <ul className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-[92px]">
                            {service.tools.map((tool) => (
                              <li
                                key={tool}
                                className="rounded-full border border-[#E4E8EC] bg-white/85 px-3 py-1 font-mono text-[11px] text-[#3A414A] dark:border-[#2C3037] dark:bg-[#20242A] dark:text-[#D1D5DB]"
                              >
                                {tool}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>

                {skillGroups.length > 0 && (
                  <div className="mt-8 border-t border-[#ECEFF2] pt-7 dark:border-[#26292E]">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                      Technical toolkit
                    </h3>
                    <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                      {skillGroups.map((group) => (
                        <div key={group.group}>
                          <dt className="font-display text-[13px] font-bold text-[#0F1114] dark:text-white">
                            {group.group}
                          </dt>
                          <dd className="mt-1 text-[13px] leading-relaxed text-[#58606A] dark:text-[#A9B1BB]">
                            {group.items.join(' · ')}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </RevealCard>
            )}

            {/* 4. Testimonials — rendered strictly when resume data exists */}
            {hasTestimonials && (
              <RevealCard id="testimonials">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                  Testimonials
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
                  Kind words
                </h2>
                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {testimonials.map((item) => (
                    <figure
                      key={item.id}
                      className="rounded-2xl border border-[#ECEFF2] bg-[#F8F9FA] p-6 dark:border-[#26292E] dark:bg-[#1B1E23]"
                    >
                      <blockquote className="text-[14px] leading-relaxed text-[#2C3138] dark:text-[#D9DEE4]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-4 text-[13px] text-[#58606A] dark:text-[#9CA3AF]">
                        <span className="font-semibold text-[#0F1114] dark:text-white">
                          {item.author}
                        </span>{' '}
                        · {item.role}, {item.company}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </RevealCard>
            )}

            {/* 5. Experience & Education Timeline */}
            {hasResume && (
              <RevealCard id="resume">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
                      Experience &amp; Education
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#58606A] dark:text-[#9CA3AF]">
                      Roles, internships, and academic background.
                    </p>
                  </div>

                  {profile.resumeUrl && (
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFileName}
                      className="glass-btn-dark inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download resume</span>
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                      Experience
                    </h3>

                    <ol className="relative space-y-8 border-l border-[#E1E5EA] pl-6 dark:border-[#2A2E35]">
                      {experience.map((job) => (
                        <li key={`${job.company}-${job.role}-${job.period}`} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0F1114] dark:border-[#15171A] dark:bg-white"
                          />
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <h4 className="font-display text-[17px] font-bold tracking-tight text-[#0F1114] dark:text-white">
                              {job.role}
                            </h4>
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#68707A] dark:text-[#9CA3AF]">
                              {job.period}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[14px] font-medium text-[#4A525C] dark:text-[#C5CBD3]">
                            {job.company}
                            {job.location ? ` · ${job.location}` : ''}
                          </p>
                          <ul className="mt-2.5 space-y-1.5 text-[14px] leading-relaxed text-[#58606A] dark:text-[#A9B1BB]">
                            {job.bullets.map((bullet, idx) => (
                              <li key={idx}>{bullet}</li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                      Education
                    </h3>
                    <div className="space-y-5">
                      {education.map((item) => (
                        <div
                          key={`${item.institution}-${item.degree}`}
                          className="bubble-tile rounded-2xl border border-[#ECEFF2] bg-[#F8F9FA]/90 p-5 dark:border-[#26292E] dark:bg-[#1B1E23]"
                        >
                          <p className="font-mono text-[11px] tabular-nums text-[#68707A] dark:text-[#9CA3AF]">
                            {item.period}
                          </p>
                          <h4 className="mt-2 font-display text-[16px] font-bold text-[#0F1114] dark:text-white">
                            {item.degree}
                          </h4>
                          <p className="mt-1 text-[14px] text-[#525862] dark:text-[#B4BBC4]">
                            {item.institution} · {item.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealCard>
            )}

            {/* 6. Blog — rendered strictly when posts exist */}
            {hasBlog && (
              <RevealCard id="blog">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
                  Blog
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
                  Writing
                </h2>
                <div className="mt-6 divide-y divide-[#ECEFF2] dark:divide-[#26292E]">
                  {blogPosts.map((post) => (
                    <a
                      key={post.id}
                      href={post.href}
                      className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <span className="font-display text-[16px] font-bold text-[#0F1114] group-hover:underline dark:text-white">
                        {post.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#68707A] dark:text-[#9CA3AF]">
                        {post.date}
                      </span>
                    </a>
                  ))}
                </div>
              </RevealCard>
            )}

            {/* 7. Contact Card */}
            <ContactSection
              email={profile.email}
              phone={profile.phone}
              location={profile.location}
              socials={socials}
            />

            {/* 8. Footer with liquid glass back-to-top */}
            <footer className="bubble-card flex flex-col items-start justify-between gap-4 rounded-[30px] border border-white/85 bg-white/92 px-6 py-5 text-[13px] text-[#58606A] shadow-[0_1px_3px_rgba(15,17,20,0.035)] backdrop-blur-[14px] dark:border-[#252930] dark:bg-[#14161A]/90 dark:text-[#9CA3AF] sm:flex-row sm:items-center sm:px-9">
              <p>
                © {new Date().getFullYear()} {fullName}. Built in {profile.location}.
              </p>

              <button
                type="button"
                onClick={scrollToTop}
                className="glass-btn-light inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </footer>
          </main>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
