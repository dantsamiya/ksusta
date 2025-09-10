import { useForm } from "@tanstack/react-form";
import { Input } from "../ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { orpc } from "@/utils/orpc";
import { toast } from "sonner";
import { Button } from "../ui/button";
import z from "zod";
import { DialogContent, DialogTrigger } from "../ui/dialog";
import { Edit } from "lucide-react";
import { useState } from "react";
import { Dialog } from "../ui/dialog";

export const DepartmentForm = () => {
  const queryClient = useQueryClient();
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
};

export const UpdateDepartmentForm = ({
  id,
  nameofdepartment,
  nameofHOD,
}: DepartmentTypes) => {
  const [open, onOpenChange] = useState(false);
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
