import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";

// Placeholder legal copy — replace with text reviewed by counsel before launch.
const DOCS: Record<string, { title: string; sections: [string, string][] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    sections: [
      ["Overview", "This placeholder policy describes how Datarivo Intelligence collects, uses and protects personal information. Replace it with your final, legally reviewed policy."],
      ["Data we process", "Business contact information (name, job title, business email and phone, company details) sourced from public and licensed sources, plus information you submit through our website."],
      ["Lawful basis", "Where GDPR applies we rely on legitimate interests for B2B data processing, and on consent for marketing communications where required."],
      ["Your rights", "You can request access, correction, deletion or opt-out at any time by emailing privacy@datarivointelligence.com. We honour CCPA \"Do Not Sell or Share\" requests."],
      ["Security", "We apply industry-standard technical and organisational measures, including encryption in transit and access controls."],
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    sections: [
      ["Acceptance", "These placeholder terms govern your use of the Datarivo website and services. Replace them with your final, legally reviewed terms."],
      ["Use of data", "Data is licensed for your internal business use and must be used in compliance with applicable laws, including anti-spam and privacy regulations."],
      ["Accounts", "You are responsible for safeguarding account credentials and for activity under your account."],
      ["Liability", "Services are provided \"as is\" to the maximum extent permitted by law."],
    ],
  },
};

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(DOCS).map((legal) => ({ legal }));
}

export async function generateMetadata({ params }: PageProps<"/[legal]">): Promise<Metadata> {
  const { legal } = await params;
  return { title: DOCS[legal]?.title };
}

export default async function Legal({ params }: PageProps<"/[legal]">) {
  const { legal } = await params;
  const doc = DOCS[legal];
  if (!doc) notFound();
  return (
    <>
      <PageHero title={doc.title} sub="Last updated: December 2026" crumbs={[{ label: doc.title }]} />
      <article className="prose-article mx-auto max-w-3xl px-5 pb-28">
        {doc.sections.map(([h, p]) => (
          <div key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </div>
        ))}
      </article>
    </>
  );
}
