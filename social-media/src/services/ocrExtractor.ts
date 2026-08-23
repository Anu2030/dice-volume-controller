import { createWorker } from 'tesseract.js';

export interface OcrResult {
  text: string;
  confidence: number;
}

export type OcrProgressCallback = (status: string, progress: number) => void;

/**
 * Perform OCR on an image file using Tesseract.js
 */
export async function extractTextFromImage(
  file: File | string,
  onProgress?: OcrProgressCallback
): Promise<OcrResult> {
  let worker: any = null;
  try {
    if (onProgress) onProgress('Initializing OCR engine...', 0);
    
    worker = await createWorker('eng', 1, {
      logger: m => {
        if (m.status === 'recognizing text' && onProgress) {
          const pct = Math.round((m.progress || 0) * 100);
          onProgress('Extracting text from image...', pct);
        } else if (onProgress) {
          onProgress(m.status || 'Processing image...', 10);
        }
      }
    });

    const ret = await worker.recognize(file);
    await worker.terminate();

    return {
      text: ret.data.text.trim(),
      confidence: Math.round(ret.data.confidence || 0)
    };
  } catch (error: any) {
    if (worker) {
      await worker.terminate().catch(() => {});
    }
    console.error('OCR Error:', error);
    throw new Error(error?.message || 'Failed to extract text using OCR.');
  }
}
