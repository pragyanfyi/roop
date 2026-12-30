# Data

## Every state, not just the full one

```tsx
// ✗ Demo data only: blank while loading, blank when empty, silent when it fails
{data?.map((member) => <MemberRow key={member.id} member={member} />)}

// ✓
if (error)
  return (
    <Alert variant="destructive">
      <AlertTitle>Couldn't load members</AlertTitle>
      <AlertDescription>Check your connection, then try again.</AlertDescription>
      <AlertAction><Button size="sm" variant="outline" onClick={() => refetch()}>Try again</Button></AlertAction>
    </Alert>
  );
if (!data)
  return (
    <div aria-busy="true" className="flex flex-col gap-3">
      {[0, 1, 2].map((row) => (
        <div key={row} aria-hidden className="flex items-center gap-3">
          <Skeleton shape="circle" className="size-8" />
          <Skeleton className="h-4 w-40" />
        </div>
      ))}
    </div>
  );
if (data.length === 0)
  return (
    <Empty bordered>
      <EmptyHeader>
        <EmptyMedia variant="icon"><UsersIcon aria-hidden /></EmptyMedia>
        <EmptyTitle>No members yet</EmptyTitle>
        <EmptyDescription>Invite someone to share this workspace.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button onClick={invite}>Invite people</Button></EmptyContent>
    </Empty>
  );
return <MemberList members={data} />;
```

The skeleton has the content's shape, so nothing jumps. No matches for a search is its own empty state: offer to clear the search.

## Text of any length

```tsx
// ✗ A long name pushes the button out, "1 members", and a dash for a missing title
<div className="flex justify-between">
  <div>{team.name}<p>{team.title ?? "—"} · {team.count} members</p></div>
  <Button>Open</Button>
</div>

// ✓ min-w-0 lets the text shrink. Secondary text truncates; amounts and dates never do.
<div className="flex items-center gap-3">
  <Avatar className="shrink-0">
    <AvatarImage src={team.logo} alt="" />
    <AvatarFallback>{team.initials}</AvatarFallback>
  </Avatar>
  <div className="min-w-0 flex-1">
    <p className="font-medium wrap-anywhere">{team.name}</p>
    {team.title && <p className="truncate text-sm text-muted-foreground" title={team.title}>{team.title}</p>}
    <p className="text-sm text-muted-foreground tabular-nums">
      {team.count} {team.count === 1 ? "member" : "members"}
    </p>
  </div>
  <Button variant="outline" size="sm">Open</Button>
</div>
```

## Tables

```tsx
// ✗ Alignment by hand, a scroll wrapper Table already has, and headers over nothing when empty
<div className="overflow-x-auto">
  <Table>
    <TableHead className="text-right">Amount</TableHead>
    <TableCell className="text-right">{invoice.amount}</TableCell>

// ✓ numeric on the head and its cells
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Customer</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {invoices.map((invoice) => (
      <TableRow key={invoice.id}>
        <TableCell>{invoice.customer}</TableCell>
        <TableCell numeric>{money.format(invoice.amount)}</TableCell>
      </TableRow>
    ))}
    {invoices.length === 0 && (
      <TableRow>
        <TableCell colSpan={2}>
          <Empty><EmptyHeader><EmptyTitle>No invoices yet</EmptyTitle></EmptyHeader></Empty>
        </TableCell>
      </TableRow>
    )}
  </TableBody>
</Table>
```

To sort, filter, select or page through rows, use TanStack Table for the logic and roop for what shows. Check its installed version first: its API changes between majors.

```tsx
// ✗ Sorting and selection by hand, or a grid library with its own look

// ✓ Rows and cells from TanStack, parts from roop
<TableHead aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"}>
  <Button variant="ghost" size="sm" onClick={column.getToggleSortingHandler()}>
    Name <ArrowUpDownIcon aria-hidden />
  </Button>
</TableHead>

<TableRow data-selected={row.getIsSelected() || undefined}>
  <TableCell>
    <Checkbox
      aria-label={`Select ${row.original.name}`}
      checked={row.getIsSelected()}
      onCheckedChange={(checked) => row.toggleSelected(checked === true)}
    />
  </TableCell>
</TableRow>

<Pagination aria-label="Invoices" total={total} pageSize={20} page={page} onPageChange={setPage} />
```

Past a few hundred rows, page through them, or build a virtual list on ui-sdk's `createVirtualizer` ([custom.md](custom.md)).

## Charts

`chart` wraps Recharts, so write the chart with the installed version's own parts. For live streaming data, use Liveline.

```tsx
// ✗ A fixed color, no axes, and a tooltip that calls the series "revenue" in Recharts' own look
<ResponsiveContainer height={300}>
  <LineChart data={data}><Line dataKey="revenue" stroke="#3b82f6" /><Tooltip /></LineChart>
</ResponsiveContainer>

// ✓ config names and colors each series, and the title names the chart for screen readers
const config = { revenue: { label: "Revenue", color: "var(--chart-2)" } } satisfies ChartConfig;

<ChartContainer config={config} className="h-64">
  <LineChart data={data} title="Revenue by month">
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <YAxis width="auto" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent valueFormatter={(value) => money.format(Number(value))} />} />
    <Line dataKey="revenue" stroke="var(--color-revenue)" dot={false} />
  </LineChart>
</ChartContainer>
```

One series takes `--chart-2`. Two or three take `--chart-1`, `--chart-3` and `--chart-5`, with a `<ChartLegend />`. With four or more, group the small ones into "Other" or split the chart. Never use two y-axes. A single number is text, not a chart.

## Copying

```tsx
// ✗ Always says it worked
onClick={() => { navigator.clipboard.writeText(url); setCopied(true); }}

// ✓ copied turns itself off. CodeBlock has a CodeBlockCopyButton of its own.
const { copied, copy } = useCopyToClipboard();

<Button variant="outline" onClick={() => copy(url)}>
  {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />} Copy link
</Button>
```
