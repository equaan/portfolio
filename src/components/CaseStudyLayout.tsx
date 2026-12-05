import type { ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export type CaseStudyAction = {
  href: string;
  label: string;
  icon?: ReactNode;
};

type CaseStudyLayoutProps = {
  number: string;
  discipline: string;
  title: string;
  summary: string;
  actions: CaseStudyAction[];
  children: ReactNode;
};

type CaseStudySectionProps = {
  number: string;
  label: string;
  title: string;
  children: ReactNode;
};

export const CaseStudySection = ({ number, label, title, children }: CaseStudySectionProps) => (
  <section className="case-study-section">
    <header className="case-study-section-heading">
      <p>{number} / {label}</p>
      <h2>{title}</h2>
    </header>
    <div className="case-study-section-content">{children}</div>
  </section>
);

export const CaseStudyLayout = ({
  number,
  discipline,
  title,
  summary,
  actions,
  children,
}: CaseStudyLayoutProps) => (
  <>
    <Helmet>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
      />
    </Helmet>
    <div className="portfolio-site case-study-page min-h-screen bg-background text-foreground">
      <div className="case-study-shell">
        <nav className="case-study-navigation" aria-label="Case study navigation">
          <Button asChild variant="link" className="case-study-back-link">
            <Link to="/#projects">
              <ArrowLeft aria-hidden="true" />
              Back to selected work
            </Link>
          </Button>
        </nav>

        <header className="case-study-header">
          <div className="case-study-meta">
            <span>Field note / {number}</span>
            <span>{discipline}</span>
          </div>
          <p className="case-study-kicker">Systems Atlas / Project record</p>
          <h1 className="case-study-title">{title}</h1>
          <p className="case-study-summary">{summary}</p>
          <nav className="case-study-actions" aria-label="Project source repositories">
            {actions.map((action) => (
              <Button asChild variant="outline" className="case-study-action" key={action.href}>
                <a href={action.href} target="_blank" rel="noopener noreferrer">
                  {action.icon}
                  {action.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ))}
          </nav>
        </header>

        <article className="case-study-article">{children}</article>

        <footer className="case-study-footer">
          <p>End of field note / {number}</p>
          <Button asChild variant="outline" className="case-study-action">
            <Link to="/#projects">
              <ArrowLeft aria-hidden="true" />
              All selected work
            </Link>
          </Button>
        </footer>
      </div>
    </div>
  </>
);