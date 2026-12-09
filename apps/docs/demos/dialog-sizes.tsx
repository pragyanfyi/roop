import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@roop/ui";

const sizes = ["sm", "md", "lg", "xl", "full"] as const;

export default function DialogSizes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sizes.map((size) => (
        <Dialog key={size}>
          <DialogTrigger>{size}</DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Size {size}</DialogTitle>
              <DialogDescription>
                {size === "full" ? "Fills the screen, but for a gutter." : "The width steps up."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-auto">
              <DialogClose variant="default">Done</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
