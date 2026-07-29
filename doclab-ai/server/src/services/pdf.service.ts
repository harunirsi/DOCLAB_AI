import pdfParse from 'pdf-parse';

/**
 * PDF dosyasının buffer'ından ham metni çıkarır.
 * @param buffer PDF dosyasının veri buffer'ı
 * @returns PDF içerisindeki tüm metin
 */
export const extractTextFromPdf = async (buffer: Buffer): Promise<string> => {
  try {
    const data = await pdfParse(buffer);
    // pdf-parse'nin çıkardığı metin data.text içerisinde bulunur
    return data.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('PDF metni çıkarılamadı. Dosyanın geçerli bir PDF olduğundan emin olun.');
  }
};
