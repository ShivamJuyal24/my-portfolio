import { Shell } from "@/components/layout/shell";
import { OpenSourceContributions } from "@/components/sections/open-source-contributions";

export const metadata = { title: "Open Source Contributions" };

export default function OpenSourcePage() {
  return (
    <Shell>
      <div className="pt-16 md:pt-24">
        <h1 className="type-section">Open Source Contributions</h1>
        <p className="mt-2 text-muted-foreground">
          Pull requests to community projects, from payments to developer tooling.
        </p>
      </div>
      <div className="mt-8">
        <OpenSourceContributions />
      </div>
    </Shell>
  );
}
