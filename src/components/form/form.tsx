/* eslint-disable @typescript-eslint/no-misused-promises */

import { Controller, type Path, type useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function BareForm<T extends Record<string, unknown>>({
  children,
  className = "p-0 m-0",
  form,
  onSubmit,
}: {
  children: React.ReactNode;
  className?: string;
  form: ReturnType<typeof useForm<T>>;
  onSubmit: (data: T) => void;
}) {
  return (
    <form className={className} onSubmit={form.handleSubmit(onSubmit)}>
      {children}
    </form>
  );
}

export function FormContent<T extends Record<string, unknown>>({
  form,
  formSchema,
  oneLineFields,
  overflow,
  twoColumns,
}: {
  form: ReturnType<typeof useForm<T>>;
  formSchema: FormSchema<T>;
  overflow?: boolean;
  oneLineFields?: boolean;
  twoColumns?: boolean;
}) {
  return (
    <CardContent>
      <div
        className={`px-4 pb-4 ${overflow ? "max-h-120 overflow-y-auto" : ""}`}
      >
        <FieldGroup
          className={`grid ${oneLineFields ? "gap-3" : "gap-4"} ${twoColumns ? "md:grid-cols-1 lg:grid-cols-2" : ""}`}
        >
          {formSchema.map(
            ({ name, label, type, component, description, ...rest }) => (
              <Controller
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <Field
                    className={`grid ${oneLineFields ? "grid-cols-4" : "grid-cols-1"}`}
                  >
                    <FieldLabel className="col-span-1">{label}</FieldLabel>
                    {(() => {
                      switch (component) {
                        case "input":
                          return (
                            <Input
                              {...field}
                              className={oneLineFields ? "col-span-3": "col-span-1"}
                              type={type}
                              value={field.value as string | number}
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
                              {...field}
                              className={oneLineFields ? "col-span-3": "col-span-1"}
                              value={(field.value as string | undefined) ?? ""}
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
                              className={oneLineFields ? "col-span-3": "col-span-1"}
                              checked={Boolean(field.value)}
                              onCheckedChange={field.onChange}
                            />
                          );

                        case "list":
                          if ("data" in rest)
                            return (
                              <Select
                                value={
                                  typeof field.value === "string"
                                    ? field.value
                                    : undefined
                                }
                                onValueChange={field.onChange}
                              >
                                <SelectTrigger className={oneLineFields ? "col-span-3": "col-span-1"}>
                                  <SelectValue placeholder={rest.placeholder} />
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
                          return null;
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
  );
}

export function FormHeader({ children }: { children: React.ReactNode }) {
  return <CardHeader>{children}</CardHeader>;
}

export function FormTitle({ children }: { children: React.ReactNode }) {
  return <CardTitle>{children}</CardTitle>;
}
export function FormDescription({ children }: { children: React.ReactNode }) {
  return <CardDescription>{children}</CardDescription>;
}

export function FormFooter({
  children,
  className = "justify-end",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <CardFooter className={className}>{children}</CardFooter>;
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
