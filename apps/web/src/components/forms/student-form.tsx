import { orpc } from "@/utils/orpc";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import z from "zod";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export const StudentForm = () => {
  const queryClient = useQueryClient();

  const { data: departments, isPending } = useQuery(
    orpc.department.getAll.queryOptions()
  );
  const addstudent = useMutation(
    orpc.student.create.mutationOptions({
      onSuccess: () => {
        toast.success("Student created successfully");
        queryClient.invalidateQueries({ queryKey: orpc.student.key() });
      },

      onError: (err) => toast.error(err.message),
    })
  );
  const form = useForm({
    defaultValues: {
      firstName: "",
      secondName: "",
      lastName: "",
      admissionNumber: "",
      level: 100,
      departmentId: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    onSubmit: ({ value }) => {
      addstudent.mutate({ ...value, level: Number(value.level) });
    },
  });

  return (
    <Dialog>
      <DialogTrigger>
        <Button>New Student</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogDescription>
          Fill the form corrected to add new student
        </DialogDescription>

        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.Field
            name="firstName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="firstName">First Name*</label>
                <Input onChange={(e) => field.handleChange(e.target.value)} />
                <span className="text-red-500 text-xs">
                  {field.state.meta.errors.map((s) => s?.message)}
                </span>
              </div>
            )}
          </form.Field>

          <form.Field
            name="secondName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="secondName">Second Name</label>
                <Input onChange={(e) => field.handleChange(e.target.value)} />

                <span>
                  {" "}
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>
          <form.Field
            name="lastName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="lastName">Last Name*</label>
                <Input onChange={(e) => field.handleChange(e.target.value)} />
                <span>
                  {" "}
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>
          <form.Field name="departmentId">
            {(field) => (
              <div>
                <Label className="mb-1">Department</Label>
                <Select
                  disabled={isPending}
                  onValueChange={(e) => field.handleChange(Number(e))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select department..." />
                  </SelectTrigger>

                  <SelectContent>
                    {departments?.map((d) => (
                      <SelectItem key={d.id} value={`${d.id}`}>
                        {d.nameofdepartment}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </form.Field>
          <form.Field
            name="admissionNumber"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="admissionNumber">Matrix Number*</label>
                <Input onChange={(e) => field.handleChange(e.target.value)} />
                <span>
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>
          <form.Field
            name="level"
            validators={{
              onChange: z
                .int()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="level">Level</label>
                <Input
                  type="number"
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                />
                <span>
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>

          <div>
            <Button type="submit" disabled={form.state.isSubmitting}>
              Add Student
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
type StudentTypes = {
  id: number;
  firstName?: string;
  secondName?: string;
  lastName?: string;
  admissionNumber?: string;
  level?: number;
  departmentId?: number;
};

export const UpdateStudentForm = ({
  id,
  firstName,
  secondName,
  lastName,
  admissionNumber,
  level,
  departmentId,
}: StudentTypes) => {
  const [open, onOpenChange] = useState(false);
  const { data: departments, isPending } = useQuery(
    orpc.department.getAll.queryOptions()
  );
  const queryClient = useQueryClient();
  const updateStudent = useMutation(
    orpc.student.update.mutationOptions({
      onSuccess: () => {
        toast.success("Student Updated");
        onOpenChange(false);
        queryClient.invalidateQueries({ queryKey: orpc.student.key() });
      },

      onError: (err) => toast.error(err.message),
    })
  );
  const form = useForm({
    defaultValues: {
      firstName: firstName,
      secondName: secondName,
      lastName: lastName,
      admissionNumber: admissionNumber,
      level: level,
      departmentId: departmentId,
      updatedAt: new Date(),
    },
    onSubmit: ({ value }) => {
      updateStudent.mutate({ ...value, id: Number(id) });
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
            name="firstName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="firstName">First Name*</label>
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
            name="secondName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="secondName">Second Name</label>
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
          <form.Field
            name="lastName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="lastName">Last Name*</label>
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
          <form.Field name="departmentId">
            {(field) => (
              <div>
                <Label className="mb-1">Department</Label>
                <Select
                  disabled={isPending}
                  onValueChange={(e) => field.handleChange(Number(e))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select department..." />
                  </SelectTrigger>

                  <SelectContent>
                    {departments?.map((d) => (
                      <SelectItem key={d.id} value={`${d.id}`}>
                        {d.nameofdepartment}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </form.Field>

          <form.Field
            name="admissionNumber"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="admissionNumber">Matrix Number*</label>
                <Input
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <span>
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>
          <form.Field
            name="level"
            validators={{ onChange: z.int().optional() }}
          >
            {(field) => (
              <div>
                <label htmlFor="level">Level</label>
                <Input
                  value={field.state.value}
                  type="number"
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                />
                <span>
                  <span className="text-red-500 text-xs">
                    {field.state.meta.errors.map((s) => s?.message)}
                  </span>
                </span>
              </div>
            )}
          </form.Field>

          <Button
            className="mt-4"
            type="submit"
            disabled={form.state.isSubmitting}
          >
            Update Student
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
