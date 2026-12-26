import { Badge, Button } from "@roop/ui";

export default function BadgeCount() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <span className="flex items-center gap-2 text-sm">
        Inbox
        <Badge>
          8<span className="sr-only"> unread</span>
        </Badge>
      </span>
      <span className="flex items-center gap-2 text-sm">
        Failed
        <Badge variant="destructive">
          99+<span className="sr-only"> jobs</span>
        </Badge>
      </span>
      <Button variant="outline">
        Notifications
        <Badge variant="secondary">
          3<span className="sr-only"> new</span>
        </Badge>
      </Button>
    </div>
  );
}
