import { getCollection } from 'astro:content';
export const getPosts = async () => (await getCollection('blog', ({ data }) => !data.draft && data.date <= new Date())).sort((a,b) => b.data.date.valueOf() - a.data.date.valueOf());
export const formatDate = (date: Date) => date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
