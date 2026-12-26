"use client";

import {
  createPopoverController,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@roop/ui";

type Member = { name: string; role: string; joined: string };

const members: Member[] = [
  { name: "Ada Lovelace", role: "Owner", joined: "January" },
  { name: "Grace Hopper", role: "Editor", joined: "March" },
  { name: "Alan Turing", role: "Viewer", joined: "June" },
];

const details = createPopoverController<Member>();

export default function PopoverController() {
  return (
    <>
      <ul className="flex w-full max-w-sm flex-col divide-y rounded-lg border">
        {members.map((member) => (
          <li key={member.name} className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
            <span className="text-sm">{member.name}</span>
            <PopoverTrigger
              controller={details}
              payload={member}
              variant="ghost"
              size="sm"
              aria-label={`Details for ${member.name}`}
            >
              Details
            </PopoverTrigger>
          </li>
        ))}
      </ul>
      <Popover controller={details}>
        <PopoverContent<Member> side="right" align="start" className="w-56">
          {({ payload }) => (
            <PopoverHeader>
              <PopoverTitle>{payload?.role}</PopoverTitle>
              <PopoverDescription>
                {payload?.name} joined in {payload?.joined}.
              </PopoverDescription>
            </PopoverHeader>
          )}
        </PopoverContent>
      </Popover>
    </>
  );
}
