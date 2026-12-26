import { Badge } from "@roop/ui";

const tags = ["React", "Accessibility", "Design systems"];

export default function BadgeLink() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {tags.map((tag) => (
        <Badge key={tag} variant="outline" render={<a href={`?tag=${encodeURIComponent(tag)}`} />}>
          {tag}
        </Badge>
      ))}
    </div>
  );
}
