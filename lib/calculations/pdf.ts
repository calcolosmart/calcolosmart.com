/**
 * CalcoloSmart.com - Modulo Strumenti PDF Client-Side (pdf-lib)
 * Unione, Divisione, Compressione, Conversione Documenti
 */

import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export interface PdfFileInfo {
  name: string;
  size: number;
  pageCount: number;
  data: ArrayBuffer;
}

/**
 * Legge le informazioni di base di un file PDF
 */
export async function getPdfInfo(arrayBuffer: ArrayBuffer, fileName: string = 'documento.pdf'): Promise<PdfFileInfo> {
  const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  return {
    name: fileName,
    size: arrayBuffer.byteLength,
    pageCount: pdfDoc.getPageCount(),
    data: arrayBuffer,
  };
}

/**
 * Unisce più file PDF in un unico documento
 */
export async function mergePdfFiles(buffers: ArrayBuffer[]): Promise<Uint8Array> {
  if (!buffers || buffers.length < 2) {
    throw new Error('Carica almeno due file PDF da unire.');
  }

  const mergedPdf = await PDFDocument.create();

  for (const buffer of buffers) {
    const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
    const copiedPages = await mergedPdf.copyPages(doc, doc.getPageIndices());
    for (const page of copiedPages) {
      mergedPdf.addPage(page);
    }
  }

  return await mergedPdf.save();
}

/**
 * Divide un PDF estraendo le pagine specificate (1-based index)
 * Es. pages: [1, 2, 4] estrae la 1, 2 e 4
 */
export async function splitPdfPages(buffer: ArrayBuffer, pageNumbers1Based: number[]): Promise<Uint8Array> {
  const srcDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const totalPages = srcDoc.getPageCount();

  const zeroBasedIndices = pageNumbers1Based
    .map((p) => p - 1)
    .filter((idx) => idx >= 0 && idx < totalPages);

  if (zeroBasedIndices.length === 0) {
    throw new Error('Nessuna pagina valida selezionata per l’estrazione.');
  }

  const newDoc = await PDFDocument.create();
  const copiedPages = await newDoc.copyPages(srcDoc, zeroBasedIndices);
  for (const page of copiedPages) {
    newDoc.addPage(page);
  }

  return await newDoc.save();
}

/**
 * Ottimizza e comprime il PDF rimuovendo metadati non necessari e ricompattando la struttura
 */
export async function compressPdf(
  buffer: ArrayBuffer
): Promise<{ compressedBytes: Uint8Array; originalSize: number; newSize: number; savedPercent: number }> {
  const originalSize = buffer.byteLength;
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });

  // Rimuove metadati estesi e imposta compressione oggetti
  doc.setTitle('');
  doc.setAuthor('');
  doc.setSubject('');
  doc.setKeywords([]);
  doc.setProducer('CalcoloSmart.com PDF Optimizer');
  doc.setCreator('CalcoloSmart.com');

  const compressedBytes = await doc.save({ useObjectStreams: true });
  const newSize = compressedBytes.byteLength;
  const savedPercent = originalSize > 0 ? Math.max(0, Number((((originalSize - newSize) / originalSize) * 100).toFixed(1))) : 0;

  return {
    compressedBytes,
    originalSize,
    newSize,
    savedPercent,
  };
}

/**
 * Crea un documento PDF formattato a partire da testo semplice o note
 */
export async function createPdfFromText(title: string, bodyText: string): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();
  const margin = 50;
  let currentY = height - margin;

  // Intestazione
  page.drawText(title || 'Documento CalcoloSmart', {
    x: margin,
    y: currentY,
    size: 20,
    font: boldFont,
    color: rgb(0.09, 0.15, 0.33), // dark navy
  });
  currentY -= 30;

  // Linea separatrice
  page.drawLine({
    start: { x: margin, y: currentY },
    end: { x: width - margin, y: currentY },
    thickness: 1,
    color: rgb(0.88, 0.91, 0.94),
  });
  currentY -= 25;

  // Corpo testo con wrapping
  const lines = bodyText.split('\n');
  const maxWidth = width - margin * 2;
  const fontSize = 11;
  const lineHeight = 16;

  for (const line of lines) {
    if (currentY < margin + 40) {
      // Nuova pagina se spazio insufficiente
      page = pdfDoc.addPage([595.28, 841.89]);
      currentY = height - margin;
    }

    if (line.trim() === '') {
      currentY -= lineHeight;
      continue;
    }

    // Wrap parole
    const words = line.split(' ');
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const textWidth = font.widthOfTextAtSize(testLine, fontSize);

      if (textWidth > maxWidth) {
        page.drawText(currentLine, {
          x: margin,
          y: currentY,
          size: fontSize,
          font,
          color: rgb(0.12, 0.16, 0.23),
        });
        currentY -= lineHeight;
        if (currentY < margin + 40) {
          page = pdfDoc.addPage([595.28, 841.89]);
          currentY = height - margin;
        }
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      page.drawText(currentLine, {
        x: margin,
        y: currentY,
        size: fontSize,
        font,
        color: rgb(0.12, 0.16, 0.23),
      });
      currentY -= lineHeight;
    }
  }

  // Footer on every generated page
  for (const generatedPage of pdfDoc.getPages()) {
    generatedPage.drawText('Generato gratuitamente con CalcoloSmart.com', {
      x: margin,
      y: margin / 2,
      size: 9,
      font,
      color: rgb(0.4, 0.45, 0.55),
    });
  }

  return await pdfDoc.save();
}

/**
 * Utility per scaricare un Blob come file nel browser
 */
export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
