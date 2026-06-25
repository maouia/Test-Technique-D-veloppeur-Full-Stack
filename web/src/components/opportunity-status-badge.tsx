import { Badge } from "@/components/ui/badge";
import { formatStage } from "@/lib/format";
import type { OpportunityStage } from "@/lib/types";

type Props = {
  stage?: OpportunityStage;
  problemReasons?: string[];
};

export function OpportunityStatusBadge({ stage, problemReasons = [] }: Props) {
  if (problemReasons.includes("overdue")) {
    return <Badge className="border-destructive/20 bg-destructive/10 text-destructive">Overdue</Badge>;
  }

  if (problemReasons.includes("stagnant")) {
    return (
      <Badge className="border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200">
        Stagnant
      </Badge>
    );
  }

  if (!stage) {
    return <Badge variant="outline">Healthy</Badge>;
  }

  return (
    <Badge variant="outline" className="border-border/80 bg-background/80 text-muted-foreground">
      {formatStage(stage)}
    </Badge>
  );
}
