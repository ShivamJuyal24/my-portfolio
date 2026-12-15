import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ExpandableContribution } from "@/components/sections/expandable-contribution";
import { RevealMore } from "@/components/sections/reveal-more";

type PullRequest = {
  number: number;
  url: string;
  summary: ReactNode;
  details?: ReactNode;
  status: "Merged" | "Open" | "Closed";
};

type Contribution = {
  name: string;
  repoUrl: string;
  descriptor: string;
  tags: string[];
  date: string;
  prs: PullRequest[];
};

const contributions: Contribution[] = [
  {
    name: "Endora Commerce",
    repoUrl: "https://github.com/endora-commerce/endora-commerce",
    descriptor: "Open-source e-commerce platform",
    tags: ["Payments", "Developer Tooling", "Cross-Platform", "Accessibility", "TDD"],
    date: "Nov 2026 – Current",
    prs: [
      {
        number: 2485,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2485",
        summary: "Derived order currency from baskets and filtered delivery methods.",
        status: "Open",
      },
      {
        number: 2454,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2454",
        summary: "Prevented deferred step focus from losing price-list priority input.",
        status: "Merged",
      },
      {
        number: 2453,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2453",
        summary: "Showed counted unsaved changes in sticky admin form actions.",
        status: "Merged",
      },
      {
        number: 2446,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2446",
        summary: "Made ProductEditor Save assertions independent of preferences.",
        status: "Closed",
      },
      {
        number: 2404,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2404",
        summary: "Separated storefront authentication form actions from hints.",
        status: "Merged",
      },
      {
        number: 2401,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2401",
        summary: "Saved newsletter email templates in the selected language.",
        status: "Merged",
      },
      {
        number: 2308,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2308",
        summary: "Updated inline slot save behavior in declared forms.",
        status: "Merged",
      },
      {
        number: 2190,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2190",
        summary: "Restored storefront topbar contrast in dark mode.",
        status: "Merged",
      },
      {
        number: 1675,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1675",
        status: "Merged",
        summary: (
          <>
            <strong className="font-medium text-foreground">Transaction-safe deferred-payment credit release</strong>{" "}
            with idempotent processing and durable retries.
          </>
        ),
        details: (
          <>
            Deferred settlement could leave reserved customer credit unreleased.
            The payment transaction now records a durable release obligation,
            which is drained after commit and guarded against repeated or
            concurrent settlements to prevent double release on payment retries.
          </>
        ),
      },
      {
        number: 1962,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1962",
        status: "Merged",
        summary: (
          <>
            Fixed <strong className="font-medium text-foreground">cross-platform storefront packaging</strong>, resolving{" "}
            <strong className="font-medium text-foreground">18 existing test failures</strong> and restoring Windows builds.
          </>
        ),
        details: (
          <>
            Platform-native filesystem paths were not normalized at the
            construction boundary, causing storefront tests and package builds
            to fail on Windows. Normalizing paths where they are constructed
            aligned downstream consumers; the change resolved 18 existing
            storefront test failures and restored Windows package builds.
          </>
        ),
      },
      {
        number: 2004,
        url: "https://github.com/endora-commerce/endora-commerce/pull/2004",
        status: "Merged",
        summary: (
          <>
            Corrected <strong className="font-medium text-foreground">deployment-aware migration guidance</strong> and verified{" "}
            <strong className="font-medium text-foreground">391 migration tests</strong>.
          </>
        ),
        details: (
          <>
            Migration scaffolding did not clearly reflect the deployment
            target. The CLI now emits target-specific guidance, with regression
            coverage developed RED-to-GREEN. Verification recorded 391 passing
            migration tests using a temporary local launcher workaround.
          </>
        ),
      },
      {
        number: 1998,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1998",
        status: "Merged",
        summary: (
          <>
            Fixed <strong className="font-medium text-foreground">Windows test infrastructure</strong> to unblock migration regression testing.
          </>
        ),
        details: (
          <>
            Workspace ownership resolution was incompatible with Windows path
            separators. It now uses native separators while retaining directory
            boundary checks, unblocking migration regression testing.
          </>
        ),
      },
      {
        number: 1775,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1775",
        status: "Merged",
        summary: (
          <>
            Added <strong className="font-medium text-foreground">safe rollback and accessible feedback</strong> for language-preference save failures.
          </>
        ),
        details: (
          <>
            A failed save silently reverted the selected language. The update
            adds localized inline error feedback and a screen-reader
            announcement while preserving safe rollback behavior.
          </>
        ),
      },
      {
        number: 1742,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1742",
        status: "Merged",
        summary: (
          <>
            Added <strong className="font-medium text-foreground">image guards</strong> to transactional email rendering for correct customer email display.
          </>
        ),
      },
      {
        number: 1765,
        url: "https://github.com/endora-commerce/endora-commerce/pull/1765",
        status: "Merged",
        summary: (
          <>
            Improved PWA accessibility tests — helps catch accessibility
            regressions.
          </>
        ),
      },
    ],
  },
  {
    name: "Plannotator",
    repoUrl: "https://github.com/backnotprop/plannotator",
    descriptor: "Plan review tool for AI coding agents",
    tags: ["JSON", "Persistence", "Testing"],
    date: "Nov 2026",
    prs: [
      {
        number: 3580,
        url: "https://github.com/backnotprop/plannotator/pull/3580",
        status: "Merged",
        summary: (
          <>
            Fixed session-label loss across restarts with{" "}
            <strong className="font-medium text-foreground">JSON-backed persistence</strong>.
          </>
        ),
        details: (
          <>
            Session labels were lost when the server restarted. The change
            persists them in JSON, writes only on changes, gives live state
            precedence, and adds regression tests to keep labels available
            after restarts.
          </>
        ),
      },
    ],
  },
  {
    name: "flisk-tools",
    repoUrl: "https://github.com/flisk-sh/flisk-tools",
    descriptor: "Utilities for Cloudflare Workers / Hono",
    tags: ["Cloudflare Workers", "Hono", "TDD"],
    date: "Oct 2026",
    prs: [
      {
        number: 47,
        url: "https://github.com/flisk-sh/flisk-tools/pull/47",
        status: "Merged",
        summary: (
          <>
            Fixed trailing-slash{" "}
            <strong className="font-medium text-foreground">404 routing bugs</strong>{" "}
            with query-preserving redirects and{" "}
            <strong className="font-medium text-foreground">168/168 tests passing</strong>.
          </>
        ),
        details: (
          <>
            Trailing-slash URLs did not reach their intended Cloudflare
            Workers/Hono routes. Query-preserving 301 redirects were added with
            test-driven coverage, preserving URL query strings while routing
            these requests correctly.
          </>
        ),
      },
    ],
  },
  {
    name: "MATE",
    repoUrl: "https://github.com/antiv/mate",
    descriptor: "Open-source multi-agent framework",
    tags: ["Python", "FastAPI"],
    date: "Nov 2026",
    prs: [
      {
        number: 383,
        url: "https://github.com/antiv/mate/pull/383",
        summary: "Added return type annotations to the authentication routes.",
        status: "Merged",
      },
    ],
  },
  {
    name: "cal.diy",
    repoUrl: "https://github.com/calcom/cal.diy",
    descriptor: "Open-source scheduling platform",
    tags: ["TypeScript", "tRPC"],
    date: "Nov 2026",
    prs: [
      {
        number: 30567,
        url: "https://github.com/calcom/cal.diy/pull/30567",
        summary: "Sanitized credential keys and selected only needed fields in tRPC.",
        status: "Open",
      },
    ],
  },
  {
    name: "BullMQ",
    repoUrl: "https://github.com/taskforcesh/bullmq",
    descriptor: "Redis-based job queue",
    tags: ["TypeScript", "Job Scheduling"],
    date: "Nov 2026",
    prs: [
      {
        number: 5096,
        url: "https://github.com/taskforcesh/bullmq/pull/5096",
        summary: "Accepted a count when upserting a job scheduler to seed initial jobs.",
        status: "Closed",
      },
    ],
  },
  {
    name: "Plane",
    repoUrl: "https://github.com/makeplane/plane",
    descriptor: "Open-source project management",
    tags: ["Python", "API"],
    date: "Nov 2026",
    prs: [
      {
        number: 10226,
        url: "https://github.com/makeplane/plane/pull/10226",
        summary: "Rejected unsupported query parameters on the work-item list API.",
        status: "Open",
      },
    ],
  },
  {
    name: "Next.js",
    repoUrl: "https://github.com/vercel/next.js",
    descriptor: "React framework",
    tags: ["TypeScript", "Testing"],
    date: "Nov 2026",
    prs: [
      {
        number: 101243,
        url: "https://github.com/vercel/next.js/pull/101243",
        summary: "Made a static fetch action test independent of server instance count.",
        status: "Open",
      },
    ],
  },
  {
    name: "Cloudflare Security Audit Skill",
    repoUrl: "https://github.com/cloudflare/security-audit-skill",
    descriptor: "Security audit skill for coding agents",
    tags: ["Documentation", "Security"],
    date: "Nov 2026",
    prs: [
      {
        number: 132,
        url: "https://github.com/cloudflare/security-audit-skill/pull/132",
        summary: "Documented recon deployment controls as ledger units.",
        status: "Merged",
      },
    ],
  },
  {
    name: "Convex Backend",
    repoUrl: "https://github.com/convex/convex-backend",
    descriptor: "Open-source reactive backend",
    tags: ["ESLint", "JavaScript"],
    date: "Oct 2026",
    prs: [
      {
        number: 604,
        url: "https://github.com/convex/convex-backend/pull/604",
        summary: 'Treated "use node" as a directive only when it is the first statement.',
        status: "Closed",
      },
    ],
  },
];

const allPrs = contributions.flatMap((contribution) => contribution.prs);
const mergedCount = allPrs.filter((pr) => pr.status === "Merged").length;
const openCount = allPrs.filter((pr) => pr.status === "Open").length;
const closedCount = allPrs.filter((pr) => pr.status === "Closed").length;

function PullRequestList({ name, prs }: { name: string; prs: PullRequest[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {prs.map((pr) => (
        <li key={pr.number} className="flex min-w-0 items-start gap-2">
          <span aria-hidden="true" className="shrink-0 text-text-muted">–</span>
          <div className="min-w-0 flex-1">
            <ExpandableContribution
              summary={pr.summary}
              details={pr.details}
              prLink={
                <>
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} pull request #${pr.number} (opens in a new tab)`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-muted underline-offset-4 decoration-accent-hover hover:text-accent-hover hover:underline"
                  >
                    PR #{pr.number}
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <span className="font-mono text-[11px] text-text-muted">
                    {pr.status === "Closed" ? "Closed (not merged)" : pr.status}
                  </span>
                </>
              }
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ContributionArticle({ contribution, preview }: { contribution: Contribution; preview: boolean }) {
  const prs = [...contribution.prs].sort((a, b) => b.number - a.number);
  const merged = prs.filter((pr) => pr.status === "Merged").length;
  const Heading = preview ? "h3" : "h2";

  return (
    <article className="py-5 first:pt-0 last:pb-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <Heading className="type-card">
            <a
              href={contribution.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground hover:text-accent-hover"
            >
              {contribution.name}
              <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
            </a>
          </Heading>
          <p className="text-sm text-text-body">
            {contribution.descriptor}
          </p>
        </div>
        <span className="shrink-0 font-mono text-xs text-text-muted">
          {prs.length} {prs.length === 1 ? "PR" : "PRs"} · {merged} merged · {contribution.date}
        </span>
      </div>

      <ul aria-label={`${contribution.name} technologies`} className="mt-3 flex flex-wrap gap-1.5">
        {contribution.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-[var(--radius-small)] bg-foreground/5 px-2 py-1 font-mono text-[11px] leading-tight text-text-body"
          >
            {tag}
          </li>
        ))}
      </ul>

      <PullRequestList name={contribution.name} prs={prs.slice(0, 4)} />
      {prs.length > 4 && (
        <RevealMore showLabel={`View all ${prs.length} PRs`} hideLabel="Show fewer PRs" variant="prs">
          <PullRequestList name={contribution.name} prs={prs.slice(4)} />
        </RevealMore>
      )}
    </article>
  );
}

export function OpenSourceContributions({ preview = false }: { preview?: boolean }) {
  const visibleContributions = preview ? contributions.slice(0, 2) : contributions;

  return (
    <div>
      <p className="mb-4 text-sm leading-relaxed text-text-body">
        {allPrs.length} pull requests across {contributions.length} repositories: {mergedCount} merged, {openCount} open, {closedCount} closed without merging.
      </p>
      <div className="divide-y divide-border">
        {visibleContributions.map((contribution) => (
          <ContributionArticle key={contribution.repoUrl} contribution={contribution} preview={preview} />
        ))}
      </div>
      {preview && (
        <div className="mt-8 flex justify-center">
          <Link
            href="/open-source"
            className="group inline-flex items-center gap-2 rounded-[var(--radius-small)] border border-border px-4 py-2 text-sm text-text-body transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            Show all contributions ({contributions.length})
            <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
