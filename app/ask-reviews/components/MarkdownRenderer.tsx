'use client';

import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const renderMarkdown = (text: string) => {
    // Split by lines to handle different markdown elements
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i].trim();

      // Empty line
      if (!line) {
        elements.push(<br key={i} />);
        i++;
        continue;
      }

      // Headers
      if (line.startsWith('###')) {
        elements.push(
          <h3 key={i} className="text-lg font-semibold text-foreground mt-4 mb-2">
            {processInlineMarkdown(line.replace('###', '').trim())}
          </h3>
        );
        i++;
        continue;
      }

      if (line.startsWith('##')) {
        elements.push(
          <h2 key={i} className="text-xl font-semibold text-foreground mt-4 mb-2">
            {processInlineMarkdown(line.replace('##', '').trim())}
          </h2>
        );
        i++;
        continue;
      }

      if (line.startsWith('#')) {
        elements.push(
          <h1 key={i} className="text-2xl font-bold text-foreground mt-4 mb-2">
            {processInlineMarkdown(line.replace('#', '').trim())}
          </h1>
        );
        i++;
        continue;
      }

      // Unordered list
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const listItems: React.ReactNode[] = [];
        let listKey = i;
        
        while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
          const listItem = lines[i].trim().replace(/^[-*]\s+/, '');
          listItems.push(
            <li key={i} className="mb-1">
              {processInlineMarkdown(listItem)}
            </li>
          );
          i++;
        }
        
        elements.push(
          <ul key={listKey} className="list-disc list-inside text-foreground mb-4 ml-4 space-y-1">
            {listItems}
          </ul>
        );
        continue;
      }

      // Ordered list
      if (/^\d+\.\s/.test(line)) {
        const listItems: React.ReactNode[] = [];
        let listKey = i;
        
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          const listItem = lines[i].trim().replace(/^\d+\.\s+/, '');
          listItems.push(
            <li key={i} className="mb-1">
              {processInlineMarkdown(listItem)}
            </li>
          );
          i++;
        }
        
        elements.push(
          <ol key={listKey} className="list-decimal list-inside text-foreground mb-4 ml-4 space-y-1">
            {listItems}
          </ol>
        );
        continue;
      }

      // Table detection (simplified)
      if (line.includes('|')) {
        const tableRows: string[] = [];
        let tableKey = i;
        
        while (i < lines.length && lines[i].includes('|')) {
          tableRows.push(lines[i]);
          i++;
        }
        
        if (tableRows.length > 0) {
          elements.push(renderTable(tableRows, tableKey));
          continue;
        }
      }

      // Code block
      if (line.startsWith('```')) {
        const codeLines: string[] = [];
        i++; // Skip opening ```
        
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // Skip closing ```
        
        elements.push(
          <pre key={i} className="bg-muted p-4 rounded-lg text-sm text-foreground font-mono overflow-x-auto mb-4">
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        continue;
      }

      // Inline code
      if (line.startsWith('`') && line.endsWith('`') && line.length > 2) {
        elements.push(
          <code key={i} className="bg-muted px-2 py-1 rounded text-sm text-foreground font-mono">
            {line.slice(1, -1)}
          </code>
        );
        i++;
        continue;
      }

      // Blockquote
      if (line.startsWith('>')) {
        elements.push(
          <blockquote key={i} className="border-l-4 border-primary pl-4 py-2 text-muted-foreground italic mb-4">
            {processInlineMarkdown(line.replace('>', '').trim())}
          </blockquote>
        );
        i++;
        continue;
      }

      // Regular paragraph
      elements.push(
        <p key={i} className="text-foreground mb-4 leading-relaxed">
          {processInlineMarkdown(line)}
        </p>
      );
      i++;
    }

    return elements;
  };

  const processInlineMarkdown = (text: string): React.ReactNode => {
    // Bold text **text**
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>');
    
    // Italic text *text*
    text = text.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');
    
    // Inline code `code`
    text = text.replace(/`(.+?)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">$1</code>');
    
    return <span dangerouslySetInnerHTML={{ __html: text }} />;
  };

  const renderTable = (rows: string[], key: number) => {
    const processedRows = rows.filter(row => row.trim() && !row.match(/^\|[\s\-\|]+\|$/));
    
    if (processedRows.length === 0) return null;

    const headerRow = processedRows[0];
    const dataRows = processedRows.slice(1);

    const headers = headerRow.split('|').map(h => h.trim()).filter(h => h);
    
    return (
      <div key={key} className="overflow-x-auto mb-4">
        <table className="min-w-full border border-border rounded-lg overflow-hidden">
          <thead className="bg-muted">
            <tr>
              {headers.map((header, index) => (
                <th key={index} className="px-4 py-3 text-left text-sm font-semibold text-foreground border-b border-border">
                  {processInlineMarkdown(header)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataRows.map((row, rowIndex) => {
              const cells = row.split('|').map(c => c.trim()).filter(c => c);
              return (
                <tr key={rowIndex} className="border-b border-border hover:bg-muted/30">
                  {cells.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 text-sm text-foreground">
                      {processInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return <div className="prose prose-sm max-w-none">{renderMarkdown(content)}</div>;
}