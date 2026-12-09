import { getPosts } from '../data/blog';
import { site } from '../data/site';
const escape = (text: string) => text.replace(/[<>&"']/g, char => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[char]!));
export async function GET() {
 const posts = await getPosts();
 const items = posts.map(({id,data}) => { const url = `${site.url}/blog/${id}/`; return `<item><title>${escape(data.title)}</title><description>${escape(data.description)}</description><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${data.date.toUTCString()}</pubDate><category>${escape(data.category)}</category></item>`; }).join('');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Kolpa Engine Blog</title><link>${site.url}/blog/</link><description>Kolpa Engine devlogs and updates.</description><language>en</language><atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
