export const siteName = 'AI Decision Graph';
export const repositoryUrl = 'https://github.com/kestiny18/ai-decision-graph';
export const description = 'A collection of first-hand stories about people making, learning and solving everyday problems with AI.';
export const editorEmail = 'kestiny.me@gmail.com';
const form = import.meta.env.PUBLIC_STORY_FORM_URL?.trim() || 'https://tally.so/r/Arv8Qe';
if (!/^https:\/\//i.test(form)) {
  throw new Error('PUBLIC_STORY_FORM_URL must be a full HTTPS form link.');
}
export const suggestUrl = new URL(form).href;
