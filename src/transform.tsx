import {
  Action,
  ActionPanel,
  Form,
  getPreferenceValues,
  getSelectedFinderItems,
  open,
  openExtensionPreferences,
  showHUD,
  showToast,
  Toast,
} from "@raycast/api";
import path from "path";
import { useEffect, useState } from "react";
import { convertHeic, getDownloadsDirectory, isHeicFile, type OutputFormat } from "./convert-image";

type FormValues = {
  files: string[];
};

type Preferences = {
  outputFormat: OutputFormat;
  jpegQuality: string;
};

function getFormatLabel(format: OutputFormat): string {
  return format === "jpeg" ? "JPEG" : "PNG";
}

export default function Command() {
  const { outputFormat, jpegQuality } = getPreferenceValues<Preferences>();
  const formatLabel = getFormatLabel(outputFormat);

  const [files, setFiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getSelectedFinderItems()
      .then((items) => setFiles(items.map((item) => item.path)))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(values: FormValues) {
    const heicFiles = values.files.filter(isHeicFile);
    const skipped = values.files.length - heicFiles.length;

    if (heicFiles.length === 0) {
      await showToast({
        style: Toast.Style.Failure,
        title: "No HEIC Images to Convert",
        message: "Select .heic or .heif files",
      });
      return;
    }

    const outputDir = getDownloadsDirectory();
    const toast = await showToast({ style: Toast.Style.Animated, title: "Converting…" });
    const quality = Number.parseInt(jpegQuality, 10);

    const converted: string[] = [];
    const failed: string[] = [];

    for (const filePath of heicFiles) {
      try {
        const outputPath = await convertHeic(filePath, outputDir, {
          format: outputFormat,
          jpegQuality: quality,
        });
        converted.push(outputPath);
      } catch {
        failed.push(path.basename(filePath));
      }
    }

    if (converted.length === 0) {
      toast.style = Toast.Style.Failure;
      toast.title = "Conversion Failed";
      toast.message = failed.length > 0 ? failed.join(", ") : undefined;
      return;
    }

    toast.style = Toast.Style.Success;
    toast.title = `Converted ${converted.length} Image${converted.length === 1 ? "" : "s"}`;
    toast.message =
      skipped > 0
        ? `Skipped ${skipped} non-HEIC file${skipped === 1 ? "" : "s"}`
        : `Saved to Downloads as ${formatLabel}`;

    await showHUD(`Converted ${converted.length} ${formatLabel}${converted.length === 1 ? "" : "s"}`);
    await open(outputDir);
  }

  const preferencesHint =
    outputFormat === "jpeg"
      ? `Output: JPEG at ${jpegQuality}% quality (change in extension preferences).`
      : "Output: PNG (lossless, larger files). Change format in extension preferences.";

  return (
    <Form
      isLoading={isLoading}
      actions={
        <ActionPanel>
          <Action.SubmitForm title={`Convert to ${formatLabel}`} onSubmit={handleSubmit} />
          <Action title="Configure Output Format" onAction={openExtensionPreferences} />
        </ActionPanel>
      }
    >
      <Form.FilePicker
        id="files"
        title="HEIC Images"
        value={files}
        onChange={setFiles}
        allowMultipleSelection
        canChooseDirectories={false}
      />
      <Form.Description
        text={`Select files in Finder before running this command, or use the file picker below. Converted files are saved to Downloads. ${preferencesHint}`}
      />
    </Form>
  );
}
