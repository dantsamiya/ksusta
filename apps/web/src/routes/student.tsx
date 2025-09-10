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
import { orpc } from "@/utils/orpc";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Trash } from "lucide-react";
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

  return isPending ? (
    <Loader />
  ) : (
    <div className="p-4">
      <Card className="mb-4">
        <CardContent>
          <Table>
            <TableCaption>A list of your students.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>First Name</TableHead>
                <TableHead>Second Name</TableHead>
                <TableHead>Last Name</TableHead>
                <TableHead>ADM No.</TableHead>
                <TableHead>Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.map((students) => (
                <TableRow key={students.id}>
                  <TableCell className="font-medium">
                    {students.firstName}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.secondName ?? "---"}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.lastName}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.admissionNumber}
                  </TableCell>
                  <TableCell className="font-medium">
                    {students.level}
                  </TableCell>
                  <TableCell>
                    <UpdateStudentForm
                      id={students.id}
                      firstName={students.firstName}
                      admissionNumber={students.admissionNumber}
                      lastName={students.lastName}
                      level={Number(students.level)}
                      secondName={students.secondName as string}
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
                              deleteStudent.mutate({ id: students.id });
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
          <StudentForm />
        </CardContent>
      </Card>
    </div>
  );
}
