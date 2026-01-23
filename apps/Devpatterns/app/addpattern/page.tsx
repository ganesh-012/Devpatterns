"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import * as z from "zod";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPattern } from "@/app/actions/create-pattern";
import { useRouter } from "next/navigation";


import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
  FieldContent,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
  InputGroupInput,
  InputGroupButton,
} from "@/components/ui/input-group";

const formSchema = z.object({
  title: z.string().min(1, "title is required."),
  problem: z.string().min(10, "solution must be at least 10 characters."),

  solution: z.string().min(10, "solution must be at least 10 characters."),
  code: z.string().min(1, "code is must be provided."),
  tags: z
    .array(
      z.object({
        name: z.string(),
      })
    )
    .min(1, "Add at least one tag.")
    .max(5, "You can add up to 5 tags."),
});

export default function AddpatternForm() {

  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      problem: "",
      solution: "",
      code: "",
      tags: [{ name: "" }, { name: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "tags",
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {

    console.log(data,'in form page')
    const pattern = await createPattern(data);

    if (pattern) {
      alert("Pattern successfully added");
      form.reset();
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen w-full  from-indigo-50 via-white to-orange-50">
      <div className="mx-auto flex max-w-3xl flex-col px-4 pt-10">
        {/* Heading */}
        <h1 className="text-6xl text-pink-500 font-extrabold tracking-tight">
          Create Post
        </h1>

        <p className="mt-3 text-lg text-gray-600 max-w-lg">
          Create and share amazing patterns with the world, and let your
          imagination run wild.
        </p>

        {/* Card */}
        <div className="mt-5 w-full">
          <Card className="w-full rounded-2xl shadow-md">
            <CardContent>
              <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup>
                  <Controller
                    name="title"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-rhf-demo-title"
                          className="text-lg font-bold"
                        >
                          Title
                        </FieldLabel>
                        <Input
                          {...field}
                          id="form-rhf-demo-title"
                          aria-invalid={fieldState.invalid}
                          placeholder="provide title for your pattern."
                          autoComplete="off"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name="problem"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-rhf-demo-description"
                          className="text-lg font-bold"
                        >
                          Problem statement
                        </FieldLabel>
                        <InputGroup>
                          <InputGroupTextarea
                            {...field}
                            id="form-rhf-demo-description"
                            placeholder="problem statement of your pattern."
                            rows={4}
                            className="min-h-24 resize-none"
                            aria-invalid={fieldState.invalid}
                          />
                        </InputGroup>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name="solution"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-rhf-demo-description"
                          className="text-lg font-bold"
                        >
                          Solution
                        </FieldLabel>
                        <InputGroup>
                          <InputGroupTextarea
                            {...field}
                            id="form-rhf-demo-description"
                            placeholder="describe your solution of your pattern."
                            rows={6}
                            className="min-h-24 resize-none"
                            aria-invalid={fieldState.invalid}
                          />
                        </InputGroup>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name="code"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-rhf-demo-description"
                          className="text-lg font-bold"
                        >
                          Code
                        </FieldLabel>
                        <InputGroup>
                          <InputGroupTextarea
                            {...field}
                            id="form-rhf-demo-description"
                            placeholder="write your pattern code."
                            rows={6}
                            className="min-h-24 resize-none"
                            aria-invalid={fieldState.invalid}
                          />
                        </InputGroup>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </form>
            </CardContent>
            <FieldSet className="p-7">
              <FieldLegend variant="label" className="text-lg font-bold">
                Tags
              </FieldLegend>
              <FieldDescription className="font-medium text-m">
                Add up to 5 tags.
              </FieldDescription>
              <FieldGroup className="gap-4">
                {fields.map((field, index) => (
                  <Controller
                    key={field.id}
                    name={`tags.${index}.name`}
                    control={form.control}
                    render={({ field: controllerField, fieldState }) => (
                      <Field
                        orientation="horizontal"
                        data-invalid={fieldState.invalid}
                      >
                        <FieldContent>
                          <InputGroup>
                            <InputGroupInput
                              {...controllerField}
                              id={`form-rhf-array-email-${index}`}
                              aria-invalid={fieldState.invalid}
                              placeholder="ex:express"
                              type="string"
                              autoComplete="string"
                            />
                            {fields.length > 1 && (
                              <InputGroupAddon align="inline-end">
                                <InputGroupButton
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => remove(index)}
                                  aria-label={`Remove email ${index + 1}`}
                                >
                                  <XIcon />
                                </InputGroupButton>
                              </InputGroupAddon>
                            )}
                          </InputGroup>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </FieldContent>
                      </Field>
                    )}
                  />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ name: "" })}
                  disabled={fields.length >= 5}
                >
                  Add Tags
                </Button>
              </FieldGroup>
              {form.formState.errors.tags?.root && (
                <FieldError errors={[form.formState.errors.tags.root]} />
              )}
            </FieldSet>
            <CardFooter>
              <Field orientation="horizontal">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                >
                  Reset
                </Button>
                <Button type="submit" form="form-rhf-demo">
                  Submit
                </Button>
              </Field>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
