"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createOpportunity, updateOpportunity } from "@/lib/api";
import { formatClientType, formatStage } from "@/lib/format";
import type { ClientOption, Opportunity, OpportunityStage } from "@/lib/types";

const stages: OpportunityStage[] = [
  "LEAD",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
];

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.coerce.number().positive("Amount must be greater than zero"),
  expectedCloseDate: z.string().min(1, "Expected close date is required"),
  stage: z.enum(stages),
  clientId: z.string().min(1, "Client is required"),
});

type FormValues = z.infer<typeof schema>;
type FormInput = z.input<typeof schema>;

type Props = {
  clients: ClientOption[];
  opportunity?: Opportunity;
};

function clientLabel(client: ClientOption) {
  const label = client.label || "Unnamed client";
  const detail = client.email || client.phone;
  const suffix = detail ? ` - ${detail}` : "";

  return `${label} (${formatClientType(client.type)})${suffix}`;
}

export function OpportunityForm({ clients, opportunity }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: opportunity?.title ?? "",
      amount: opportunity?.amount ?? 0,
      expectedCloseDate: opportunity?.expectedCloseDate.slice(0, 10) ?? "",
      stage: opportunity?.stage ?? "LEAD",
      clientId: opportunity?.client.id ?? "",
    },
  });

  async function onSubmit(values: FormValues) {
    setError(null);

    try {
      const saved = opportunity
        ? await updateOpportunity(opportunity.id, values)
        : await createOpportunity(values);

      toast.success(
        opportunity ? "Opportunity updated" : "Opportunity created",
      );
      router.push(`/opportunities/${saved.id}`);
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not save opportunity",
      );
      toast.error("Could not save opportunity");
    }
  }

  return (
    <Card>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader className="border-b border-border/60 bg-muted/20">
          <CardTitle>{opportunity ? "Edit opportunity" : "New opportunity"}</CardTitle>
          <CardDescription>
            Keep the commercial context clear so the team can act quickly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="space-y-4 rounded-2xl border border-border/70 bg-background/80 p-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Opportunity info</h2>
              <p className="text-sm text-muted-foreground">
                Core information used in the pipeline and detail views.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...form.register("title")} />
              {form.formState.errors.title ? (
                <p className="text-sm text-destructive">
                  {form.formState.errors.title.message}
                </p>
              ) : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  {...form.register("amount")}
                />
                {form.formState.errors.amount ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.amount.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedCloseDate">Expected close date</Label>
                <Input
                  id="expectedCloseDate"
                  type="date"
                  {...form.register("expectedCloseDate")}
                />
                {form.formState.errors.expectedCloseDate ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.expectedCloseDate.message}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-border/70 bg-background/80 p-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Assignment</h2>
              <p className="text-sm text-muted-foreground">
                Set the stage and link the opportunity to the right client.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Stage</Label>
                <Controller
                  name="stage"
                  control={form.control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {formatStage(stage)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {form.formState.errors.stage ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.stage.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label>Client</Label>
                {clients.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 p-4 text-sm">
                    <p className="font-medium">No clients available</p>
                    <p className="mt-1 text-muted-foreground">
                      Create a client first, then come back to assign the opportunity.
                    </p>
                    <Button asChild variant="link" className="mt-2 h-auto px-0">
                      <Link href="/clients/new">Create client</Link>
                    </Button>
                  </div>
                ) : (
                  <>
                    <Controller
                      name="clientId"
                      control={form.control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a client" />
                          </SelectTrigger>
                          <SelectContent>
                            {clients.map((client) => (
                              <SelectItem key={client.id} value={client.id}>
                                {clientLabel(client)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <Button asChild variant="link" className="h-auto px-0 text-sm">
                      <Link href="/clients/new">Create another client</Link>
                    </Button>
                  </>
                )}
                {form.formState.errors.clientId ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.clientId.message}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={form.formState.isSubmitting || clients.length === 0}
          >
            {form.formState.isSubmitting ? "Saving..." : "Save"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
