import SEO from "@/components/seo/SEO";
import SectionHeading from "@/components/common/SectionHeading";

interface LegalPageProps {
  title: string;
  path: string;
  intro: string;
}

export function LegalPage({ title, path, intro }: LegalPageProps) {
  return (
    <>
      <SEO title={`${title} | Migrato Dream Jobs`} description={intro} path={path} />
      <section className="section container-page max-w-3xl">
        <SectionHeading title={title} align="left" />
        <div className="space-y-4 text-sm leading-relaxed text-migdark/70">
          <p>{intro}</p>
          <p>
            This page is a placeholder. Full legal terms will be published here once finalised
            by Migrato Dream Jobs. For questions in the meantime, contact{" "}
            <a href="mailto:info@migratoglobals.com" className="font-semibold text-green-700">
              info@migratoglobals.com
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

export const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    path="/privacy-policy"
    intro="How Migrato Dream Jobs collects, uses and protects the personal information you share with us during your immigration assessment and application."
  />
);

export const Terms = () => (
  <LegalPage
    title="Terms & Conditions"
    path="/terms"
    intro="The terms that govern your use of the Migrato Dream Jobs website and our immigration advisory services."
  />
);

export const CookiePolicy = () => (
  <LegalPage
    title="Cookie Policy"
    path="/cookie-policy"
    intro="How Migrato Dream Jobs uses cookies and similar technologies on this website."
  />
);
