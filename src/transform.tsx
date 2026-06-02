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
        title: "沒有可轉換的 HEIC 圖片",
        message: "請選擇 .heic 或 .heif 檔案",
      });
      return;
    }

    const outputDir = getDownloadsDirectory();
    const toast = await showToast({ style: Toast.Style.Animated, title: "轉換中…" });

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
      toast.title = "轉換失敗";
      toast.message = failed.length > 0 ? failed.join("、") : undefined;
      return;
    }

    toast.style = Toast.Style.Success;
    toast.title = `已轉換 ${converted.length} 張圖片`;
    toast.message = skipped > 0 ? `略過 ${skipped} 個非 HEIC 檔案` : `已儲存至下載項目`;

    await showHUD(`已轉換 ${converted.length} 張 PNG`);
    await open(outputDir);
  }

  return (
    <Form
      isLoading={isLoading}
      actions={
        <ActionPanel>
          <Action.SubmitForm title="轉換為 PNG" onSubmit={handleSubmit} />
        </ActionPanel>
      }
    >
      <Form.FilePicker
        id="files"
        title="HEIC 圖片"
        value={files}
        onChange={setFiles}
        allowMultipleSelection
        canChooseDirectories={false}
      />
      <Form.Description text="可先在 Finder 選取檔案再開啟此指令，或使用檔案選擇器加入圖片。轉換後的 PNG 會儲存至「下載項目」。" />
    </Form>
  );
}
