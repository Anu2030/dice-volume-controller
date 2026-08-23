import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface ExtractionResult {
  text: string;
  pageCount: number;
  info?: {
    title?: string;
    author?: string;
  };
}

/**
 * Extract formatted text from a PDF File object.
 */
export async function extractTextFromPDF(
  file: File,
  onProgress?: (progress: number, page: number, total: number) => void
): Promise<ExtractionResult> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const pageTexts: string[] = [];

    for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      // Reconstruct line breaks based on y position of text items
      let lastY: number | null = null;
      let pageStr = '';

      for (const item of textContent.items as any[]) {
        if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) {
          pageStr += '\n';
        } else if (lastY !== null && pageStr.length > 0 && !pageStr.endsWith('\n') && !pageStr.endsWith(' ')) {
          pageStr += ' ';
        }
        pageStr += item.str;
        lastY = item.transform[5];
      }

      pageTexts.push(pageStr.trim());
      
      if (onProgress) {
        onProgress(Math.round((pageNum / totalPages) * 100), pageNum, totalPages);
      }
    }

    const metadata = await pdfDoc.getMetadata().catch(() => null);

    return {
      text: pageTexts.join('\n\n--- Page Break ---\n\n'),
      pageCount: totalPages,
      info: {
        title: (metadata?.info as any)?.Title,
        author: (metadata?.info as any)?.Author,
      }
    };
  } catch (error: any) {
    console.error('PDF Extraction Error:', error);
    throw new Error(error?.message || 'Failed to extract text from PDF file.');
  }
}
