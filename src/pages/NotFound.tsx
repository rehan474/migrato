import { Button } from "@/components/common/Button";
import SEO from "@/components/seo/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | Migrato Dream Jobs" description="This page doesn't exist." path="/404" />
      <section className="section container-page text-center">
        <p className="font-display text-6xl font-extrabold text-navy-600">404</p>
        <h1 className="mt-4 text-2xl">We couldn't find that page</h1>
        <p className="mt-3 text-migdark/65">
          The page you're looking for may have moved. Head back home or explore our visa services.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button as="a" href="/">
            Back to Home
          </Button>
        </div>
      </section>
    </>
  );
}
