import fs from "node:fs";

export class ChangelogGetter {
	static get ({tag, changelogPath = "CHANGELOG.md"}) {
		const lines = fs.readFileSync(changelogPath, "utf-8")
			.split("\n")
			.map(it => it.trimEnd());

		const tagClean = tag.replace(/^v/, "");

		const reVersion = new RegExp(`^#+\\s*v?${RegExp.escape(tagClean)}$`, "i");
		const ixStart = lines.findIndex(l => reVersion.test(l));

		if (!~ixStart) return "(No notable changes.)";

		let ixEnd = ixStart + 1;
		const reOtherVersion = new RegExp(`^#+\\s*v?\\d+\\.\\d+\\.\\d+`, "i");
		for (; ixEnd < lines.length; ++ixEnd) {
			const l = lines[ixEnd];
			if (reOtherVersion.test(l)) break;
		}

		const linesOut = lines.slice(ixStart + 1, ixEnd);
		const ixFirstContentLine = linesOut.findIndex(l => !!l.trim());
		if (!~ixFirstContentLine) return "(No notable changes.)";

		return linesOut.slice(ixFirstContentLine).join("\n").trimEnd();
	}
}
