// Dependencies for the API route (src/app.js). Production on Netlify: Netlify Blobs, and extended
// research runs in the background function. Local development: in-memory store, jobs in-process,
// and sign-in links shown on screen. STORE=memory|blobs overrides the choice.
import { buildDeps } from '../src/runtime.js';
import { blobStore, memoryStore } from '../src/store.js';
import { runJob } from '../src/research/jobs.mjs';

const useBlobs = process.env.STORE ? process.env.STORE === 'blobs' : process.env.NODE_ENV === 'production';

async function netlifyStartJob(jobId, origin) {
  const res = await fetch(`${origin}/.netlify/functions/research-background`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jobId }),
  });
  if (res.status !== 202 && !res.ok) throw new Error(`background start ${res.status}`);
}

async function create() {
  if (useBlobs) return { ...buildDeps(process.env), store: await blobStore('ecl'), startJob: netlifyStartJob };
  const deps = { ...buildDeps({ DEV_LOGIN_LINKS: '1', ...process.env }), store: memoryStore() };
  deps.startJob = async (jobId) => {
    runJob(jobId, { store: deps.store, env: deps.env }).catch((e) => console.error('job failed', e));
  };
  return deps;
}

// One instance per server process (kept on globalThis so dev reloads keep the in-memory data).
export function getDeps() {
  globalThis.__eclightDeps ??= create().catch((e) => { globalThis.__eclightDeps = undefined; throw e; });
  return globalThis.__eclightDeps;
}

export function clientIp(request) {
  const h = request.headers;
  return h.get('x-nf-client-connection-ip') || h.get('x-forwarded-for')?.split(',')[0].trim() || h.get('x-real-ip') || 'local';
}
