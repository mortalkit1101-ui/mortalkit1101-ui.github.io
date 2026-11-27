'use strict';

// Keep this article's four-column file lists readable on narrow screens.
// The editable Obsidian note remains a native Markdown table.
hexo.extend.filter.register('after_render:html', function readableFreeRTOSFileTables(html) {
  const title = /<h1\b[^>]*class="[^"]*\bpost-title\b[^"]*"[^>]*>02 内核的文件结构和配置文件<\/h1>/;
  if (!title.test(html)) return html;

  const style = `<style id="freertos-file-table-layout">
#article-container .table-wrap:has(table th:nth-child(4)) {
  overflow-x: auto;
}
#article-container .table-wrap table:has(th:nth-child(4)) {
  min-width: 700px;
}
</style>`;
  return html.replace('</head>', `${style}</head>`);
});
