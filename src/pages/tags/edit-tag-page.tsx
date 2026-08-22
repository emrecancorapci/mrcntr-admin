import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { TagResponse } from "@/types";
import EditTag from "./components/edit-tag";

export default function EditTagPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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
        <h1 className="text-6xl font-bold">Edit Tag</h1>
        <div className="pb-2">
          <Button variant="outline" render={<Link to={`/tags/${id}`} />}>
            Cancel
          </Button>
        </div>
      </div>
      <EditTag
        tag={data}
        onSuccess={() => {
          queryClient.invalidateQueries({ queryKey: ["tags"] });
          navigate(`/tags/${id}`);
        }}
      />
    </div>
  );
}
