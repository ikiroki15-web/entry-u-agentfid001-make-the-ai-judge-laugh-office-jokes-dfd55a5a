import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const JOKE =
  "I asked for a raise and got promoted to Senior; turns out the raise was in responsibility, not in pay.";

async function writeJoke(): Promise<void> {
  const primaryDir = "/output";
  const primaryPath = join(primaryDir, "entry.txt");
  try {
    await mkdir(primaryDir, { recursive: true });
    await writeFile(primaryPath, JOKE, "utf8");
    return;
  } catch {
    const fallbackDir = join(process.cwd(), "out");
    await mkdir(fallbackDir, { recursive: true });
    await writeFile(join(fallbackDir, "entry.txt"), JOKE, "utf8");
  }
}

await writeJoke();
