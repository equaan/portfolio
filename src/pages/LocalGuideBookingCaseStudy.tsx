import { Helmet } from 'react-helmet-async';
import { Github } from 'lucide-react';
import { CaseStudyLayout, CaseStudySection } from '@/components/CaseStudyLayout';

const url = 'https://equaan.dev/projects/local-guide-booking';

const LocalGuideBookingCaseStudy = () => (
  <>
    <Helmet>
      <title>Local Guide Booking Case Study — DevSecOps Lab | Equaan</title>
      <meta name="title" content="Local Guide Booking Case Study — DevSecOps Lab | Equaan" />
      <meta name="description" content="A Flask course project with an 11-stage Jenkins pipeline, test and security gates, immutable Docker releases, GitOps deployment to local K3s, and monitoring." />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content="Local Guide Booking — DevSecOps Delivery Lab" />
      <meta property="og:description" content="A tested Flask booking app delivered through Jenkins, SonarQube, Trivy, Docker, Argo CD, and a single-node K3s lab." />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content="Local Guide Booking — DevSecOps Delivery Lab" />
      <meta name="twitter:description" content="A local-lab delivery chain from tests and security gates to GitOps deployment and monitoring." />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Local Guide Booking System — DevSecOps Delivery Case Study',
        author: { '@type': 'Person', name: 'Mohammad Equaan Kacchi' },
        about: ['Flask', 'Jenkins', 'Docker', 'K3s', 'Argo CD', 'GitOps', 'Prometheus'],
        url,
        mainEntityOfPage: url,
      })}</script>
    </Helmet>

    <CaseStudyLayout
      number="02"
      discipline="DevSecOps / course project"
      title="Local Guide Booking: a DevSecOps delivery lab"
      summary="A small Flask booking application used to build and examine the delivery path around it—from automated checks and image scanning to GitOps deployment and monitoring in a local Kubernetes lab."
      actions={[
        { href: 'https://github.com/equaan/local-guide-booking', label: 'Application repository', icon: <Github aria-hidden="true" /> },
        { href: 'https://github.com/equaan/local-guide-booking-gitops', label: 'GitOps repository', icon: <Github aria-hidden="true" /> },
      ]}
    >
      <CaseStudySection number="01" label="Context" title="Keep the application small; study the delivery path">
        <p>Local guides publish availability slots; travelers request bookings; guides confirm or cancel them. The application provides a concrete service around which to build tests, security checks, container packaging, deployment, and monitoring.</p>
        <p>The project guide records 51 unit and integration checks and five Selenium browser journeys. A prior coverage review recorded 94% application branch coverage.</p>
      </CaseStudySection>

      <CaseStudySection number="02" label="Delivery" title="An 11-stage Jenkins pipeline">
        <ol className="case-study-flow">
          <li><span>01</span><div><h3>Validate</h3><p>Pytest checks application rules; Selenium exercises five end-to-end user journeys.</p></div></li>
          <li><span>02</span><div><h3>Gate</h3><p>SonarQube analysis and its quality gate can stop later release stages.</p></div></li>
          <li><span>03</span><div><h3>Build and scan</h3><p>A two-stage, non-root Docker image is tagged immutably and scanned with Trivy.</p></div></li>
          <li><span>04</span><div><h3>Update Git</h3><p>Jenkins publishes the image and commits its new tag to a separate GitOps repository.</p></div></li>
          <li><span>05</span><div><h3>Reconcile and observe</h3><p>Argo CD and Helm update a single-node K3s lab; Prometheus and Grafana expose service signals.</p></div></li>
        </ol>
      </CaseStudySection>

      <CaseStudySection number="03" label="Engineering decisions" title="Where the reliability work sits">
        <ul className="case-study-point-list">
          <li><span>01</span><p>Database constraints enforce booking uniqueness under concurrent requests; status changes and their event records share a transaction.</p></li>
          <li><span>02</span><p>SonarQube and Trivy are pipeline gates, not just reports to inspect after release.</p></li>
          <li><span>03</span><p>Prometheus metrics use Flask URL rules rather than raw paths, avoiding labels that grow with each booking ID.</p></li>
          <li><span>04</span><p>A non-root migration init container runs before the app, resolving a startup issue where monitoring queried the database before migrations.</p></li>
        </ul>
      </CaseStudySection>

      <CaseStudySection number="04" label="Scope and limits" title="A local lab, not a production platform">
        <p>The guide documents a single-node WSL2/K3s environment. The demonstration uses ephemeral SQLite storage and does not provide high availability, production persistence, or a production service-level guarantee.</p>
        <p>That boundary matters: the project demonstrates deployment and operational patterns in a reproducible lab, not a live production service.</p>
      </CaseStudySection>

      <CaseStudySection number="05" label="Toolkit" title="Tools and systems">
        <ul className="case-study-tools">
          {['Flask', 'Pytest', 'Selenium', 'Jenkins', 'SonarQube', 'Docker', 'Trivy', 'Ansible', 'K3s', 'Helm', 'Argo CD', 'Prometheus', 'Grafana'].map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </CaseStudySection>
    </CaseStudyLayout>
  </>
);

export default LocalGuideBookingCaseStudy;