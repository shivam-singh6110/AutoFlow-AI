import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChartIcon,
  DatabaseIcon,
  MailIcon,
  SyncIcon,
  UsersIcon,
  ChevronIcon,
} from '../assets/icons.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const FEATURES = [
  {
    title: 'Duplicate data cleaning',
    description:
      'AI scans 10,000+ customer rows and removes duplicates across email, phone, and company fields — preserving the richest record.',
    icon: DatabaseIcon,
    span: 'col-span-1 row-span-1',
  },
  {
    title: 'Top customer identification',
    description:
      'Instantly rank accounts by revenue, engagement, and growth potential. No more manual sorting in Excel.',
    icon: UsersIcon,
    span: 'col-span-1 row-span-1',
  },
  {
    title: 'Monthly revenue calculation',
    description:
      'Aggregate CRM and spreadsheet data to compute accurate monthly revenue with regional currency support.',
    icon: ChartIcon,
    span: 'col-span-1 row-span-1',
  },
  {
    title: 'Auto chart generation',
    description:
      'Generate bar, line, and pie charts from your cleaned data — publication-ready visuals in seconds.',
    icon: ChartIcon,
    span: 'col-span-2 row-span-1',
  },
  {
    title: 'Report email to manager',
    description:
      'Schedule automated report delivery with charts attached. Your manager gets insights before standup.',
    icon: MailIcon,
    span: 'col-span-1 row-span-1',
  },
  {
    title: 'CRM + Excel sync',
    description:
      'Bi-directional sync between Salesforce, HubSpot, and Excel exports. One source of truth for your team.',
    icon: SyncIcon,
    span: 'col-span-3 row-span-1',
  },
];

export default function Features() {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const activeIndexRef = useRef(0);
  const isDesktopRef = useRef(isDesktop);
  const [openIndex, setOpenIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(0);

  useEffect(() => {
    isDesktopRef.current = isDesktop;
  }, [isDesktop]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handler = (event) => {
      const wasDesktop = isDesktopRef.current;
      isDesktopRef.current = event.matches;
      if (wasDesktop && !event.matches) {
        setOpenIndex(activeIndexRef.current);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleBentoEnter = useCallback((index) => {
    activeIndexRef.current = index;
    setHoveredIndex(index);
  }, []);

  const handleAccordionToggle = useCallback((index) => {
    activeIndexRef.current = index;
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }, []);

  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="features-heading" className="section-heading">
            Everything your sales data needs
          </h2>
          <p className="section-subheading mx-auto">
            Six core automations that replace hours of manual spreadsheet work — from cleaning to
            reporting.
          </p>
        </header>

        {/* Desktop Bento Grid */}
        <div className="mt-12 hidden md:grid md:grid-cols-3 md:gap-4" aria-label="Product features">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = hoveredIndex === index;
            return (
              <article
                key={feature.title}
                className={`bento-node rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 ${feature.span} ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => handleBentoEnter(index)}
                onFocus={() => handleBentoEnter(index)}
                tabIndex={0}
              >
                <div className="mb-4 inline-flex rounded-lg bg-[var(--color-primary)]/15 p-2.5 text-[var(--color-primary-light)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-base font-bold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Mobile Accordion */}
        <div className="mt-12 space-y-2 md:hidden" aria-label="Product features">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const isOpen = openIndex === index;
            return (
              <div
                key={feature.title}
                className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
              >
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors duration-[180ms] ease-out"
                  aria-expanded={isOpen}
                  onClick={() => handleAccordionToggle(index)}
                >
                  <div className="inline-flex rounded-lg bg-[var(--color-primary)]/15 p-2 text-[var(--color-primary-light)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="flex-1 text-sm font-semibold">{feature.title}</span>
                  <ChevronIcon open={isOpen} />
                </button>
                <div
                  className="accordion-panel overflow-hidden transition-[max-height,opacity] duration-[350ms] ease-in-out"
                  style={{
                    maxHeight: isOpen ? '200px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="px-4 pb-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
