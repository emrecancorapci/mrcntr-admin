import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TagResponse } from "@/types";

export default function TagDetails({ tag }: { tag: TagResponse }) {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>{tag.title}</CardTitle>
        <CardDescription>#{String(tag.id)}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Detail label="Slug" value={tag.slug} />
        <Detail label="Type" value={tag.tag_type ?? undefined} />
        <Detail
          label="Color"
          value={tag.color ?? undefined}
          swatch={tag.color ?? undefined}
        />
        <Detail label="Icon" value={tag.icon ?? undefined} />
        <Detail
          label="Proficiency"
          value={
            tag.proficiency !== null && tag.proficiency !== undefined
              ? String(tag.proficiency)
              : undefined
          }
        />
        <Detail
          label="Parent ID"
          value={
            tag.parent_id !== null && tag.parent_id !== undefined
              ? String(tag.parent_id)
              : undefined
          }
        />
        <Detail label="Created At" value={formatDate(tag.created_at)} />
        <Detail label="Updated At" value={formatDate(tag.updated_at)} />
      </CardContent>
    </Card>
  );
}

function Detail({
  label,
  value,
  swatch,
}: {
  label: string;
  value: string | undefined;
  swatch?: string;
}) {
  return (
    <div className="grid grid-cols-3 items-center gap-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="col-span-2 flex items-center gap-2 font-medium">
        {swatch && (
          <span
            className="size-4 shrink-0 rounded-full border border-foreground/10"
            style={{ backgroundColor: swatch }}
            aria-hidden="true"
          />
        )}
        {value ?? "—"}
      </span>
    </div>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleString();
}
