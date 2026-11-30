import { XMLParser } from "fast-xml-parser";

export type Philosophy = {
  id: string;
  title: string;
  description: string;
  date: string;
  content: string;
};

type FeedItem = {
  guid: string;
  title: string;
  description: string;
  pubDate: string;
  "content:encoded"?: string;
};

function formatDate(pubDate: string) {
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return pubDate;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function removeElementsByClass(html: string, className: string) {
  const needle = `class="${className}"`;
  let result = html;

  while (true) {
    const classIdx = result.indexOf(needle);
    if (classIdx === -1) break;

    const start = result.lastIndexOf("<div", classIdx);
    if (start === -1) break;

    let depth = 0;
    let i = start;
    let end = -1;

    while (i < result.length) {
      if (result.startsWith("<div", i)) {
        depth += 1;
        i += 4;
        continue;
      }
      if (result.startsWith("</div>", i)) {
        depth -= 1;
        i += 6;
        if (depth === 0) {
          end = i;
          break;
        }
        continue;
      }
      i += 1;
    }

    if (end === -1) break;
    result = result.slice(0, start) + result.slice(end);
  }

  return result;
}

function stripPoetryEditorLabels(html: string) {
  return html.replace(/<label class="hide-text"[^>]*>[\s\S]*?<\/label>/gi, "");
}

function cleanPostHtml(html: string) {
  const withoutWidgets = [
    "subscription-widget-wrap-editor",
    "subscription-widget-wrap",
    "image-link-expand",
  ].reduce(removeElementsByClass, html);

  return stripPoetryEditorLabels(withoutWidgets);
}

export async function getPosts(): Promise<Philosophy[] | undefined> {
  const res = await fetch("https://emmanuel0112.substack.com/feed", {
    next: {
      revalidate: 3600,
    },
  });
  const xml = await res.text();
  const parser = new XMLParser({
    isArray: (name) => name === "item"
  });
  const data = parser.parse(xml);
  const posts = data.rss?.channel?.item as FeedItem[] | undefined;

  return posts?.map((post) => ({
    id: new URL(post.guid).pathname.split("/").filter(Boolean).pop()!,
    title: post.title,
    description: post.description,
    date: formatDate(post.pubDate),
    content: cleanPostHtml(post["content:encoded"] ?? ""),
  }));
}

export async function getPost(id: string) {
  const posts = await getPosts();
  return posts?.find((post) => post.id === id);
}
