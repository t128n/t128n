import { execSync } from "node:child_process";

function gitLastCommitDate(): string {
  return execSync("git log -1 --format=%cs", {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

/**
 * The date to publish as the last update.
 *
 * The last commit date describes the sources. A source archive has no git
 * history, so `SOURCE_DATE_EPOCH` supplies the same date deterministically.
 * With neither, return `"unknown"` rather than the build's clock: identical
 * sources must produce identical bytes.
 */
export function lastUpdateDate(
  readGitDate: () => string = gitLastCommitDate,
  env: Record<string, string | undefined> = process.env,
): string {
  try {
    const gitDate = readGitDate();
    if (gitDate) return gitDate;
  } catch {
    // No git history (source archive, export): keep falling back.
  }

  const epoch = env.SOURCE_DATE_EPOCH;
  if (epoch && /^\d+$/.test(epoch)) {
    const seconds = Number(epoch);
    const date = new Date(seconds * 1000);
    if (Number.isInteger(seconds) && !Number.isNaN(date.valueOf())) {
      return date.toISOString().slice(0, 10);
    }
  }

  return "unknown";
}
