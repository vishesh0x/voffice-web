// Content shared by the page and its structured data, so the two never drift apart.

export const formats = [
  { family: 'Documents', k: 'doc', open: ['.docx', '.docm', '.doc', '.wps', '.odt', '.fodt', '.sxw', '.rtf', '.html', '.md', '.txt', '.epub'], save: ['.docx', '.docm', '.odt', '.rtf', '.pdf', '.html', '.epub', '.md', '.txt'] },
  { family: 'Spreadsheets', k: 'sheet', open: ['.xlsx', '.xlsm', '.xlsb', '.xls', '.ods', '.fods', '.sxc', '.csv', '.tsv', '.slk', '.dif'], save: ['.xlsx', '.xlsm', '.ods', '.csv', '.tsv', '.pdf'] },
  { family: 'Presentations', k: 'slide', open: ['.pptx', '.pptm', '.ppt', '.pps', '.pot', '.odp', '.fodp', '.sxi'], save: ['.pptx', '.pptm', '.odp', '.pdf', '.jpg', '.png', '.mp4'] },
  { family: 'PDF', k: 'pdf', open: ['.pdf'], save: ['.pdf', '.docx', '.xlsx', '.pptx', '.epub', '.jpg', '.png', '.txt'] },
  { family: 'Images', k: 'img', open: ['.jpg', '.png', '.webp', '.heic', '.gif', '.bmp', '.avif'], save: ['.pdf'] },
] as const;

export const pdfToolGroups = [
  {
    name: 'Organize',
    tools: [
      ['Organize pages', 'reorder, add blanks'], ['Merge', 'many files into one'], ['Split', 'by range or page'], ['Split every N pages', 'equal parts'],
      ['Extract pages', 'keep only some'], ['Insert pages', 'from another PDF'], ['Delete pages', 'remove what you don’t need'],
      ['Rotate', 'every page or one'], ['Crop pages', 'trim the margins'],
    ],
  },
  {
    name: 'Edit and protect',
    tools: [
      ['Mark text', 'highlight, underline, strike'], ['Draw and sign', 'ink, shapes, saved signatures'], ['Fill forms', 'in any script, then flatten'], ['Redact', 'by hand or by search'],
      ['Watermark', 'text across every page'], ['Page numbers', '1, 2, 3 or i, ii, iii'], ['Header and footer', 'your text on every page'], ['Protect', 'add a password'],
      ['Unlock', 'remove a password'], ['Digital signature', 'with your certificate'], ['Bookmarks and notes', 'add and edit'],
      ['Reading view', 'text reflowed to your size'],
    ],
  },
  {
    name: 'Convert and compare',
    tools: [
      ['PDF to Word', 'editable .docx'], ['PDF to Excel', 'tables to .xlsx'], ['PDF to PowerPoint', 'one slide per page'], ['PDF to EPUB', 'a book for e-readers'],
      ['PDF to images', 'one picture per page'], ['Files to PDF', 'documents and slides'],
      ['Images to PDF', 'photos into one file'], ['Extract text', 'plain text out'], ['Compress', 'smaller, text kept'],
      ['Compare PDFs', 'what changed between two'],
    ],
  },
  {
    name: 'Advanced',
    tools: [
      ['Optimize PDF', 'smaller, same look'], ['Bates numbering', 'page numbers for legal files'], ['Verify signatures', 'changed since signing?'],
      ['Export comments', 'to an XFDF file'], ['Import comments', 'from an XFDF file'], ['PDF/A copy', 'for archives, with a check'],
      ['Properties', 'title, author, keywords'],
    ],
  },
] as const;

export const pdfToolCount = pdfToolGroups.reduce((n, g) => n + g.tools.length, 0);

export const faqs = [
  {
    q: 'Is Voffice really free?',
    a: 'Yes. Voffice is free, has no ads, no in-app purchases and no subscription. There is one version, on Google Play.',
  },
  {
    q: 'Does Voffice work without internet?',
    a: 'Completely. Voffice does not even request the Android internet permission, so every feature works in airplane mode, and it is technically unable to upload your files anywhere.',
  },
  {
    q: 'Can I edit Word, Excel and PowerPoint files on Android with Voffice?',
    a: 'Yes. Voffice opens and edits .docx, .xlsx and .pptx, the older .doc, .xls and .ppt formats, and LibreOffice / OpenDocument files, flat ones included (.odt, .ods, .odp, .fodt, .fods, .fodp). Edits are saved back in the same modern format, so the files keep working in Microsoft Office, Google Docs and LibreOffice.',
  },
  {
    q: 'What happens if a file is damaged?',
    a: 'Voffice opens it with what can be read, and a message says that the file is damaged. Save makes a new copy, so the original file is not saved over. A damaged PDF is repaired for the viewer. A file type that Voffice cannot open gives a plain message and an Open in another app button.',
  },
  {
    q: 'Can I open a file with a password?',
    a: 'Yes. Voffice asks for the password of a Word, Excel, PowerPoint, OpenDocument or PDF file, and also of old .doc, .xls and .ppt files. When you save over a .docx, .xlsx, .pptx, .odt, .ods or .odp file, it keeps its password. A copy that you save as a new file has no password.',
  },
  {
    q: 'Does a save keep the parts that Voffice cannot show?',
    a: 'In most files, yes. Pivot tables, Excel Tables, print setup, links, fields, content controls, charts and shapes go back into the file when you save. Macros stay in .docm, .xlsm and .pptm files, but Voffice does not run them. If a save would remove something from a Word, Excel or OpenDocument file, Voffice tells you first, and you can save a copy to keep the original file as it is.',
  },
  {
    q: 'What can I do with PDFs?',
    a: 'Read with search, thumbnails, bookmarks, sticky-note comments and a reading view that reflows the text; select text and copy it or mark it with a highlight, underline or strike-through; organize, merge, split, extract, insert, delete, rotate and crop pages; draw and sign, with signatures kept on the device for the next document; fill and flatten forms; sign with a certificate and check digital signatures; redact, also by search; add watermarks, headers, footers and page numbers; compress; protect or unlock; edit document properties; convert PDF to Word, Excel, PowerPoint, EPUB or images, and files and images to PDF; and compare two PDFs.',
  },
  {
    q: 'How does the document scanner work?',
    a: 'Point the camera at a page and Voffice finds its edges and captures it automatically. It crops and straightens the page, cleans it up with filters, and reads the text with Google ML Kit on the device, so the PDF it saves is searchable. Latin, Devanagari, Chinese, Japanese and Korean scripts are supported, with no download. It also has modes for books, ID cards, business cards and whiteboards.',
  },
  {
    q: 'Which permissions does Voffice ask for?',
    a: 'Only the camera, and only when you use the scanner. App lock uses Android’s own fingerprint, face or screen lock. Voffice has no internet permission and no storage permission: files are saved to Documents/Voffice through Android’s MediaStore, where any file manager can find them.',
  },
  {
    q: 'Where are my files saved?',
    a: 'Everything you create is saved in the Documents/Voffice folder on your device, and exported page images go to Pictures/Voffice. Files you delete go to the Trash in Voffice, where you can restore them for 30 days. Nothing is stored in a cloud.',
  },
  {
    q: 'Does it work on tablets and Chromebooks?',
    a: 'Yes. Voffice adapts to phones, foldables, tablets and Chromebooks with a navigation rail, list-detail layouts, keyboard shortcuts such as Ctrl+S, Ctrl+Z and Ctrl+F, right-click menus in every editor, mouse support, drag and drop and multi-window.',
  },
  {
    q: 'Which languages is the app available in?',
    a: 'English, Hindi (हिन्दी), Spanish (Español), Portuguese (Português, Brazil), French (Français), German (Deutsch) and Indonesian (Bahasa Indonesia). You can choose the app language in Settings on every Android version.',
  },
];
