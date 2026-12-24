import { ArrowUpRight } from 'lucide-react';
import { Avatar } from './Avatar';

export interface NavItem {
  id: string;
  label: string;
}

interface SidebarProps {
  name: string;
  role: string;
  initials: string;
  photoUrl?: string;
  availability: string;
  navItems: NavItem[];
  activeSection: string;
}

export function Sidebar({
  name,
  role,
  initials,
  photoUrl,
  availability,
  navItems,
  activeSection,
}: SidebarProps) {
  return (
    <aside
      aria-label="Profile navigation"
      className="bubble-card rounded-[30px] border border-white/8 bg-[#0F1114]/95 p-6 text-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.38)] backdrop-blur-[14px] dark:border-[#26292E] dark:bg-[#0D0F12]/95 lg:sticky lg:top-6 lg:flex lg:min-h-[580px] lg:flex-col lg:justify-between lg:p-7"
    >
      <div>
        <div className="flex items-center gap-3.5">
          <Avatar src={photoUrl} alt={name} initials={initials} variant="sidebar" />
          <div className="min-w-0">
            <p className="truncate font-display text-[17px] font-bold tracking-tight text-white">
              {name}
            </p>
            <p className="truncate font-mono text-[11px] uppercase tracking-[0.09em] text-[#9AA1AA]">
              {role}
            </p>
          </div>
        </div>

        <div className="my-6 h-px bg-white/10 lg:my-7" />

        <nav aria-label="Section menu">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7F8791]">
            Menu
          </p>

          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-all duration-200 whitespace-nowrap shrink-0 lg:flex lg:w-full lg:gap-2 lg:rounded-xl lg:px-2.5 lg:py-2.5 lg:text-[10.5px] lg:tracking-[0.05em] ${
                      isActive
                        ? 'bg-white/14 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                        : 'bg-white/5 text-[#A7AEB7] hover:bg-white/10 hover:text-white lg:bg-transparent'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-white' : 'bg-white/25'
                      }`}
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-6 lg:mt-8">
        <div className="mb-5 hidden h-px bg-white/10 lg:block" />
        <p className="mb-4 flex items-center gap-2.5 text-[13px] text-[#C9CFD6]">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
          <span>{availability}</span>
        </p>

        <a
          href="#contact"
          className="glass-btn-sidebar inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[13px] font-semibold whitespace-nowrap"
        >
          <span>Hire me</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
