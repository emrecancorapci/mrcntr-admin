import { Trash } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ContextMenuItem } from "@/components/ui/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";

export default function DeleteTagDialog({
  id,
  children,
}: {
  id: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const { mutate, isPending: _ } = useMutation({
    mutationFn: async () => {
      return await api.del(`/tags/${String(id)}`);
    },
    onSuccess: () => {
      setOpen(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children}
      <DialogTrigger
        nativeButton={false}
        render={(props) => (
          <ContextMenuItem
            {...props}
            className="text-destructive"
            onClick={(e) => {
              // Keep Base UI trigger handler intact while preventing menu collapse issues
              props.onClick?.(e);
              setOpen(true);
            }}
          >
            <HugeiconsIcon icon={Trash} strokeWidth={2} />
            Delete
          </ContextMenuItem>
        )}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure you want to delete tag #{id}?</DialogTitle>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button type="button" variant="destructive" onClick={() => mutate()}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
