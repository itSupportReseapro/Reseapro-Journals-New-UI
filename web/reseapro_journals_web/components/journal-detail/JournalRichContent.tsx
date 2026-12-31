import styles from "./journal-detail.module.css";

function stripDuplicateOpeningHeading(html: string, title?: string) {
  const normalizedTitle = title?.replace(/\s+/g, " ").trim();
  if (!normalizedTitle) return html;

  const paragraphPattern = /^\s*<p\b[^>]*>([\s\S]*?)<\/p\s*>/i;
  const headingPattern = /^\s*<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1\s*>/i;
  const paragraphMatch = html.match(paragraphPattern);
  const headingMatch = paragraphMatch ? undefined : html.match(headingPattern);
  const openingBlock = paragraphMatch?.[1] ?? headingMatch?.[2];
  if (openingBlock === undefined) return html;

  const headingText = openingBlock
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();

  return headingText.toLocaleLowerCase() === normalizedTitle.toLocaleLowerCase()
    ? html.replace(paragraphMatch ? paragraphPattern : headingPattern, "")
    : html;
}

function wrapTables(html: string) {
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table\s*>/gi, (table) =>
    `<div class="journalTableScroll">${table}</div>`,
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function plainTextToHtml(text: string) {
  return text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split("\n").filter((line) => line.trim());
      if (!lines.length) return "";

      const [firstLine, ...remainingLines] = lines;
      const heading = firstLine.match(/^\s*(\d+)\.\s+(.+)$/);
      const headingHtml = heading
        ? `<h3>${escapeHtml(heading[1])}. ${escapeHtml(heading[2])}</h3>`
        : "";
      const bodyLines = heading ? remainingLines : lines;
      const bodyHtml = bodyLines.length
        ? `<p>${bodyLines.map(escapeHtml).join("<br />")}</p>`
        : "";

      return headingHtml + bodyHtml;
    })
    .join("");
}

function normalizeRichContent(content: string) {
  return /<\/?[a-z][^>]*>/i.test(content) ? content : plainTextToHtml(content);
}

export default function JournalRichContent({
  html,
  title,
  className = "",
}: {
  html: string;
  title?: string;
  className?: string;
}) {
  const content = wrapTables(stripDuplicateOpeningHeading(normalizeRichContent(html), title));

  return (
    <div
      className={`${styles.richHtml} ${styles.policyHtml} ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
