import fs from "node:fs";
import path from "node:path";

export class WorkflowGenerator {
	static _FILES = ["pr.yaml", "release.yaml"];

	static doGenerate ({cwd = null, isCheckOnly = false} = {}) {
		cwd ??= process.cwd();

		const changed = [];

		this._FILES
			.forEach(file => {
				const content = fs.readFileSync(new URL(`./templates/${file}`, import.meta.url), "utf-8");
				const relativePath = `.github/workflows/${file}`;
				const outputPath = path.join(cwd, relativePath);

				if (fs.existsSync(outputPath) && fs.readFileSync(outputPath, "utf-8") === content) return;
				changed.push(relativePath);

				if (isCheckOnly) return;

				fs.mkdirSync(path.dirname(outputPath), {recursive: true});
				fs.writeFileSync(outputPath, content, "utf-8");
			});

		return changed;
	}
}
