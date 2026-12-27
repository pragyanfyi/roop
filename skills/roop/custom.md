# Build what roop doesn't have

ui-sdk is the behavior layer under roop: keyboard, focus, selection, popups, drag and drop, virtual lists. Build new behavior on it instead of by hand.

1. **Read ui-sdk's own skill** at `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`. It matches the installed version. In a monorepo, look in the package that has the roop components.
2. **Follow its path 2**, for a component ui-sdk doesn't ship. Its path 1 is for unstyled parts, which roop already covers.
3. **Read only what the task needs.** Its docs are large, so search them by heading.

## Where roop comes first

- **Use roop for every piece it has.** A kanban board gets its drag from ui-sdk, but its cards are `Card`, its buttons `Button` and its menus `Menu`. Import those from the project's `ui` folder, never the unstyled ones from `@ui-sdk/react/*`.
- **Make it look like the rest.** Copy the surface, focus, selected and motion classes from the closest roop component. The focus ring sits 3px outside, so leave room for it in anything that clips.
- **Save it with the others,** in the project's `ui` folder if it's reusable, or beside the feature if it isn't.
- **Follow the project on tests.** ui-sdk's skill asks for tests and agent support on every task. Write tests if the project has them, and add agent support only when the user asks.
