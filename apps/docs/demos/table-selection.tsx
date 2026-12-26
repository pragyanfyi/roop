"use client";

import { Checkbox, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@roop/ui";
import { useState } from "react";

const members = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
  { name: "Katherine Johnson", email: "katherine@example.com", role: "Editor" },
];

export default function TableSelection() {
  const [selected, setSelected] = useState(["grace@example.com"]);
  const all = selected.length === members.length;
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Select all"
              checked={all ? true : selected.length > 0 ? "indeterminate" : false}
              onCheckedChange={() => setSelected(all ? [] : members.map((member) => member.email))}
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => {
          const checked = selected.includes(member.email);
          return (
            <TableRow key={member.email} data-selected={checked || undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${member.name}`}
                  checked={checked}
                  onCheckedChange={(next) =>
                    setSelected((emails) =>
                      next === true
                        ? [...emails, member.email]
                        : emails.filter((email) => email !== member.email),
                    )
                  }
                />
              </TableCell>
              <TableCell>{member.name}</TableCell>
              <TableCell>{member.email}</TableCell>
              <TableCell>{member.role}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
