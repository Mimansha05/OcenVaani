import { useState } from "react";

interface FormattedMessageProps {
  content: string;
  sql?: string;
  results?: any[];
}

export default function FormattedMessage({ content, sql, results }: FormattedMessageProps) {
  const [showSql, setShowSql] = useState(false);
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="space-y-3">
      {/* Main Content */}
      <div className="prose prose-invert max-w-none">
        <div className="whitespace-pre-wrap text-slate-200 leading-relaxed">
          {content}
        </div>
      </div>

      {/* SQL Query Section */}
      {sql && (
        <div className="border border-slate-600 rounded-lg bg-slate-900/50">
          <button
            onClick={() => setShowSql(!showSql)}
            className="w-full p-3 text-left flex items-center justify-between hover:bg-slate-800/50 transition-colors rounded-lg"
          >
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">SQL</span>
              <span className="text-sm text-slate-300">View query</span>
            </div>
            <span className={`text-slate-400 transform transition-transform ${showSql ? 'rotate-180' : ''}`}>
              ↓
            </span>
          </button>
          
          {showSql && (
            <div className="border-t border-slate-600 p-3">
              <pre className="text-xs bg-slate-800 p-3 rounded border text-green-400 overflow-x-auto">
                <code>{sql}</code>
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Results Section */}
      {results && results.length > 0 && (
        <div className="border border-slate-600 rounded-lg bg-slate-900/50">
          <button
            onClick={() => setShowResults(!showResults)}
            className="w-full p-3 text-left flex items-center justify-between hover:bg-slate-800/50 transition-colors rounded-lg"
          >
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">DATA</span>
              <span className="text-sm text-slate-300">{results.length} records</span>
            </div>
            <span className={`text-slate-400 transform transition-transform ${showResults ? 'rotate-180' : ''}`}>
              ↓
            </span>
          </button>
          
          {showResults && (
            <div className="border-t border-slate-600 p-3 max-h-64 overflow-auto">
              <div className="space-y-2">
                {results.slice(0, 10).map((row, index) => (
                  <div key={index} className="text-xs bg-slate-800 p-2 rounded border">
                    <pre className="text-slate-300 overflow-x-auto whitespace-pre-wrap">
                      {JSON.stringify(row, null, 2)}
                    </pre>
                  </div>
                ))}
                {results.length > 10 && (
                  <div className="text-xs text-slate-400 italic">
                    ... and {results.length - 10} more records
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}