import {
  StudentForm,
  UpdateStudentForm,
} from "@/components/forms/student-form";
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

export const Route = createFileRoute("/student")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data, isPending } = useQuery(orpc.student.getAll.queryOptions());
  const queryClient = useQueryClient();
  const deleteStudent = useMutation(
    orpc.student.delete.mutationOptions({
      onSuccess: () => {
        toast.success("Student deleted successfully");
        queryClient.invalidateQueries({ queryKey: orpc.student.key() });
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
      <div className="flex justify-end">
        <StudentForm />
      </div>

      <Card className="my-4">
        <CardContent>
          <Table>
            <TableCaption>A list of your students.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>First Name</TableHead>
                <TableHead>Second Name</TableHead>
                <TableHead>Last Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>ADM No.</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.map((students) => (
                <TableRow key={students.student?.id}>
                  <TableCell className="font-medium">
                    {students.student?.firstName}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.student?.secondName ?? "---"}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.student?.lastName}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.department?.nameofdepartment}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.student?.level}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.student?.admissionNumber}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.student?.updatedAt?.toDateString()}
                  </TableCell>
                  <TableCell>
                    <UpdateStudentForm
                      id={students.student?.id as number}
                      firstName={students.student?.firstName}
                      admissionNumber={students.student?.admissionNumber}
                      lastName={students.student?.lastName}
                      level={Number(students.student?.level)}
                      secondName={students.student?.secondName as string}
                      departmentId={Number(students.student?.departmentId)}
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
                        <DialogTitle>Delete Student</DialogTitle>
                        <div>Are you sure you want to delete this student</div>
                        <DialogFooter>
                          <Button
                            onClick={() => {
                              deleteStudent.mutate({
                                id: students.student?.id as number,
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
    </div>
  );
}
