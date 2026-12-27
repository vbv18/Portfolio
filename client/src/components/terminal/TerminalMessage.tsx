import { Fragment, memo, useMemo, useState, type ReactNode } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalMessageProps {
  content: string;
  className?: string;
}

/** Renders the Markdown subset that the terminal prompt asks the model for. */
export const TerminalMessage = memo(function TerminalMessage({
  content,
  className,
}: TerminalMessageProps) {
  const blocks = useMemo(() => parseBlocks(content), [content]);

  return (
    <div
      className={cn(
        "space-y-3 font-body text-[13.5px] leading-relaxed text-ink/90 [overflow-wrap:anywhere]",
        className,
      )}
    >
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
});

interface ListItem {
  text: string;
  children: List[];
}

interface List {
  type: "list";
  ordered: boolean;
  start: number;
  items: ListItem[];
}

type Block =
  | { type: "code"; text: string; language: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; lines: string[] }
  | { type: "quote"; lines: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "rule" }
  | List;

const HEADING = /^\s*#{1,6}\s+(.+?)\s*#*$/;
const LIST_ITEM = /^(\s*)([-*•+]|\d+[.)])\s+(.*)$/;
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const QUOTE = /^\s*>\s?/;
const FENCE = /^\s*```/;
const TABLE_DIVIDER = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;

const isTableStart = (lines: string[], i: number) =>
  lines[i].includes("|") &&
  (lines[i + 1] ?? "").includes("|") &&
  TABLE_DIVIDER.test(lines[i + 1]);

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());

function parseBlocks(raw: string): Block[] {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  const startsBlock = (n: number) =>
    FENCE.test(lines[n]) ||
    HEADING.test(lines[n]) ||
    RULE.test(lines[n]) ||
    QUOTE.test(lines[n]) ||
    LIST_ITEM.test(lines[n]) ||
    isTableStart(lines, n);

  while (i < lines.length) {
    const line = lines[i];
    const heading = line.match(HEADING);

    if (!line.trim()) {
      i++;
    } else if (FENCE.test(line)) {
      const language = line.trim().slice(3).trim() || "text";
      const body: string[] = [];
      i++;
      while (i < lines.length && !FENCE.test(lines[i])) body.push(lines[i++]);
      i++; // closing fence
      blocks.push({ type: "code", text: body.join("\n"), language });
    } else if (heading) {
      blocks.push({ type: "heading", text: heading[1] });
      i++;
    } else if (RULE.test(line)) {
      blocks.push({ type: "rule" });
      i++;
    } else if (QUOTE.test(line)) {
      const body: string[] = [];
      while (i < lines.length && QUOTE.test(lines[i])) {
        body.push(lines[i++].replace(QUOTE, ""));
      }
      blocks.push({ type: "quote", lines: body });
    } else if (isTableStart(lines, i)) {
      const head = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].includes("|")) {
        rows.push(splitRow(lines[i++]));
      }
      blocks.push({ type: "table", head, rows });
    } else if (LIST_ITEM.test(line)) {
      const [list, next] = parseList(lines, i);
      blocks.push(list);
      i = next;
    } else {
      const body = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !startsBlock(i)) {
        body.push(lines[i++]);
      }
      blocks.push({ type: "paragraph", lines: body });
    }
  }

  return blocks;
}

/** Reads one list, with deeper-indented lists as children of their item. */
function parseList(lines: string[], from: number): [List, number] {
  const first = lines[from].match(LIST_ITEM)!;
  const indent = first[1].length;
  const ordered = /\d/.test(first[2]);
  const list: List = {
    type: "list",
    ordered,
    start: ordered ? parseInt(first[2], 10) : 1,
    items: [],
  };
  let i = from;

  while (i < lines.length) {
    // A blank line only continues the list if another item follows it.
    let next = i;
    while (next < lines.length && !lines[next].trim()) next++;
    if (next >= lines.length) break;

    const line = lines[next];
    const match = line.match(LIST_ITEM);
    const last = list.items.at(-1);

    if (match) {
      const depth = match[1].length;
      if (last && depth > indent + 1) {
        const [child, after] = parseList(lines, next);
        last.children.push(child);
        i = after;
        continue;
      }
      if (depth < indent || /\d/.test(match[2]) !== ordered) break;
      list.items.push({ text: match[3], children: [] });
      i = next + 1;
    } else if (last && next === i && /^\s{2,}\S/.test(line)) {
      last.text += ` ${line.trim()}`;
      i++;
    } else {
      break;
    }
  }

  return [list, i];
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "code":
      return <CodeBlock language={block.language} code={block.text} />;
    case "heading":
      return (
        <h3 className="pt-1 font-display text-[15px] font-semibold text-ink">
          {renderInline(block.text)}
        </h3>
      );
    case "rule":
      return <hr className="border-border" />;
    case "quote":
      return (
        <blockquote className="border-l-2 border-accent/60 pl-3 text-muted">
          <Lines lines={block.lines} />
        </blockquote>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-sm border border-border [overflow-wrap:normal]">
          <table className="w-full text-left text-[12.5px]">
            <thead className="bg-surface-2 text-ink">
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="px-3 py-2 font-semibold">
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-border align-top">
                  {block.head.map((_, j) => (
                    <td key={j} className="px-3 py-2">
                      {renderInline(row[j] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "list":
      return <ListView list={block} />;
    case "paragraph":
      return (
        <p>
          <Lines lines={block.lines} />
        </p>
      );
  }
}

function ListView({ list }: { list: List }) {
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag
      start={list.ordered ? list.start : undefined}
      className={cn(
        "space-y-1.5 pl-5",
        list.ordered
          ? "list-decimal marker:font-mono marker:text-xs marker:text-circuit"
          : "list-disc marker:text-accent",
      )}
    >
      {list.items.map((item, i) => (
        <li key={i} className="pl-0.5">
          {renderInline(item.text)}
          {item.children.map((child, j) => (
            <div key={j} className="mt-1.5">
              <ListView list={child} />
            </div>
          ))}
        </li>
      ))}
    </Tag>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {renderInline(line.trim())}
    </Fragment>
  ));
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="my-2 overflow-hidden rounded-md border border-border bg-surface-2/60 text-xs">
      <div className="flex items-center justify-between border-b border-border/80 bg-surface-2 px-3 py-1.5 text-[11px] text-muted">
        <span className="font-mono uppercase tracking-wider">
          {language || "code"}
        </span>
        <button
          onClick={handleCopy}
          type="button"
          aria-label="Copy code to clipboard"
          className="flex items-center gap-1 text-muted transition-colors hover:text-ink cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={12} className="text-circuit" />
              <span className="text-circuit">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-relaxed text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// In order: `code`, **bold**, [title](url), *italic*, _italic_, bare URL.
const INLINE =
  /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\w*])\*([^*\s](?:[^*]*[^*\s])?)\*(?![\w*])|(?<!\w)_([^_\s](?:[^_]*[^_\s])?)_(?!\w)|(https?:\/\/[^\s<>()*`]*[^\s<>()*`.,;:!?'"])/g;

function renderInline(text: string, insideLink = false): ReactNode[] {
  const nodes: ReactNode[] = [];
  let end = 0;

  for (const match of text.matchAll(INLINE)) {
    const [token, code, bold, title, href, star, underscore, url] = match;
    const key = match.index;
    const italic = star ?? underscore;
    if (key > end) nodes.push(text.slice(end, key));
    end = key + token.length;

    if (code) {
      nodes.push(
        <code
          key={key}
          className="rounded-sm bg-surface-2 px-1 py-0.5 font-mono text-[12px] text-ink"
        >
          {code}
        </code>,
      );
    } else if (bold) {
      nodes.push(
        <strong key={key} className="font-semibold text-ink">
          {renderInline(bold, insideLink)}
        </strong>,
      );
    } else if (italic) {
      nodes.push(<em key={key}>{renderInline(italic, insideLink)}</em>);
    } else if (title && href) {
      nodes.push(
        <SafeLink key={key} href={href}>
          {renderInline(title, true)}
        </SafeLink>,
      );
    } else if (url) {
      nodes.push(
        insideLink ? (
          url
        ) : (
          <SafeLink key={key} href={url}>
            {url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}
          </SafeLink>
        ),
      );
    }
  }

  if (end < text.length) nodes.push(text.slice(end));
  return nodes;
}

function SafeLink({ href, children }: { href: string; children: ReactNode }) {
  // Model output is untrusted: block javascript:/data: URLs.
  if (!/^(https?:\/\/|mailto:|\/)/i.test(href)) return children;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-circuit underline decoration-circuit/40 underline-offset-2 transition-colors hover:text-circuit/80"
    >
      {children}
      <ExternalLink size={11} className="ml-1 inline align-baseline" />
    </a>
  );
}
