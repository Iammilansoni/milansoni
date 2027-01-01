import { toast } from "sonner";
import { useState, useRef, useCallback, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

const LANGUAGE_LABELS: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TypeScript",
  js: "JavaScript",
  jsx: "JavaScript",
  py: "Python",
  python: "Python",
  sql: "SQL",
  css: "CSS",
  html: "HTML",
  json: "JSON",
  yaml: "YAML",
  bash: "Bash",
  sh: "Shell",
  dockerfile: "Dockerfile",
  go: "Go",
  rs: "Rust",
  java: "Java",
  cpp: "C++",
  c: "C",
};

export function CodeBlock({
  children,
  className,
  ...props
}: {
  children: ReactNode;
  className?: string;
}) {
  const block = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const language = className?.match(/language-([\w-]+)/)?.[1] || "text";
  const label = LANGUAGE_LABELS[language] || language.toUpperCase();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(block.current?.textContent || "");
    } catch {
      toast.error("Select the code to copy it manually.");
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <div className="relative group my-8 rounded-xl border border-hairline overflow-hidden bg-[#0d0d12]">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-hairline/50 bg-[#192533]">
        <span className="text-xs font-mono uppercase tracking-widest text-slate-200">{label}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs font-mono text-slate-200 hover:text-white transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-green-400" />
              <span className="text-green-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className=" transition-opacity">Copy</span>
            </>
          )}
        </button>
      </div>
      {/* Code content */}
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed m-0 border-0 bg-transparent">
        <code ref={block} className={className} {...props}>
          {children}
        </code>
      </pre>
    </div>
  );
}
