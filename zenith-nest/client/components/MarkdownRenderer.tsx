import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="text-sm">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Headings
          h1: ({ children }) => (
            <h1 className="text-lg font-bold mb-3 text-ocean">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-base font-bold mb-2 text-sky">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-sm font-semibold mb-2 text-foreground">{children}</h3>
          ),
          
          // Paragraphs
          p: ({ children }) => (
            <p className="mb-2 leading-relaxed last:mb-0">{children}</p>
          ),
          
          // Strong/Bold text - Style for **Key Finding**: etc.
          strong: ({ children }) => (
            <strong className="font-bold text-ocean bg-ocean/10 px-2 py-1 rounded-md">{children}</strong>
          ),
          
          // Emphasis/Italic text
          em: ({ children }) => (
            <em className="italic text-sky">{children}</em>
          ),
          
          // Lists
          ul: ({ children }) => (
            <ul className="list-disc list-inside mb-3 space-y-1 ml-2 text-foreground">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside mb-3 space-y-1 ml-2 text-foreground">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="text-sm leading-relaxed">{children}</li>
          ),
          
          // Links
          a: ({ href, children }) => (
            <a 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sky hover:text-ocean underline transition-colors font-medium"
            >
              {children}
            </a>
          ),
          
          // Code
          code: ({ inline, children }) => {
            if (inline) {
              return (
                <code className="bg-slate-800/60 text-green-300 px-2 py-1 rounded text-xs font-mono border border-green-400/20">
                  {children}
                </code>
              );
            }
            return (
              <pre className="bg-slate-900/60 border border-white/20 rounded-lg p-3 overflow-x-auto my-3">
                <code className="text-green-300 text-xs font-mono">
                  {children}
                </code>
              </pre>
            );
          },
          
          // Blockquotes
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-ocean/60 pl-4 my-3 text-muted-foreground italic bg-ocean/5 py-2 rounded-r-lg">
              {children}
            </blockquote>
          ),
          
          // Tables
          table: ({ children }) => (
            <div className="overflow-x-auto my-3">
              <table className="min-w-full border border-white/10 rounded-lg overflow-hidden bg-slate-800/30">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-ocean/20 border-b border-white/10 px-3 py-2 text-left text-xs font-semibold text-ocean">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-white/5 px-3 py-2 text-xs">
              {children}
            </td>
          ),
          
          // Horizontal rules
          hr: () => (
            <hr className="border-white/30 my-4" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}