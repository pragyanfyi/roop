# Make it feel right

Follow the user's own design direction first. These are the defaults.

## Layout

- One `default` button per view, for the main action. The rest are `outline`, `secondary` or `ghost`. Red is only for destructive actions.
- Use the whole `Card`: title, description, content, footer. Don't put cards inside cards.
- Cap long text at about 65 characters (`max-w-prose`).
- Put `tabular-nums` on numbers that change or line up. In a table, use `numeric` on the head and cells.
- Say what a button does ("Delete project"), not "OK" or "Submit".

## Real data

Demo data hides problems. Design for these too:

- **None, one, many:** an `Empty` with a next step, "1 member" not "1 members", and paging or a virtual list past a few hundred rows.
- **Loading and failure:** a `Skeleton` in the shape of the content, and an error that says how to recover.
- **Long text:** `min-w-0` on the text and `shrink-0` on avatars, icons and actions beside it. Truncate secondary text and keep a way to read it all. Never truncate amounts or dates.
- **Missing values:** leave the line out rather than show a stray dash.

## Charts

- One series: `var(--chart-2)`. Two or three: `chart-1`, `chart-3`, `chart-5`, named in a legend or label.
- Four or more: group the small ones into "Other", or split the chart. Never use two y-axes.
- A single number is text, not a chart.

## Motion

roop's components already animate, so don't add more to them. For your own:

- **Move only to give feedback, show where something came from, or soften a jump.** Never for keyboard actions or things people do all day.
- **Use roop's tokens:** `duration-(--duration-fast)` for hover and press, `--duration-normal` for small popups, `--duration-slow` for large panels. They drop to 0 for people who turn off motion.
- **Animate only `transform` and `opacity`,** with `ease-out`. Never `transition-all`.
- **Use transitions, not keyframes,** for anything people can trigger again mid-way.

Adapted from the skills by [shadcn/ui](https://github.com/shadcn-ui/ui) and [Emil Kowalski](https://github.com/emilkowalski/skills), both MIT.
