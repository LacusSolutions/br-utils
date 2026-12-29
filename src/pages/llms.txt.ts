import { type APIRoute } from 'astro';

import { buildLlmsIndex, loadLlmDocs } from '../utils/llms';

export const GET: APIRoute = async () => {
  const docs = await loadLlmDocs();

  return new Response(buildLlmsIndex(docs), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
