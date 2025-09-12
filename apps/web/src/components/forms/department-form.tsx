import { orpc } from "@/utils/orpc";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import z from "zod";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export const DepartmentForm = () => {
  const queryClient = useQueryClient();
  const { data: courses, isPending } = useQuery(
    orpc.courses.getAll.queryOptions()
  );

  const adddepartment = useMutation(
    orpc.department.create.mutationOptions({
      onSuccess: () => {
        toast.success("Department summit successfully");
        queryClient.invalidateQueries({ queryKey: orpc.department.key() });
      },
      onError: (err) => toast.error((err.message = "fail to summit")),
    })
  );

  const form = useForm({
    defaultValues: {
      nameofdepartment: "",
      nameofHOD: "",
      coursesId: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    onSubmit: ({ value }) => {
      adddepartment.mutate(value);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="coursesId">
        {(field) => (
          <div>
            <Label className="mb-1">Courses</Label>
            <Select
              disabled={isPending}
              onValueChange={(e) => field.handleChange(Number(e))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select courses..." />
              </SelectTrigger>

              <SelectContent>
                {courses?.map((d) => (
                  <SelectItem key={d.id} value={`${d.id}`}>
                    {d.coursesName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </form.Field>
      <form.Field
        name="nameofdepartment"
        validators={{
          onChange: z
            .string()
            .min(3, { message: "Must be atleast 3 characters" }),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="nameofdepartment">Name Of Department*</label>
            <Input onChange={(e) => field.handleChange(e.target.value)} />
            <span className="text-red-500 text-xs">
              {field.state.meta.errors.map((s) => s?.message)}
            </span>
          </div>
        )}
      </form.Field>

      <form.Field
        name="nameofHOD"
        validators={{
          onChange: z
            .string()
            .min(3, { message: "Must be atleast 3 characters" }),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="nameofHOD">Name Of HOD</label>
            <Input onChange={(e) => field.handleChange(e.target.value)} />
            <span className="text-red-500 text-xs">
              {field.state.meta.errors.map((s) => s?.message)}
            </span>
          </div>
        )}
      </form.Field>

      <Button type="submit" disabled={form.state.isSubmitting}>
        Add Department
      </Button>
    </form>
  );
};
type DepartmentTypes = {
  id: number;
  nameofdepartment?: string;
  nameofHOD?: string;
  coursesId?: number;
  updatedAt?: number;
};

export const UpdateDepartmentForm = ({
  id,
  nameofdepartment,
  nameofHOD,
  coursesId,
}: DepartmentTypes) => {
  const [open, onOpenChange] = useState(false);

  const { data: courses } = useQuery(orpc.courses.getAll.queryOptions());
  const queryClient = useQueryClient();
  const updateDepartment = useMutation(
    orpc.department.update.mutationOptions({
      onSuccess: () => {
        toast.success("Department Updated");
        onOpenChange(false);
        queryClient.invalidateQueries({ queryKey: orpc.department.key() });
      },

      onError: (err) => toast.error(err.message),
    })
  );
  const form = useForm({
    defaultValues: {
      nameofdepartment: nameofdepartment,
      nameofHOD: nameofHOD,
      coursesId: coursesId,
    },
    onSubmit: ({ value }) => {
      updateDepartment.mutate({
        nameofdepartment: value.nameofdepartment as string,
        nameofHOD: value.nameofHOD as string,
        id: id,
      });
    },
  });

  return (
    <Dialog open={open} onOpenChange={() => onOpenChange(!open)}>
      <DialogTrigger>
        <Button>
          <Edit />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.Field name="coursesId">
            {(field) => (
              <div>
                <Label className="mb-1">Courses</Label>
                <Select onValueChange={(e) => field.handleChange(Number(e))}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select courses..." />
                  </SelectTrigger>

                  <SelectContent>
                    {courses?.map((d) => (
                      <SelectItem key={d.id} value={`${d.id}`}>
                        {d.coursesName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </form.Field>

          <form.Field
            name="nameofdepartment"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="nameofdepartment">Name Of Department*</label>
                <Input
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <span className="text-red-500 text-xs">
                  {field.state.meta.errors.map((s) => s?.message)}
                </span>
              </div>
            )}
          </form.Field>

          <form.Field
            name="nameofHOD"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="nameofHOD">Name Of HOD</label>
                <Input
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />

                <span>
                  {" "}
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>

          <Button type="submit" disabled={form.state.isSubmitting}>
            Update Department
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
