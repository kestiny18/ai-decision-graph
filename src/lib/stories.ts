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
const addedAt = z.iso.datetime({ precision: 0 });
const storySchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().trim().min(1),
  maker: z.string().trim().min(1),
  recommenderEmail: z.email().optional(),
  date: z.iso.date(),
  category: z.enum(Object.keys(categories) as [keyof typeof categories, ...(keyof typeof categories)[]]),
  summary: z.string().trim().min(1),
  source: webUrl,
}).and(z.discriminatedUnion('status', [
  z.object({ status: z.literal('draft'), addedAt: addedAt.optional() }),
  z.object({ status: z.literal('published'), addedAt }),
]));

const stories = z.array(storySchema).parse(entries);
if (new Set(stories.map(story => story.id)).size !== stories.length) {
  throw new Error('Each story file needs a unique, permanent ID.');
}
export const visibleStories = stories
  .filter(story => story.status === 'published')
  .sort((a, b) => b.addedAt.localeCompare(a.addedAt)
    || b.date.localeCompare(a.date)
    || a.id.localeCompare(b.id));
export const visibleCategories = Object.entries(categories)
  .filter(([key]) => visibleStories.some(story => story.category === key));

export const formatDate = (date: string) => new Intl.DateTimeFormat('en-GB', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date + 'T00:00:00Z'));
