"use client";

import {
  createMenuController,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@roop/ui";
import { EllipsisIcon } from "lucide-react";

type Member = { name: string; email: string; role: string };

const members: Member[] = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
];

// One menu for the whole table. Each row's trigger opens it with that row's member.
const actions = createMenuController<Member>();

export default function TableActions() {
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.email}>
              <TableCell>{member.name}</TableCell>
              <TableCell>{member.email}</TableCell>
              <TableCell>{member.role}</TableCell>
              <TableCell className="w-px">
                <MenuTrigger
                  controller={actions}
                  payload={member}
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Actions for ${member.name}`}
                >
                  <EllipsisIcon />
                </MenuTrigger>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Menu controller={actions}>
        <MenuContent<Member> align="end">
          {(state) => (
            <>
              <MenuItem value="edit">Edit {state.payload?.name}</MenuItem>
              <MenuItem
                value="copy"
                onSelect={() => navigator.clipboard.writeText(state.payload?.email ?? "")}
              >
                Copy email
              </MenuItem>
              <MenuSeparator />
              <MenuItem value="remove" destructive>
                Remove
              </MenuItem>
            </>
          )}
        </MenuContent>
      </Menu>
    </>
  );
}
