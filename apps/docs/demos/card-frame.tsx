import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardFrame,
  CardHeader,
  CardTitle,
} from "@roop/ui";

const usage = [
  { label: "Requests", value: "1.2M of 2M" },
  { label: "Bandwidth", value: "84 GB of 100 GB" },
  { label: "Build minutes", value: "310 of 6,000" },
];

export default function CardFrameDemo() {
  return (
    <CardFrame className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Usage</CardTitle>
        <CardDescription>This billing period.</CardDescription>
      </CardHeader>
      <Card>
        <CardContent>
          <dl className="flex flex-col gap-3 text-sm">
            {usage.map((item) => (
              <div key={item.label} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{item.label}</dt>
                <dd className="font-medium tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
      <CardFooter>
        <p className="text-sm text-muted-foreground">Resets on January 1.</p>
      </CardFooter>
    </CardFrame>
  );
}
