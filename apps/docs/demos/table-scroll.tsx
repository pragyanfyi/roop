import { Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@roop/ui";

const releases = [
  {
    version: "0.4.0",
    date: "2026-12-01",
    author: "Ada Lovelace",
    commits: 128,
    files: 342,
    additions: 12480,
    deletions: 3214,
  },
  {
    version: "0.3.2",
    date: "2026-11-14",
    author: "Grace Hopper",
    commits: 12,
    files: 18,
    additions: 240,
    deletions: 96,
  },
  {
    version: "0.3.1",
    date: "2026-11-02",
    author: "Alan Turing",
    commits: 7,
    files: 9,
    additions: 88,
    deletions: 41,
  },
];

const count = new Intl.NumberFormat("en-US");

export default function TableScroll() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Version</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Author</TableHead>
            <TableHead numeric>Commits</TableHead>
            <TableHead numeric>Files</TableHead>
            <TableHead numeric>Additions</TableHead>
            <TableHead numeric>Deletions</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {releases.map((release) => (
            <TableRow key={release.version}>
              <TableCell>{release.version}</TableCell>
              <TableCell>{release.date}</TableCell>
              <TableCell>{release.author}</TableCell>
              <TableCell numeric>{count.format(release.commits)}</TableCell>
              <TableCell numeric>{count.format(release.files)}</TableCell>
              <TableCell numeric>+{count.format(release.additions)}</TableCell>
              <TableCell numeric>−{count.format(release.deletions)}</TableCell>
              <TableCell>
                <Button variant="outline" size="sm">
                  Notes
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
