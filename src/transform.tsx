import { Action, ActionPanel, Form, getSelectedFinderItems, open, showHUD, showToast, Toast } from "@raycast/api";
import path from "path";
import { useEffect, useState } from "react";
import { convertHeicToPng, getDownloadsDirectory, isHeicFile } from "./convert-heic";

type FormValues = {
  files: string[];
};

export default function Command() {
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

    const converted: string[] = [];
    const failed: string[] = [];

    for (const filePath of heicFiles) {
      try {
        const outputPath = await convertHeicToPng(filePath, outputDir);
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
    toast.message = skipped > 0 ? `Skipped ${skipped} non-HEIC file${skipped === 1 ? "" : "s"}` : "Saved to Downloads";

    await showHUD(`Converted ${converted.length} PNG${converted.length === 1 ? "" : "s"}`);
    await open(outputDir);
  }

  return (
    <Form
      isLoading={isLoading}
      actions={
        <ActionPanel>
          <Action.SubmitForm title="Convert to PNG" onSubmit={handleSubmit} />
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
      <Form.Description text="Select files in Finder before running this command, or use the file picker below. Converted PNG files are saved to Downloads." />
    </Form>
  );
}
