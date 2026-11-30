const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectRoot = 'C:\\Users\\akhil\\OneDrive\\Desktop\\PROJECT 1';
const auditDir = path.join(projectRoot, 'StudySpot_Final_Audit');
const mdPath = path.join(auditDir, 'STUDYSPOT_FINAL_INDEPENDENT_ENGINEERING_VERIFICATION.md');
const htmlPath = path.join(auditDir, 'STUDYSPOT_FINAL_INDEPENDENT_ENGINEERING_VERIFICATION.html');
const pdfPathAudit = path.join(auditDir, 'STUDYSPOT_FINAL_INDEPENDENT_ENGINEERING_VERIFICATION.pdf');
const pdfPathRoot = path.join(projectRoot, 'STUDYSPOT_FINAL_INDEPENDENT_ENGINEERING_VERIFICATION.pdf');

const mdContent = fs.readFileSync(mdPath, 'utf8');

function formatInline(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function mdToHtml(md) {
  const lines = md.split('\n');
  let html = [];
  let inCodeBlock = false;
  let codeBuffer = [];
  let inTable = false;
  let tableHeaderParsed = false;
  let inList = false;
  let listType = 'ul';

  function closeList() {
    if (inList) {
      html.push(listType === 'ul' ? '</ul>' : '</ol>');
      inList = false;
    }
  }

  function closeTable() {
    if (inTable) {
      html.push('</tbody></table></div>');
      inTable = false;
      tableHeaderParsed = false;
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        closeList();
        closeTable();
        html.push('<pre class="code-block"><code>' +
          codeBuffer.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
          '</code></pre>');
        inCodeBlock = false;
        codeBuffer = [];
      } else {
        closeList();
        closeTable();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(rawLine);
      continue;
    }

    if (/^---{1,}$/.test(trimmed)) {
      closeList();
      closeTable();
      html.push('<hr class="divider" />');
      continue;
    }

    if (trimmed.startsWith('# ')) {
      closeList();
      closeTable();
      html.push('<h1 class="doc-title">' + formatInline(trimmed.slice(2)) + '</h1>');
      continue;
    }
    if (trimmed.startsWith('## ')) {
      closeList();
      closeTable();
      html.push('<h2 class="section-title">' + formatInline(trimmed.slice(3)) + '</h2>');
      continue;
    }
    if (trimmed.startsWith('### ')) {
      closeList();
      closeTable();
      html.push('<h3 class="sub-title">' + formatInline(trimmed.slice(4)) + '</h3>');
      continue;
    }

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeList();
      if (/^\|[\s:-|]+\|$/.test(trimmed)) {
        tableHeaderParsed = true;
        continue;
      }

      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map(c => c.trim());

      if (!inTable) {
        inTable = true;
        tableHeaderParsed = false;
        html.push('<div class="table-wrapper"><table class="report-table"><thead><tr>');
        cells.forEach(c => html.push('<th>' + formatInline(c) + '</th>'));
        html.push('</tr></thead><tbody>');
      } else if (!tableHeaderParsed) {
        html.push('<tr>');
        cells.forEach(c => html.push('<th>' + formatInline(c) + '</th>'));
        html.push('</tr>');
      } else {
        html.push('<tr>');
        cells.forEach(c => {
          let content = formatInline(c).replace(/&lt;br&gt;/g, '<br/>');
          html.push('<td>' + content + '</td>');
        });
        html.push('</tr>');
      }
      continue;
    } else {
      closeTable();
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (!inList || listType !== 'ul') {
        closeList();
        inList = true;
        listType = 'ul';
        html.push('<ul class="report-list">');
      }
      html.push('<li>' + formatInline(trimmed.slice(2)) + '</li>');
      continue;
    }

    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      if (!inList || listType !== 'ol') {
        closeList();
        inList = true;
        listType = 'ol';
        html.push('<ol class="report-list-numbered">');
      }
      html.push('<li>' + formatInline(numMatch[2]) + '</li>');
      continue;
    }

    closeList();

    if (!trimmed) {
      continue;
    }

    html.push('<p class="report-p">' + formatInline(trimmed) + '</p>');
  }

  closeList();
  closeTable();

  return html.join('\n');
}

const bodyHtml = mdToHtml(mdContent);

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>STUDYSPOT — FINAL INDEPENDENT ENGINEERING VERIFICATION & QUALITY CERTIFICATION</title>
<style>
  @page {
    size: A4;
    margin: 14mm 14mm 16mm 14mm;
  }
  * { box-sizing: border-box; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.55;
    font-size: 10pt;
    margin: 0;
    padding: 0;
  }
  .doc-title {
    font-size: 17pt;
    font-weight: 800;
    color: #0f172a;
    border-bottom: 2.5px solid #0f172a;
    padding-bottom: 6px;
    margin-top: 0;
    margin-bottom: 10px;
    letter-spacing: -0.02em;
  }
  .section-title {
    font-size: 12pt;
    font-weight: 700;
    color: #0f172a;
    border-bottom: 1.5px solid #cbd5e1;
    padding-bottom: 4px;
    margin-top: 16px;
    margin-bottom: 8px;
    page-break-after: avoid;
  }
  .sub-title {
    font-size: 10.5pt;
    font-weight: 600;
    color: #334155;
    margin-top: 10px;
    margin-bottom: 4px;
    page-break-after: avoid;
  }
  .report-p {
    margin: 5px 0;
    color: #334155;
  }
  .divider {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 12px 0;
  }
  .code-block {
    background: #0f172a;
    color: #f8fafc;
    padding: 10px 12px;
    border-radius: 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 8pt;
    overflow-x: auto;
    line-height: 1.4;
    margin: 8px 0;
    page-break-inside: avoid;
  }
  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 8.5pt;
    background: #f1f5f9;
    color: #0f172a;
    padding: 1px 4px;
    border-radius: 4px;
    border: 1px solid #e2e8f0;
  }
  .code-block code {
    background: transparent;
    border: none;
    padding: 0;
    color: inherit;
  }
  .table-wrapper {
    margin: 8px 0;
    overflow-x: auto;
    page-break-inside: avoid;
  }
  .report-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8pt;
    margin: 4px 0;
  }
  .report-table th, .report-table td {
    border: 1px solid #cbd5e1;
    padding: 5px 7px;
    text-align: left;
    vertical-align: top;
  }
  .report-table th {
    background: #f8fafc;
    font-weight: 700;
    color: #0f172a;
  }
  .report-table tr:nth-child(even) td {
    background: #fcfdfe;
  }
  .report-list, .report-list-numbered {
    margin: 4px 0 6px 16px;
    padding: 0;
    color: #334155;
  }
  .report-list li, .report-list-numbered li {
    margin-bottom: 2px;
  }
  strong {
    color: #0f172a;
  }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

fs.writeFileSync(htmlPath, fullHtml, 'utf8');
console.log('HTML generated successfully at:', htmlPath);

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

let success = false;
const attempts = [
  `"${edgePath}" --headless --disable-gpu --no-sandbox --no-pdf-header-footer --print-to-pdf="${pdfPathAudit}" "${htmlPath}"`,
  `"${chromePath}" --headless --disable-gpu --no-sandbox --no-pdf-header-footer --print-to-pdf="${pdfPathAudit}" "${htmlPath}"`
];

for (const cmd of attempts) {
  try {
    console.log('Running:', cmd);
    execSync(cmd, { stdio: 'inherit' });
    if (fs.existsSync(pdfPathAudit) && fs.statSync(pdfPathAudit).size > 0) {
      success = true;
      break;
    }
  } catch (e) {
    console.warn('Attempt failed, trying next...');
  }
}

if (fs.existsSync(pdfPathAudit)) {
  fs.copyFileSync(pdfPathAudit, pdfPathRoot);
  const size = fs.statSync(pdfPathAudit).size;
  console.log('PDF generated successfully!');
  console.log('Audit folder PDF:', pdfPathAudit, `(${size} bytes)`);
  console.log('Root folder PDF:', pdfPathRoot);
} else {
  console.error('PDF generation failed: output file not found.');
  process.exit(1);
}
