import { Helmet } from 'react-helmet-async';
import { Github } from 'lucide-react';
import { CaseStudyLayout, CaseStudySection } from '@/components/CaseStudyLayout';

const url = 'https://equaan.dev/projects/cloud-cost-optimization';

const CloudCostOptimizationCaseStudy = () => (
  <>
    <Helmet>
      <title>Cloud Cost Optimization Case Study — Jenkins Logs to S3 | Equaan</title>
      <meta name="title" content="Cloud Cost Optimization Case Study — Jenkins Logs to S3 | Equaan" />
      <meta name="description" content="A Bash and AWS CLI workflow that copies dated Jenkins build logs to S3. The implementation and limits are separated from unverified savings claims." />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content="Cloud Cost Optimization — Jenkins Logs to S3" />
      <meta property="og:description" content="A repository-based review of a Jenkins log archival script, its S3 workflow, and the evidence limits around cost savings." />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content="Cloud Cost Optimization — Jenkins Logs to S3" />
      <meta name="twitter:description" content="Bash, AWS CLI, S3 lifecycle intent, and an evidence-led look at a Jenkins log archival project." />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Cloud Cost Optimization Engine — Case Study',
        author: { '@type': 'Person', name: 'Mohammad Equaan Kacchi' },
        about: ['Jenkins', 'Bash', 'AWS CLI', 'Amazon S3', 'Cloud cost optimization'],
        url,
        mainEntityOfPage: url,
      })}</script>
    </Helmet>

    <CaseStudyLayout
      number="03"
      discipline="Cloud infrastructure / personal project"
      title="Jenkins log archival to Amazon S3"
      summary="A small Bash utility that finds Jenkins build logs dated today and copies them into an S3 key layout, with a cron schedule and lifecycle approach described in the project README."
      actions={[
        { href: 'https://github.com/equaan/cloud-cost-optimization', label: 'Project repository', icon: <Github aria-hidden="true" /> },
      ]}
    >
      <CaseStudySection number="01" label="Context" title="Retain logs without treating every copy as active data">
        <p>The project describes Jenkins build logs stored on server disks or EBS even when they are not routinely used for analysis. Its goal is to archive recent logs to S3 and use lower-cost storage tiers and retention rules for older copies.</p>
      </CaseStudySection>

      <CaseStudySection number="02" label="Implementation" title="Select, name, and copy">
        <ol className="case-study-flow">
          <li><span>01</span><div><h3>Check prerequisites</h3><p>The script checks for the AWS CLI and verifies that AWS credentials can identify the caller.</p></div></li>
          <li><span>02</span><div><h3>Find today's logs</h3><p>It walks Jenkins job and build directories under the configured Jenkins home and compares each log's modification date with the current date.</p></div></li>
          <li><span>03</span><div><h3>Copy to S3</h3><p>AWS CLI copies matching logs using job, date, and build values in the object key.</p></div></li>
          <li><span>04</span><div><h3>Schedule the run</h3><p>The README documents a daily cron schedule and describes S3 lifecycle tiering and expiration.</p></div></li>
        </ol>
      </CaseStudySection>

      <CaseStudySection number="03" label="Trade-offs" title="What the repository proves—and what it doesn't">
        <ul className="case-study-point-list">
          <li><span>01</span><p>The checked-in script copies log files; it does not delete the originals from Jenkins storage.</p></li>
          <li><span>02</span><p>The README describes lifecycle policies, but the repository contains no lifecycle-policy definition to inspect.</p></li>
          <li><span>03</span><p>The README reports approximately 50% lower log-storage costs. No before-and-after bill or cost worksheet is included, so that figure is not presented as a verified measurement.</p></li>
          <li><span>04</span><p>The script uses a configured Jenkins path and S3 bucket; adapting it for another environment requires changing those settings and validating access.</p></li>
        </ul>
        <p className="case-study-evidence-note">The demonstrated behavior is log selection and S3 upload. Lower storage cost is the design intent; measured savings are not established by the repository evidence.</p>
      </CaseStudySection>

      <CaseStudySection number="04" label="Toolkit" title="Tools and systems">
        <ul className="case-study-tools">
          {['Bash', 'AWS CLI', 'Amazon S3', 'S3 lifecycle policies', 'Jenkins', 'Linux cron'].map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </CaseStudySection>
    </CaseStudyLayout>
  </>
);

export default CloudCostOptimizationCaseStudy;