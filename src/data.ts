// Content shared by the page and its structured data, so the two never drift apart.

export const formats = [
  { family: 'Documents', k: 'doc', open: ['.docx', '.doc', '.odt', '.rtf', '.txt', '.md'], save: ['.docx', '.odt', '.rtf', '.txt', '.md', '.pdf'] },
  { family: 'Spreadsheets', k: 'sheet', open: ['.xlsx', '.xls', '.ods', '.csv'], save: ['.xlsx', '.ods', '.csv', '.pdf'] },
  { family: 'Presentations', k: 'slide', open: ['.pptx', '.ppt', '.odp'], save: ['.pptx', '.odp', '.pdf'] },
  { family: 'PDF', k: 'pdf', open: ['.pdf'], save: ['.pdf', '.jpg', '.png', '.txt'] },
  { family: 'Images', k: 'img', open: ['.jpg', '.png', '.webp', '.heic'], save: ['.pdf'] },
] as const;

export const pdfTools = [
  'Organize pages', 'Merge', 'Split', 'Extract pages', 'Delete pages', 'Rotate',
  'Draw & sign', 'Fill forms', 'Redact', 'Watermark', 'Page numbers',
  'Compress', 'Protect', 'Unlock', 'PDF to images', 'Images to PDF', 'Extract text',
];

export const faqs = [
  {
    q: 'Is Voffice really free?',
    a: 'Yes. Voffice is free, has no ads, no in-app purchases and no subscription. It is open source under the Apache 2.0 licence.',
  },
  {
    q: 'Does Voffice work without internet?',
    a: 'Completely. Voffice does not even request the Android internet permission, so every feature works in airplane mode, and it is technically unable to upload your files anywhere.',
  },
  {
    q: 'Can I edit Word, Excel and PowerPoint files on Android with Voffice?',
    a: 'Yes. Voffice opens and edits .docx, .xlsx and .pptx, as well as the older .doc, .xls and .ppt formats and LibreOffice / OpenDocument files (.odt, .ods, .odp). Edits are saved back in the same modern format, so the files keep working in Microsoft Office, Google Docs and LibreOffice.',
  },
  {
    q: 'What can I do with PDFs?',
    a: 'Read with search, bookmarks and thumbnails; organize, merge, split, extract, delete and rotate pages; draw and sign; fill forms; redact; add watermarks and page numbers; compress; protect with a password or unlock; convert PDFs to images and images to PDF; and extract text.',
  },
  {
    q: 'How does the document scanner work?',
    a: 'Point the camera at a page and Voffice finds its edges and captures it automatically. It crops and straightens the page, cleans it up with filters such as magic colour or black and white, and runs on-device text recognition so the PDF it saves is searchable. Latin, Devanagari, Chinese, Japanese and Korean scripts are supported.',
  },
  {
    q: 'Which permissions does Voffice ask for?',
    a: 'Only the camera, and only when you use the scanner. Voffice has no internet permission and no storage permission: files are saved to Documents/Voffice through Android’s MediaStore, where any file manager can find them.',
  },
  {
    q: 'Where are my files saved?',
    a: 'Everything you create is saved in the Documents/Voffice folder on your device, and exported page images go to Pictures/Voffice. Nothing is stored in a cloud.',
  },
  {
    q: 'Does it work on tablets and Chromebooks?',
    a: 'Yes. Voffice adapts to phones, foldables, tablets and Chromebooks with a navigation rail, list-detail layouts, keyboard shortcuts such as Ctrl+S, Ctrl+Z and Ctrl+F, mouse support, drag and drop and multi-window.',
  },
  {
    q: 'Which languages is the app available in?',
    a: 'English and Hindi (हिन्दी). On Android 13 and later you can choose the app language in Settings.',
  },
];
