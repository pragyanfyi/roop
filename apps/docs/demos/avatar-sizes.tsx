import { Avatar, AvatarFallback, AvatarImage } from "@roop/ui";

const sizes = ["sm", "md", "lg"] as const;

export default function AvatarSizes() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        {sizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarImage src="/images/avatar-2.svg" alt="Sam Okafor" />
            <AvatarFallback>SO</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <div className="flex items-center gap-3">
        {sizes.map((size) => (
          <Avatar key={size} size={size} shape="square">
            <AvatarFallback>AC</AvatarFallback>
          </Avatar>
        ))}
      </div>
    </div>
  );
}
