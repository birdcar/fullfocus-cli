# fullfocus

CLI tool for maintaining a [Full Focus](https://fullfocusplanner.com/) productivity system in Todoist. Automates weekly resets, quarterly setup, review generation, and template instantiation.

Built with [Bun](https://bun.sh), [Clipanion](https://mael.dev/clipanion/), and the [Todoist API](https://developer.todoist.com/).

## Installation

Requires [Bun](https://bun.sh) v1.0+.

```bash
# Clone and install
cd ~/Code/birdcar/fullfocus-cli
bun install

# Build single binary
bun run build
# => produces ./fullfocus

# Or run directly
bun run src/index.ts --help
```

## Configuration

Set your Todoist API token as an environment variable:

```bash
export TODOIST_API_TOKEN=your_token_here
```

Find your token at: **Todoist Settings > Integrations > Developer**

## Commands

### `fullfocus status`

Dashboard showing active goals, weekly Big 3, today's Big 3, and overdue tasks.

```bash
fullfocus status
fullfocus status --verbose
```

### `fullfocus weekly reset`

Remove `@weekly_big3` and `@big3` labels from tasks and generate a completion summary for the past week.

```bash
fullfocus weekly reset            # execute reset
fullfocus weekly reset --dry-run  # preview changes
```

### `fullfocus quarterly setup`

Create a new quarter section in the Goals project, review previous quarter goals, archive the previous section, and create Quarterly Preview tasks.

```bash
fullfocus quarterly setup                      # auto-detect next quarter
fullfocus quarterly setup --quarter Q3-2026    # specific quarter
fullfocus quarterly setup --dry-run            # preview changes
```

### `fullfocus review`

Generate a review summary with task completion stats, Big 3 rates, ritual streaks, and domain distribution.

```bash
fullfocus review --period weekly                # terminal output
fullfocus review --period quarterly             # quarterly review
fullfocus review --period weekly --format md    # markdown output
```

### `fullfocus template`

Create tasks from pre-defined templates.

```bash
fullfocus template --list                       # list available templates
fullfocus template --name weekly                # create weekly preview tasks
fullfocus template --name quarterly             # create quarterly preview tasks
fullfocus template --name goal                  # scaffold a SMARTER goal
fullfocus template --name ritual-refresh        # ritual refresh checklist
fullfocus template --name weekly --dry-run      # preview without creating
```

## Quarter Definitions

This tool uses custom quarter boundaries aligned with the Full Focus system:

| Quarter | Months  |
|---------|---------|
| Q1      | Feb-Apr |
| Q2      | May-Jul |
| Q3      | Aug-Oct |
| Q4      | Nov-Jan |

## Labels

**Workflow**: `big3`, `weekly_big3`, `quarterly_big3`, `delegated`, `waiting`, `review`, `habit`, `deep_work`, `shallow`, `quick_win`, `achievement`

**Domain**: `body`, `mind`, `spirit`, `love`, `family`, `community`, `money`, `work`, `hobbies`

## Projects

`Rituals`, `Goals`, `Weekly`, `Projects`, `Someday/Maybe`, `Reference`

## Development

```bash
bun run src/index.ts <command>    # run in dev mode
bun run typecheck                 # type check
bun test                          # run tests
bun run build                     # compile to binary
```

## Cross-Platform Builds

```bash
bun build --compile --target=bun-darwin-arm64 src/index.ts --outfile fullfocus-macos-arm64
bun build --compile --target=bun-linux-x64 src/index.ts --outfile fullfocus-linux-x64
```
