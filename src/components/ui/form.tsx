/* eslint-disable @typescript-eslint/no-misused-promises */

import { Controller, type Path, type useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "./field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

export default function BasicForm<T extends Record<string, unknown>>({
  className,
  title,
  description,
  form,
  formSchema,
  submitText = "Submit",
  onSubmit,
  overflow = false,
  twoColumns = false,
}: {
  className?: string;
  title?: string;
  description?: string;
  form: ReturnType<typeof useForm<T>>;
  formSchema: FormSchema<T>;
  submitText?: string;
  onSubmit: (data: T) => void;
  overflow?: boolean;
  twoColumns?: boolean;
}) {
  return (
    <Card className={className}>
      <form className="p-0 m-0" onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`space-y-6 p-6 ${overflow ? "max-h-120 overflow-y-auto" : ""}`}
          >
            <FieldGroup
              className={`grid gap-6 ${twoColumns ? "md:grid-cols-1 lg:grid-cols-2" : ""}`}
            >
              {formSchema.map(
                ({ name, label, type, component, description, ...rest }) => (
                  <Controller
                    key={name}
                    control={form.control}
                    name={name}
                    render={({ field }) => (
                      <Field>
                        <FieldLabel>{label}</FieldLabel>
                        {(() => {
                          const base = {
                            ...field,
                            value:
                              typeof field.value === "string" ||
                              typeof field.value === "number"
                                ? field.value
                                : "",
                            type,
                          };
                          switch (component) {
                            case "input":
                              return (
                                <Input
                                  {...base}
                                  placeholder={
                                    "placeholder" in rest
                                      ? rest.placeholder
                                      : undefined
                                  }
                                />
                              );
                            case "textarea":
                              return (
                                <Textarea
                                  {...base}
                                  placeholder={
                                    "placeholder" in rest
                                      ? rest.placeholder
                                      : undefined
                                  }
                                />
                              );
                            case "switch":
                              return (
                                <Switch
                                  {...field}
                                  value={
                                    typeof field.value === "string" ||
                                    typeof field.value === "number"
                                      ? String(field.value)
                                      : undefined
                                  }
                                />
                              );
                            case "list":
                              if ("data" in rest)
                                return (
                                  // @ts-expect-error shows type error but works fine
                                  <Select {...field} items={rest.data}>
                                    <SelectTrigger className="w-[180px]">
                                      <SelectValue
                                        placeholder={rest.placeholder}
                                      />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectGroup>
                                        {rest.data.map((item) => (
                                          <SelectItem
                                            key={item.value}
                                            value={item.value}
                                          >
                                            {item.label}
                                          </SelectItem>
                                        ))}
                                      </SelectGroup>
                                    </SelectContent>
                                  </Select>
                                );
                          }
                        })()}
                        {description && (
                          <FieldDescription>{description}</FieldDescription>
                        )}
                      </Field>
                    )}
                  />
                ),
              )}
            </FieldGroup>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button className="px-12" type="submit">
            {submitText}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export type FormSchema<T extends Record<string, unknown>> =
  BasicFormObject<T>[];

export type BasicFormObject<T extends Record<string, unknown>> =
  | BasicStringObject<T>
  | TextareaObject<T>
  | BasicSwitchObject<T>
  | BasicListObject<T>;

type BasicFormBaseObject<T extends Record<string, unknown>> = {
  name: Path<T>;
  label: string;
  description?: string;
};

type BasicStringObject<T extends Record<string, unknown>> =
  BasicFormBaseObject<T> & {
    type: "text" | "password";
    placeholder?: string;
    component: "input";
  };

type TextareaObject<T extends Record<string, unknown>> =
  BasicFormBaseObject<T> & {
    type: "text" | "password";
    placeholder?: string;
    component: "textarea";
  };

type BasicSwitchObject<T extends Record<string, unknown>> =
  BasicFormBaseObject<T> & {
    type: "switch";
    component: "switch";
  };

type BasicListObject<T extends Record<string, unknown>> =
  BasicFormBaseObject<T> & {
    type: "list";
    component: "list";
    placeholder?: string;
    data: ListData[];
  };

type ListData = { label: number | string; value: string };
