#!/usr/bin/env node
import {Command} from "commander";
import {ChangelogGetter} from "../src/changelog.js";
import {WorkflowGenerator} from "../src/workflows.js";

const program = new Command()
	.name("cirrahn-foundry-utils")
;

program.command("changelog")
	.description("Print release notes")
	.requiredOption("--tag <tag>", "Tag to find changelog for")
	.action(({tag}) => console.log(ChangelogGetter.get({tag})))
;

program.command("workflows")
	.description("Generate GitHub Actions workflows")
	.option("--check", "Check for stale workflows without writing files")
	.action(({check: isCheckOnly}) => {
		const changed = WorkflowGenerator.doGenerate({isCheckOnly});
		if (!changed.length) return console.log("Workflows are up to date.");

		changed.forEach(file => console.log(`${isCheckOnly ? "Outdated" : "Generated"}: ${file}`));

		if (isCheckOnly) process.exitCode = 1;
	})
;

program.parse(process.argv);
