import { Helmet } from 'react-helmet-async';
import { Github } from 'lucide-react';
import { CaseStudyLayout, CaseStudySection } from '@/components/CaseStudyLayout';

const url = 'https://equaan.dev/projects/backstage-idp';

const BackstageIDPCaseStudy = () => (
  <>
    <Helmet>
      <title>Backstage IDP Case Study — Multi-Cloud Onboarding | Equaan</title>
      <meta name="title" content="Backstage IDP Case Study — Multi-Cloud Onboarding | Equaan" />
      <meta name="description" content="How a Backstage portal, reusable templates, and versioned Terraform modules produce reviewable infrastructure pull requests across AWS, Azure, and GCP." />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content="Backstage IDP Case Study — Multi-Cloud Onboarding" />
      <meta property="og:description" content="A three-repository Backstage workflow for form-driven templates, tagged infrastructure modules, and reviewed GitHub pull requests." />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content="Backstage IDP Case Study — Multi-Cloud Onboarding" />
      <meta name="twitter:description" content="Backstage templates, reusable Terraform modules, and a reviewable GitOps handoff." />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Backstage IDP for Multi-Cloud Onboarding — Case Study',
        author: { '@type': 'Person', name: 'Mohammad Equaan Kacchi' },
        about: ['Backstage.io', 'Terraform', 'Nunjucks', 'GitOps', 'Internal Developer Platform'],
        url,
        mainEntityOfPage: url,
      })}</script>
    </Helmet>

    <CaseStudyLayout
      number="01"
      discipline="Platform engineering / Opt IT Technologies"
      title="Backstage IDP for multi-cloud onboarding"
      summary="A three-repository Backstage system connecting form-driven templates, versioned infrastructure modules, and reviewable pull requests on client repositories."
      actions={[
        { href: 'https://github.com/equaan/backstage', label: 'Backstage app', icon: <Github aria-hidden="true" /> },
        { href: 'https://github.com/equaan/opt-it-catalog', label: 'Template catalog', icon: <Github aria-hidden="true" /> },
        { href: 'https://github.com/equaan/opt-it-modules', label: 'Terraform modules', icon: <Github aria-hidden="true" /> },
      ]}
    >
      <CaseStudySection number="01" label="Context" title="The problem">
        <p>Client infrastructure onboarding involved repeating similar Terraform work across projects and cloud providers. The work called for a shared starting point while keeping generated changes visible to engineers.</p>
        <p>The aim was not to apply infrastructure automatically. It was to make a configured proposal that a person could inspect and approve before the client ran Terraform.</p>
      </CaseStudySection>

      <CaseStudySection number="02" label="Architecture" title="Three repositories, separate roles">
        <ol className="case-study-flow">
          <li><span>01</span><div><h3>Backstage app</h3><p>Hosts the portal, service catalog, and scaffolder experience.</p></div></li>
          <li><span>02</span><div><h3>Template catalog</h3><p>Stores template definitions, form steps, and Nunjucks-rendered starter files.</p></div></li>
          <li><span>03</span><div><h3>Versioned modules</h3><p>Holds reusable infrastructure modules referenced by Git tags.</p></div></li>
          <li><span>04</span><div><h3>Review and handoff</h3><p>The generated changes are opened as a client-repository pull request for review before Terraform is applied.</p></div></li>
        </ol>
      </CaseStudySection>

      <CaseStudySection number="03" label="Implementation" title="Forms become reviewable code">
        <p>I contributed to more than seven Backstage Scaffolder templates and a seven-step client-onboarding wizard spanning AWS, Azure, and GCP infrastructure, CI/CD, observability, security, and containers.</p>
        <ul className="case-study-point-list">
          <li><span>01</span><p>Form values drive conditional template steps and selected infrastructure components.</p></li>
          <li><span>02</span><p>Templates fetch module versions pinned to Git tags, keeping upgrades explicit.</p></li>
          <li><span>03</span><p>Nunjucks renders the selected skeleton files with the submitted values.</p></li>
          <li><span>04</span><p>The workflow opens a pull request rather than applying resources from the portal.</p></li>
        </ul>
      </CaseStudySection>

      <CaseStudySection number="04" label="Trade-offs" title="A deliberate human review step">
        <p>The pull-request handoff adds a review step, but keeps generated infrastructure visible in Git before anyone applies it. The client or engineer remains responsible for review, merge, credentials, and the Terraform run.</p>
        <p>No onboarding-time reduction is stated here: the project materials do not include a verified before-and-after measurement.</p>
      </CaseStudySection>

      <CaseStudySection number="05" label="Toolkit" title="Tools and systems">
        <ul className="case-study-tools">
          {['Backstage.io', 'Terraform', 'Nunjucks', 'GitHub Actions', 'GitHub API', 'AWS', 'Azure', 'GCP', 'Git tags'].map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </CaseStudySection>
    </CaseStudyLayout>
  </>
);

export default BackstageIDPCaseStudy;