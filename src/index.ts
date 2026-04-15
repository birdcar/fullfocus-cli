#!/usr/bin/env bun
import { Cli, Builtins } from "clipanion";
import { WeeklyResetCommand } from "./commands/weekly-reset.ts";
import { QuarterlySetupCommand } from "./commands/quarterly-setup.ts";
import { ReviewCommand } from "./commands/review.ts";
import { TemplateCommand } from "./commands/template.ts";
import { StatusCommand } from "./commands/status.ts";

const cli = new Cli({
  binaryLabel: "fullfocus",
  binaryName: "fullfocus",
  binaryVersion: "0.1.0",
});

cli.register(Builtins.HelpCommand);
cli.register(Builtins.VersionCommand);
cli.register(StatusCommand);
cli.register(WeeklyResetCommand);
cli.register(QuarterlySetupCommand);
cli.register(ReviewCommand);
cli.register(TemplateCommand);

cli.runExit(process.argv.slice(2));
