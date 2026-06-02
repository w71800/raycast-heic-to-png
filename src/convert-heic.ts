import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import os from "os";
import path from "path";

const execFileAsync = promisify(execFile);

const HEIC_EXTENSIONS = new Set([".heic", ".heif"]);

export function getDownloadsDirectory(): string {
  return path.join(os.homedir(), "Downloads");
}

export function isHeicFile(filePath: string): boolean {
  return HEIC_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

function uniqueOutputPath(outputDir: string, baseName: string): string {
  let outputPath = path.join(outputDir, `${baseName}.png`);
  let counter = 1;

  while (fs.existsSync(outputPath)) {
    outputPath = path.join(outputDir, `${baseName} (${counter}).png`);
    counter++;
  }

  return outputPath;
}

export async function convertHeicToPng(inputPath: string, outputDir: string): Promise<string> {
  const baseName = path.basename(inputPath, path.extname(inputPath));
  const outputPath = uniqueOutputPath(outputDir, baseName);

  await execFileAsync("sips", ["-s", "format", "png", inputPath, "--out", outputPath]);

  return outputPath;
}
