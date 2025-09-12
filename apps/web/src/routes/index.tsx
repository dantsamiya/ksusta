import { Card, CardContent } from "@/components/ui/card";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-2">
      <Card>
        <CardContent>
          <img src="img1.jpg" alt="my-image" />
        </CardContent>
      </Card>
    </div>
  );
}
