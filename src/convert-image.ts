import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import os from "os";
import path from "path";

const execFileAsync = promisify(execFile);

const HEIC_EXTENSIONS = new Set([".heic", ".heif"]);

export type OutputFormat = "jpeg" | "png";

const FORMAT_EXTENSION: Record<OutputFormat, string> = {
  jpeg: ".jpg",
  png: ".png",
};

export function getDownloadsDirectory(): string {
  return path.join(os.homedir(), "Downloads");
}

export function isHeicFile(filePath: string): boolean {
  return HEIC_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

function uniqueOutputPath(outputDir: string, baseName: string, extension: string): string {
  let outputPath = path.join(outputDir, `${baseName}${extension}`);
  let counter = 1;

  while (fs.existsSync(outputPath)) {
    outputPath = path.join(outputDir, `${baseName} (${counter})${extension}`);
    counter++;
  }

  return outputPath;
}

function buildSipsArgs(inputPath: string, outputPath: string, format: OutputFormat, jpegQuality: number): string[] {
  if (format === "jpeg") {
    return ["-s", "format", "jpeg", "-s", "formatOptions", String(jpegQuality), inputPath, "--out", outputPath];
  }

  return ["-s", "format", "png", inputPath, "--out", outputPath];
}

export async function convertHeic(
  inputPath: string,
  outputDir: string,
  options: { format: OutputFormat; jpegQuality: number },
): Promise<string> {
  const baseName = path.basename(inputPath, path.extname(inputPath));
  const extension = FORMAT_EXTENSION[options.format];
  const outputPath = uniqueOutputPath(outputDir, baseName, extension);
  const args = buildSipsArgs(inputPath, outputPath, options.format, options.jpegQuality);

  await execFileAsync("sips", args);

  return outputPath;
}
