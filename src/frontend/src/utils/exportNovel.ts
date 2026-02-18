export async function exportToPDF(content: string, title: string): Promise<void> {
  // Create a simple PDF-like document using HTML and print
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    throw new Error('Failed to open print window');
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body {
            font-family: 'Georgia', serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
            color: #333;
          }
          h1 {
            font-size: 28px;
            margin-bottom: 30px;
            text-align: center;
          }
          p {
            margin-bottom: 15px;
            text-align: justify;
          }
          @media print {
            body {
              padding: 20px;
            }
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        ${content
          .split('\n')
          .map((line) => {
            if (line.startsWith('#')) {
              return `<h2>${line.replace(/^#+\s*/, '')}</h2>`;
            }
            return line.trim() ? `<p>${line}</p>` : '<br>';
          })
          .join('')}
      </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for content to load then trigger print
  setTimeout(() => {
    printWindow.print();
  }, 250);
}

export async function exportToEPUB(content: string, title: string): Promise<void> {
  // Create a simple EPUB-like structure as a downloadable HTML file
  const htmlContent = `
    <!DOCTYPE html>
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>${title}</title>
        <meta charset="UTF-8" />
        <style>
          body {
            font-family: 'Georgia', serif;
            line-height: 1.6;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
          }
          h1 {
            font-size: 24px;
            margin-bottom: 20px;
            text-align: center;
          }
          h2 {
            font-size: 20px;
            margin-top: 30px;
            margin-bottom: 15px;
          }
          p {
            margin-bottom: 12px;
            text-align: justify;
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        ${content
          .split('\n')
          .map((line) => {
            if (line.startsWith('#')) {
              return `<h2>${line.replace(/^#+\s*/, '')}</h2>`;
            }
            return line.trim() ? `<p>${line}</p>` : '<br>';
          })
          .join('')}
      </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'application/epub+zip' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.epub`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
