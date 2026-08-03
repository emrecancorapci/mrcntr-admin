import { Trash } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";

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
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useTableDeleteActionStore } from "@/stores/table-actions";

export function DeleteDialogWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { actionPath, dialogTitle, dialogDescription, deleteId, clearDelete } =
    useTableDeleteActionStore();

  const { mutate } = useMutation({
    mutationFn: async () => {
      if (deleteId && actionPath) {
        return await api.del(`${actionPath}${String(deleteId)}`);
      } else {
        throw new Error("No id or action path provided");
      }
    },
    onSuccess: () => {
      clearDelete();
    },
  });

  return (
    <Dialog
      open={deleteId !== undefined}
      onOpenChange={(state) => {
        if (!state) {
          clearDelete();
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
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              mutate();
            }}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteTrigger({
  id,
  path,
  title = "Delete",
  description,
}: {
  id: number;
  path: string;
  title?: string;
  description?: string;
}) {
  const requestDelete = useTableDeleteActionStore((s) => s.requestDelete);

  return (
    <DialogTrigger
      nativeButton={false}
      render={(props) => (
        <ContextMenuItem
          {...props}
          className="text-destructive"
          onClick={(e) => {
            props.onClick?.(e);
            requestDelete(id, path, title, description);
          }}
        >
          <HugeiconsIcon icon={Trash} strokeWidth={2} />
          Delete
        </ContextMenuItem>
      )}
    />
  );
}
