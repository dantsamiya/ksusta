import {
  CoursesForm,
  UpdateCoursesForm,
} from "@/components/forms/courses-form";
import Loader from "@/components/loader";
import { Card, CardContent } from "@/components/ui/card";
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
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/courses")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data, isPending } = useQuery(orpc.courses.getAll.queryOptions());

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
