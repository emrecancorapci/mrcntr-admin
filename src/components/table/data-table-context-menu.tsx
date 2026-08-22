import { Trash } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type React from "react";
import { Button } from "@/components/ui/button";
import { ContextMenuItem } from "@/components/ui/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useTableContextMenuStore } from "@/stores/table-actions";

export function ContextMenuWrapper({
  children,
  invalidateKey,
}: {
  children: React.ReactNode;
  invalidateKey?: unknown[];
}) {
  const {
    id,
    deletePath,
    dialogTitle,
    dialogDescription,
    dialogSubmit,
    clear,
  } = useTableContextMenuStore();
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      if (id && deletePath) {
        return await api.del(`${deletePath}${String(id)}`);
      } else {
        throw new Error("No id or action path provided");
      }
    },
    onSuccess: () => {
      if (invalidateKey) {
        queryClient.invalidateQueries({ queryKey: invalidateKey });
      }
      clear();
    },
  });

  return (
    <Dialog
      open={id !== undefined}
      onOpenChange={(state) => {
        if (!state) {
          clear();
        }
      }}
    >
      {children}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          {dialogDescription && (
            <DialogDescription>{dialogDescription}</DialogDescription>
          )}
        </DialogHeader>
        {error && <span>Error: {error.message}</span>}
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={() => {
              mutate();
            }}
          >
            {dialogSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ContextMenuDeleteItem({
  id,
  path,
  title = "Delete",
  description,
  submit = "Delete",
  children,
}: {
  id: number;
  path: string;
  title?: string;
  description?: string;
  submit?: string;
  children: React.ReactNode;
}) {
  const openDeleteDialog = useTableContextMenuStore(
    (s) => s.openDeleteDialog,
  );

  return (
    <ContextMenuItem
      variant="destructive"
      onClick={() => {
        openDeleteDialog(id, path, title, description, submit);
      }}
    >
      <HugeiconsIcon icon={Trash} strokeWidth={2} />
      {children}
    </ContextMenuItem>
  );
}
