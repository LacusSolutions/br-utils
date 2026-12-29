import { type APIRoute } from 'astro';

import { buildLlmsFull, loadLlmDocs } from '../utils/llms';

export const GET: APIRoute = async () => {
  const docs = await loadLlmDocs();

  return new Response(buildLlmsFull(docs), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
