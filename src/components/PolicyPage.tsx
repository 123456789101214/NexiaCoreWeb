import Link from "next/link";
import Footer from "@/components/footer/Footer";
import { HexagonThemeToggler } from "@/components/ui/HexagonThemeToggler";
import { NexiaLogo } from "@/components/ui/NexiaLogo";
import { BUSINESS } from "@/constants/business";

export interface Policy {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
}

const link = "font-medium text-text-primary underline underline-offset-4";

export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <>
      <header className="border-b border-border-main">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-text-primary"><NexiaLogo className="h-8 w-auto" /></Link>
          <div className="flex items-center gap-4">
            <Link href="/" className={`text-sm ${link}`}>Back to the website</Link>
            <HexagonThemeToggler />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <h1 className="text-3xl font-bold text-text-primary md:text-4xl">{policy.title}</h1>
        <p className="mt-2 text-sm">Last updated: {policy.lastUpdated}</p>
        <p className="mt-6 leading-relaxed">{policy.intro}</p>

        {policy.sections.map(({ heading, list, paragraphs }) => (
          <section key={heading} className="mt-10">
            <h2 className="text-xl font-semibold text-text-primary">{heading}</h2>
            {list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {paragraphs?.map((text) => <p key={text} className="mt-3 leading-relaxed">{text}</p>)}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-text-primary">Contact us</h2>
          <address className="mt-3 space-y-1 not-italic leading-relaxed">
            <p className="font-medium text-text-primary">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>Phone: <a href={BUSINESS.phoneLink} className={link}>{BUSINESS.phone}</a></p>
            <p>Email: <a href={`mailto:${BUSINESS.email}`} className={`break-all ${link}`}>{BUSINESS.email}</a></p>
          </address>
        </section>
      </main>
      <Footer />
    </>
  );
}
