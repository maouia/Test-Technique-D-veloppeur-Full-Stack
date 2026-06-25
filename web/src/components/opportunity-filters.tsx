"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatClientType, formatStage } from "@/lib/format";
import type { ClientType, OpportunityStage } from "@/lib/types";

const stages: OpportunityStage[] = [
  "LEAD",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
];

const clientTypes: ClientType[] = ["COMPANY", "INDIVIDUAL"];

type Props = {
  stage?: string;
  clientType?: string;
};

export function OpportunityFilters({ stage, clientType }: Props) {
  const router = useRouter();

  function updateFilter(name: "stage" | "clientType", value: string) {
    const params = new URLSearchParams(window.location.search);

    if (value === "all") {
      params.delete(name);
    } else {
      params.set(name, value);
    }

    params.set("page", "1");
    router.push(`/opportunities?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-background/80 p-3 shadow-sm sm:flex-row sm:items-center">
      <Select value={stage ?? "all"} onValueChange={(value) => updateFilter("stage", value)}>
        <SelectTrigger className="w-full border-border/60 bg-background sm:w-[190px]">
          <SelectValue placeholder="Stage" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All stages</SelectItem>
          {stages.map((item) => (
            <SelectItem key={item} value={item}>
              {formatStage(item)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={clientType ?? "all"} onValueChange={(value) => updateFilter("clientType", value)}>
        <SelectTrigger className="w-full border-border/60 bg-background sm:w-[190px]">
          <SelectValue placeholder="Client type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All client types</SelectItem>
          {clientTypes.map((item) => (
            <SelectItem key={item} value={item}>
              {formatClientType(item)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        type="button"
        variant="ghost"
        className="sm:ml-auto"
        onClick={() => router.push("/opportunities")}
      >
        Reset filters
      </Button>
    </div>
  );
}
