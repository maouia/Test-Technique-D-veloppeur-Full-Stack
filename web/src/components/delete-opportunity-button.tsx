"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteOpportunity } from "@/lib/api";
import { ConfirmDialog } from "@/components/confirm-dialog";

type Props = {
  id: string;
};

export function DeleteOpportunityButton({ id }: Props) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);

    try {
      await deleteOpportunity(id);
      toast.success("Opportunity deleted");
      router.push("/opportunities");
      router.refresh();
    } catch {
      toast.error("Could not delete opportunity");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <ConfirmDialog
      title="Delete opportunity"
      description="This action cannot be undone."
      confirmLabel="Delete"
      variant="destructive"
      onConfirm={handleDelete}
    >
      <Button variant="destructive" disabled={isDeleting}>
        {isDeleting ? "Deleting..." : "Delete"}
      </Button>
    </ConfirmDialog>
  );
}
