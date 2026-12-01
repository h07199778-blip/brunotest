import JSZip from 'jszip';

interface DownloadItem {
  url: string;
  filename: string;
}

async function fetchAsBlob(url: string): Promise<Blob> {
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.blob();
}

export async function downloadSingleImage(url: string, filename: string): Promise<void> {
  const blob = await fetchAsBlob(url);
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(objectUrl);
}

export async function downloadAsZip(
  items: DownloadItem[],
  zipName: string,
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('milsoncar-imagens');
  if (!folder) throw new Error('Failed to create zip folder');

  const results = await Promise.allSettled(
    items.map(async (item, i) => {
      try {
        const blob = await fetchAsBlob(item.url);
        folder.file(item.filename, blob);
        if (onProgress) onProgress(i + 1, items.length);
      } catch {
        // Skip failed images
      }
    })
  );

  const succeeded = results.filter((r) => r.status === 'fulfilled').length;
  if (succeeded === 0) throw new Error('No images could be downloaded');

  const content = await zip.generateAsync({ type: 'blob' }, (meta) => {
    if (onProgress) onProgress(items.length, items.length + Math.round(meta.percent));
  });

  const objectUrl = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = zipName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(objectUrl);
}
