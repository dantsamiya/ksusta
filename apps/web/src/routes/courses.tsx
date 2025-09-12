import {
  CoursesForm,
  UpdateCoursesForm,
} from "@/components/forms/courses-form";
import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { authClient } from "@/lib/auth-client";
import { orpc } from "@/utils/orpc";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Trash } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/courses")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data, isPending } = useQuery(orpc.courses.getAll.queryOptions());
  const queryClient = useQueryClient();
  const deleteCourses = useMutation(
    orpc.courses.delete.mutationOptions({
      onSuccess: () => {
        toast.success("Courses deleted successfully");
        queryClient.invalidateQueries({ queryKey: orpc.courses.key() });
      },
      onError: (err) => {
        toast.error(err.message);
      },
    })
  );
  const navigate = useNavigate();
  const { data: authUser } = authClient.useSession();

  useEffect(() => {
    if (!authUser?.session.token) {
      navigate({ to: "/login" });
    }
  }, []);

  return isPending ? (
    <Loader />
  ) : (
    <div className="p-4">
      <Card className="mb-4">
        <CardContent>
          <Table>
            <TableCaption>A list of your Courses.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Courses Name</TableHead>
                <TableHead>Courses Code</TableHead>
                <TableHead>Courses Grade</TableHead>
                <TableHead>Courses Tutor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.map((courses) => (
                <TableRow key={courses.id}>
                  <TableCell className="font-medium">
                    {courses.coursesName}
                  </TableCell>
                  <TableCell className="font-medium">
                    {courses.coursesCode}
                  </TableCell>
                  <TableCell className="font-medium">
                    {courses.coursesGrade}
                  </TableCell>
                  <TableCell className="font-medium">
                    {courses.coursesTutor}
                  </TableCell>
                  <TableCell>
                    <UpdateCoursesForm
                      id={courses.id}
                      coursesName={courses.coursesName}
                      coursesCode={courses.coursesCode}
                      coursesGrade={courses.coursesGrade}
                      coursesTutor={courses.coursesTutor}
                    />
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger>
                        <Button size={"icon"} variant={"destructive"}>
                          <Trash />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogTitle>Delete Department</DialogTitle>
                        <div>Are You Sure You Want Delete this Department</div>
                        <DialogFooter>
                          <Button
                            onClick={() => {
                              deleteCourses.mutate({
                                id: courses.id as number,
                              });
                            }}
                            variant={"destructive"}
                          >
                            Delete
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card className="min-w-md m-auto">
        <CardContent>
          <CoursesForm />
        </CardContent>
      </Card>
    </div>
  );
}
