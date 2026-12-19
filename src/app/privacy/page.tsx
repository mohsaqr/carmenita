import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy notice — Carmenita",
};

/**
 * Public privacy notice. Readable signed out: `/privacy` is in the
 * proxy's PUBLIC_PATHS, and LayoutShell renders it without the app
 * chrome (the header and sidebar call signed-in APIs). The text is the
 * owner-approved notice, published verbatim; change wording only with
 * the owner.
 */

const EMAIL = "saqr@saqr.me";

function Mail() {
  return (
    <a href={`mailto:${EMAIL}`} className="underline underline-offset-2 hover:text-foreground">
      {EMAIL}
    </a>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">{children}</code>;
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-10" suppressHydrationWarning>
      <article className="mx-auto max-w-2xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Carmenita
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Privacy notice — Carmenita</h1>
          <p>
            Carmenita is a multiple-choice quiz tool, offered as an application with accounts at
            carmenita.lacarm.com and as a demonstration copy at saqr.me/carmenita/ that has no server
            component.
          </p>
        </div>

        <Section title="Who is responsible">
          <p>
            Mohammed Saqr, University of Eastern Finland (<Mail />).
          </p>
        </Section>

        <Section title="What is collected">
          <List>
            <li>
              <strong className="text-foreground">carmenita.lacarm.com:</strong> a username and a password,
              stored only as a salted hash. Accounts are created by an administrator. Content is stored under
              the account: question banks, quizzes, the extracted text and file name of uploaded documents
              (files are not kept), quiz attempts with answers and response times, notes, saved conversations
              with a language model, and settings, including any provider API keys entered.
            </li>
            <li>
              <strong className="text-foreground">saqr.me/carmenita/:</strong> nothing is collected.
            </li>
          </List>
        </Section>

        <Section title="Why">
          <p>
            Only to provide the service: sign-in, a private question bank per account, scoring and analytics
            shown to that account. Account data are not used for research.
          </p>
        </Section>

        <Section title="Where it is kept and for how long">
          <List>
            <li>
              <strong className="text-foreground">carmenita.lacarm.com:</strong> a database on the
              service&apos;s own server in Finland (EU). Account data are kept until the account is deleted.
              Sessions expire after 30 days. The server log records requests that change data or fail, with
              username, path and file name; request bodies, passwords, API keys, prompts and document text are
              not logged. Web server access logs are kept for 14 days.
            </li>
            <li>
              <strong className="text-foreground">saqr.me/carmenita/:</strong> browser storage on the device,
              until site data are cleared.
            </li>
          </List>
        </Section>

        <Section title="Services that receive data">
          <List>
            <li>
              <strong className="text-foreground">Language-model providers (carmenita.lacarm.com only):</strong>{" "}
              for generating, tagging or explaining questions and for chat, the relevant text is sent from the
              server to the provider configured for the account, with that account&apos;s key: OpenAI,
              Anthropic, Google Gemini, Groq, Together AI, Azure OpenAI, OpenRouter, Dynasite (api.dynasite.org,
              operated by the same maintainer) or a custom endpoint. Each provider&apos;s own terms apply.
            </li>
            <li>
              <strong className="text-foreground">Cloudflare</strong> delivers both deployments and processes
              connection data such as IP addresses.
            </li>
            <li>
              <strong className="text-foreground">Other accounts:</strong> usernames are visible to signed-in
              users for sending copies of questions; a received copy shows the sender&apos;s username.
            </li>
          </List>
          <p>No analytics or advertising services are used.</p>
        </Section>

        <Section title="Cookies and browser storage">
          <List>
            <li>
              <Code>carmenita_session</Code> (carmenita.lacarm.com): a strictly necessary session cookie, 30
              days, removed at sign-out.
            </li>
            <li>Session storage: page state such as filters, cleared when the tab closes.</li>
            <li>
              IndexedDB <Code>carmenita-local</Code> (saqr.me/carmenita/ only): the local quiz database.
            </li>
          </List>
        </Section>

        <Section title="Rights and deletion">
          <p>
            Quizzes, questions, documents, chats and settings can be deleted in the application, and question
            banks exported (GIFT, Aiken, Markdown). Deletion of an account and its data is requested from the
            administrator; self-service deletion is planned for a later version. Requests to access or correct
            data are made by email. For the demonstration copy, clearing the site&apos;s data removes
            everything.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            <Mail />
          </p>
        </Section>
      </article>
    </div>
  );
}
