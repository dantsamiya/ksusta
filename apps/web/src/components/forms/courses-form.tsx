import { orpc } from "@/utils/orpc";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import z from "zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { DialogContent, DialogTrigger } from "../ui/dialog";
import { Edit } from "lucide-react";
import { Dialog } from "../ui/dialog";
import { useState } from "react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export const CoursesForm = () => {
  const queryClient = useQueryClient();

  const addcourses = useMutation(
    orpc.courses.create.mutationOptions({
      onSuccess: () => {
        toast.success("Student created successfully");
        queryClient.invalidateQueries({ queryKey: orpc.courses.key() });
      },

      onError: (err) => toast.error(err.message),
    })
  );
  const form = useForm({
    defaultValues: {
      coursesName: "",
      coursesCode: "",
      coursesGrade: "",
      coursesTutor: "",
    },
    onSubmit: ({ value }) => {
      addcourses.mutate({ ...value });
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
        name="coursesName"
        validators={{
          onChange: z
            .string()
            .min(3, { message: "Must be atleast 3 characters" }),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="coursesName">Courses Name*</label>
            <Input onChange={(e) => field.handleChange(e.target.value)} />
            <span className="text-red-500 text-xs">
              {field.state.meta.errors.map((s) => s?.message)}
            </span>
          </div>
        )}
      </form.Field>

      <form.Field
        name="coursesCode"
        validators={{
          onChange: z.string(),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="coursesCode">Courses Code*</label>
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
        name="coursesGrade"
        validators={{
          onChange: z
            .string()
            .min(1, { message: "Must be atleast 1 characters" }),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="coursesGrade">Courses Grade*</label>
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
        name="coursesTutor"
        validators={{
          onChange: z
            .string()
            .min(3, { message: "Must be atleast 3 characters" }),
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="coursesTutor">Courses Tutor*</label>
            <Input onChange={(e) => field.handleChange(e.target.value)} />
            <span>
              <span className="text-red-500 text-xs">
                {field.state.meta.errors.map((s) => s?.message)}
              </span>
            </span>
          </div>
        )}
      </form.Field>

      <Button type="submit" disabled={form.state.isSubmitting}>
        Add Courses
      </Button>
    </form>
  );
};
type CoursesTypes = {
  id: number;
  coursesName?: string;
  coursesCode?: string;
  coursesGrade?: string;
  coursesTutor?: string;
};

export const UpdateCoursesForm = ({
  id,
  coursesName,
  coursesCode,
  coursesGrade,
  coursesTutor,
}: CoursesTypes) => {
  const [open, onOpenChange] = useState(false);

  const queryClient = useQueryClient();
  const updateCourses = useMutation(
    orpc.courses.update.mutationOptions({
      onSuccess: () => {
        toast.success("Student Updated");
        onOpenChange(false);
        queryClient.invalidateQueries({ queryKey: orpc.courses.key() });
      },

      onError: (err) => toast.error(err.message),
    })
  );
  const form = useForm({
    defaultValues: {
      coursesName: coursesName,
      coursesCode: coursesCode,
      coursesGrade: coursesGrade,
      coursesTutor: coursesTutor,
    },
    onSubmit: ({ value }) => {
      updateCourses.mutate({ ...value, id: id });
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
            name="coursesName"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="coursesName">Courses Name*</label>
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
            name="coursesCode"
            validators={{
              onChange: z.string(),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="coursesCode">Courses Code</label>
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
            name="coursesGrade"
            validators={{
              onChange: z.string(),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="coursesGrade">courses Grade*</label>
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
            name="coursesTutor"
            validators={{
              onChange: z
                .string()
                .min(3, { message: "Must be atleast 3 characters" }),
            }}
          >
            {(field) => (
              <div>
                <label htmlFor="coursesTutor">Courses Tutor*</label>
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

          <Button
            className="mt-4"
            type="submit"
            disabled={form.state.isSubmitting}
          >
            Update Courses
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
