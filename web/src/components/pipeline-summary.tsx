import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatStage } from "@/lib/format";
import type { PipelineSummary } from "@/lib/types";

type Props = {
  summary: PipelineSummary;
};

export function PipelineSummary({ summary }: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <Card className="bg-gradient-to-br from-primary to-primary/85 text-primary-foreground shadow-lg shadow-primary/10">
        <CardHeader>
          <CardTitle className="text-base">Open pipeline</CardTitle>
          <CardDescription className="text-primary-foreground/75">
            Current weighted view of active revenue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-semibold tracking-tight">
            {formatCurrency(summary.totalOpenValue)}
          </div>
          <p className="mt-2 text-sm text-primary-foreground/80">
            {summary.openCount} open opportunities
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">By stage</CardTitle>
          <CardDescription>
            A quick breakdown of where active deals currently sit.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.byStage.map((item) => (
              <div
                key={item.stage}
                className="rounded-xl border border-border/70 bg-muted/35 p-4 transition-colors hover:bg-muted/55"
              >
                <div className="text-sm font-medium text-muted-foreground">
                  {formatStage(item.stage)}
                </div>
                <div className="mt-3 text-2xl font-semibold tracking-tight">
                  {formatCurrency(item.value)}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {item.count} opportunities
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
