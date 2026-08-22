import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { TagResponse } from "@/types";
import TagDetails from "./components/tag-details";

export default function ViewTag() {
  const { id } = useParams();

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["tags", id],
    queryFn: async () => await api.get<TagResponse>(`/tags/${id ?? ""}`),
  });

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  if (!id) {
    return <span>Error: No id</span>; 
  }

  return (
    <div className="grid gap-4 p-2">
      <div className="flex gap-4 items-end">
        <h1 className="text-6xl font-bold">Tag</h1>
        <div className="flex gap-2 pb-2">
          <Button variant="outline" render={<Link to="/tags" />}>
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
            Back to Tags
          </Button>
          <Button render={<Link to={`/tags/${id}/edit`} />}>Edit Tag</Button>
        </div>
      </div>
      <TagDetails tag={data} />
    </div>
  );
}
