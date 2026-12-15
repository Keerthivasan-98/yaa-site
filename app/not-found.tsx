import type { Metadata } from "next";
import Icon from "@/components/Icon";
import TLink from "@/components/TLink";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found — Yaa Creations",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHero
        title={<>Page <span className="hl">not found</span></>}
        crumb="404"
        lead="The page you were looking for has moved or no longer exists."
      />
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <TLink href="/" className="btn btn-dark">Back to Home <Icon name="arrow" /></TLink>
        </div>
      </section>
    </>
  );
}
