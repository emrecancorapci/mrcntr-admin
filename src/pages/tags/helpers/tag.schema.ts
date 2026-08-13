import type { FormSchema } from "@/components/form/form";
import type { NewTag } from "@/types";

export const formSchema: FormSchema<NewTag> = [
  {
    name: "title",
    label: "Title",
    type: "text",
    placeholder: "Title",
    component: "input",
  },
  {
    name: "slug",
    label: "Slug",
    type: "text",
    placeholder: "slug",
    component: "input",
  },
  {
    name: "color",
    label: "Color",
    type: "text",
    placeholder: "#ffffff or text-indigo-500",
    component: "input",
  },
  {
    name: "icon",
    label: "Icon",
    type: "text",
    // TODO
    placeholder: "This is undocumented right now",
    component: "input",
  },
  {
    name: "proficiency",
    label: "Proficiency",
    type: "text",
    placeholder: "0..5",
    component: "input",
  },
  {
    name: "tag_type",
    label: "Type",
    type: "list",
    placeholder: "Select",
    component: "list",
    data: [
      { label: "Language", value: "Language" },
      { label: "Tech", value: "Tech" },
      { label: "Tool", value: "Tool" },
      { label: "Os", value: "Os" },
      { label: "Feature", value: "Feature" },
    ],
  },
];
