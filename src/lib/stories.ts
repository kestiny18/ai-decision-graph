import { z } from 'astro/zod';

const entries = Object.values(import.meta.glob('../data/stories/*.json', {
  eager: true,
  import: 'default',
}));

export const categories = {
  everyday: 'Everyday life',
  creative: 'Creative work',
  research: 'Learning & research',
  work: 'At work',
  making: 'Making tools',
  business: 'Business',
} as const;

const webUrl = z.url({ protocol: /^https?$/ });
const storySchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  status: z.enum(['draft', 'published']),
  title: z.string().trim().min(1),
  maker: z.string().trim().min(1),
  recommenderEmail: z.email().optional(),
  date: z.iso.date(),
  category: z.enum(Object.keys(categories) as [keyof typeof categories, ...(keyof typeof categories)[]]),
  summary: z.string().trim().min(1),
  source: webUrl,
});

const stories = z.array(storySchema).parse(entries);
if (new Set(stories.map(story => story.id)).size !== stories.length) {
  throw new Error('Each story file needs a unique, permanent ID.');
}
export const visibleStories = stories
  .filter(story => story.status === 'published')
  .sort((a, b) => b.date.localeCompare(a.date));
export const visibleCategories = Object.entries(categories)
  .filter(([key]) => visibleStories.some(story => story.category === key));

export const formatDate = (date: string) => new Intl.DateTimeFormat('en-GB', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date + 'T00:00:00Z'));
