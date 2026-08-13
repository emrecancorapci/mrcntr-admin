import type { NewTag, TagResponse, UpdateTag } from "@/types";

export function convertTagResponseToFormValues(
  tag: TagResponse,
): UpdateTagForm {
  return {
    slug: tag.slug,
    title: tag.title,
    color: tag.color,
    icon: tag.icon,
    parent_id: tag.parent_id,
    proficiency: String(tag.proficiency),
    tag_type: tag.tag_type,
  };
}

export function mapTagFormValuesToUpdateRequestBody(
  tag: UpdateTagForm,
): UpdateTag {
  return {
    ...tag,
    proficiency:
      tag.proficiency && tag.proficiency !== ""
        ? Number(tag.proficiency)
        : undefined,
  };
}

export function mapTagFormValuesToNewRequestBody(tag: NewTagForm): NewTag {
  return {
    ...tag,
    ...(tag.proficiency !== ""
      ? { proficiency: Number(tag.proficiency) }
      : { proficiency: undefined }),
  };
}

export type NewTagForm = Omit<NewTag, "proficiency"> & {
  proficiency: string;
};

export type UpdateTagForm = Omit<UpdateTag, "proficiency"> & {
  proficiency: string;
};
