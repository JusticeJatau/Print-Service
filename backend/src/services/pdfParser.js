import { PDFParse } from 'pdf-parse';

const parsePDFPages = async (buffer) => {
  const parser = new PDFParse({ data: buffer });
  try {
    const info = await parser.getInfo();
    const pages = Number(info.total);
    if (!Number.isInteger(pages) || pages < 1) throw new Error('Could not determine the PDF page count.');
    return pages;
  } finally {
    await parser.destroy();
  }
};
export default parsePDFPages;
