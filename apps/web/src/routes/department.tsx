import {
  DepartmentForm,
  UpdateDepartmentForm,
} from "@/components/forms/department-form";
import Loader from "@/components/loader";
import { Card, CardContent } from "@/components/ui/card";
import { orpc } from "@/utils/orpc";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useEffect } from "react";

export const Route = createFileRoute("/department")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data, isPending } = useQuery(orpc.department.getAll.queryOptions());
  const queryClient = useQueryClient();
  const deleteDepartment = useMutation(
    orpc.department.delete.mutationOptions({
      onSuccess: () => {
        toast.success("department deleted successfully");
        queryClient.invalidateQueries({ queryKey: orpc.department.key() });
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
            <TableCaption>A list of your department info.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name of department</TableHead>
                <TableHead>name of HOD</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.map((department) => (
                <TableRow key={department.id}>
                  <TableCell className="font-medium">
                    {department.nameofdepartment}
                  </TableCell>
                  <TableCell className="font-medium">
                    {department.nameofHOD}
                  </TableCell>
                  <TableCell>
                    <UpdateDepartmentForm
                      id={department.id}
                      nameofdepartment={department.nameofdepartment}
                      nameofHOD={department.nameofHOD}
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
                              deleteDepartment.mutate({ id: department.id });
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
          <DepartmentForm />
        </CardContent>
      </Card>
    </div>
  );
}
