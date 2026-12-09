# Blog authoring

Create a Markdown file in `src/content/blog/`. Its filename becomes `/blog/filename/`.

```yaml
---
title: Post title
description: A short, specific summary for search results and RSS.
date: 2026-12-08
updated: 2026-12-09
author: Gabriel Aplok
category: Devlog
draft: true
banner: ../../assets/media/editor_world.jpg
bannerAlt: Describe what the banner shows
---
```

`updated`, `author`, `category`, `draft`, and the banner fields are optional. Remove `draft: true` to publish. Future posts are excluded until a build runs after their date. Rebuild to publish edits to the static site.

Use Markdown headings starting at `##`, lists, links, fenced code, and images. Local images referenced from Markdown are processed by Astro. Write meaningful alt text. Banner images generate responsive WebP sizes automatically.

For video, place files in `public/media/` and use native HTML:

```html
<video controls preload="none" poster="/media/demo-poster.webp" width="1280" height="720">
  <source src="/media/demo.webm" type="video/webm" />
  <source src="/media/demo.mp4" type="video/mp4" />
  <track kind="captions" src="/media/demo.en.vtt" srclang="en" label="English" default />
  <a href="/media/demo.mp4">Download the video</a>
</video>
```

Keep media on the same domain under the site's existing content security policy. External video embeds require an explicit CSP change. RSS contains post summaries and links. Published posts enter the sitemap and include canonical URLs, social metadata, and BlogPosting structured data. Keep titles and descriptions accurate; search ranking is not guaranteed.
