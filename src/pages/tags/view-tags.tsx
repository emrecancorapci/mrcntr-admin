import { EyeIcon, PenIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import {
  type AppColumnDef,
  type AppTableRow,
  DataTable,
} from "@/components/table/data-table";
import {
  ContextMenuDeleteItem,
  ContextMenuWrapper,
} from "@/components/table/data-table-context-menu";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuSeparator,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import type { Tag } from "@/types";

import AddTag from "./components/add-tag";

export default function ViewTags() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await api.get<Tag[]>("/tags"),
  });

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <div className="grid gap-4 p-2">
      <div className="flex gap-4 items-end">
        <h1 className="text-6xl font-bold">Tags</h1>

        <div className="pb-2">
          <Dialog>
            <DialogTrigger
              render={<Button className="max-w-40">Add New Tag</Button>}
            />
            <DialogContent>
              <DialogHeader>Add New Tag</DialogHeader>
              <AddTag />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <ContextMenu>
        <ContextMenuWrapper invalidateKey={["tags"]}>
          <DataTable
            columns={columns}
            data={data}
            MenuContent={TableContextMenu}
          />
        </ContextMenuWrapper>
      </ContextMenu>
    </div>
  );
}

function TableContextMenu({ row }: { row: AppTableRow<Tag> }) {
  const navigate = useNavigate();
  const id: number = row.getValue("id");
  const name: string = row.getValue("title");

  return (
    <>
      <ContextMenuItem
        onClick={() => {
          navigate(`/tags/${String(id)}`);
        }}
      >
        <HugeiconsIcon icon={EyeIcon} strokeWidth={2} />
        View
      </ContextMenuItem>
      <ContextMenuItem
        onClick={() => {
          navigate(`/tags/${String(id)}/edit`);
        }}
      >
        <HugeiconsIcon icon={PenIcon} strokeWidth={2} />
        Edit
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuDeleteItem
        id={id}
        path="/tags/"
        title="Delete Tag"
        description={`Are you sure you want to delete tag ${name} (#${String(id)})?`}
      >
        Delete
      </ContextMenuDeleteItem>
    </>
  );
}

const columns: AppColumnDef<Tag>[] = [
  {
    accessorKey: "id",
  },
  {
    accessorKey: "title",
  },
  {
    accessorKey: "slug",
  },
  {
    accessorKey: "tag_type",
  },
  {
    accessorKey: "color",
  },
  {
    accessorKey: "icon",
  },
  {
    accessorKey: "proficiency",
  },
  {
    accessorKey: "parent_id",
  },
];
