// The whole API (/api/*) is one handler: src/app.js, the same code the tests cover.
import { handle } from '../../../src/app.js';
import { clientIp, getDeps } from '../../../lib/api-deps.js';

export const dynamic = 'force-dynamic';

async function api(request) {
  const deps = await getDeps();
  return handle(request, { ...deps, ip: clientIp(request) });
}

export { api as GET, api as POST, api as PUT, api as PATCH, api as DELETE };
