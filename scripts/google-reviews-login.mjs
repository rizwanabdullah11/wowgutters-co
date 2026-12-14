/**
 * Dec 14 2026: run ONCE on your own computer to let the review sync read your Google reviews.
 *   node scripts/google-reviews-login.mjs <path to the client_secret_....json you downloaded>
 * Opens a Google login, then saves the 4 values the sync needs to .env.google-reviews
 * (ignored by git). Copy them to GitHub → Settings → Secrets → Actions. See README.md.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import { createInterface } from 'node:readline/promises';

const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.error('Use: node scripts/google-reviews-login.mjs "C:/path/to/client_secret.json"');
  process.exit(1);
}
const client = JSON.parse(fs.readFileSync(file, 'utf8')).installed;
if (!client) {
  console.error('That file is not for a "Desktop app" client. Create an OAuth client of type Desktop app.');
  process.exit(1);
}

const state = crypto.randomBytes(16).toString('hex');
const verifier = crypto.randomBytes(48).toString('base64url');
const server = http.createServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const redirect = `http://127.0.0.1:${server.address().port}`;

const url = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
  client_id: client.client_id,
  redirect_uri: redirect,
  response_type: 'code',
  // business.manage = read the reviews; datastore = save them in Firebase.
  scope: 'https://www.googleapis.com/auth/business.manage https://www.googleapis.com/auth/datastore',
  access_type: 'offline',
  prompt: 'consent',
  state,
  code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'),
  code_challenge_method: 'S256',
})}`;
console.log('\nOpen this link and log in with the Google account that owns the WOW Gutters Business Profile:\n');
console.log(url, '\n');

const code = await new Promise((resolve, reject) => {
  server.on('request', (req, res) => {
    const q = new URL(req.url, redirect).searchParams;
    if (q.get('state') !== state) return res.writeHead(404).end();
    res.setHeader('Connection', 'close');
    res.end(q.get('code') ? 'Done. You can close this tab and go back to the terminal.' : 'Login was cancelled.');
    if (q.get('code')) resolve(q.get('code'));
    else reject(new Error(`Login failed: ${q.get('error')}`));
  });
});
server.close();

async function json(label, target, options) {
  const res = await fetch(target, options);
  const body = await res.json();
  if (!res.ok) throw new Error(`${label} failed (${res.status}): ${body.error?.message ?? body.error_description ?? ''}`);
  return body;
}

const token = await json('Login', 'https://oauth2.googleapis.com/token', {
  method: 'POST',
  body: new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    client_id: client.client_id,
    client_secret: client.client_secret,
    redirect_uri: redirect,
    code_verifier: verifier,
  }),
});
for (const scope of ['business.manage', 'datastore']) {
  if (!token.scope?.includes(scope)) throw new Error('Tick BOTH permission boxes on the Google login page, then run this again.');
}

const headers = { Authorization: `Bearer ${token.access_token}` };
const locations = [];
const { accounts = [] } = await json('Account list', 'https://mybusinessaccountmanagement.googleapis.com/v1/accounts', { headers });
for (const account of accounts) {
  let pageToken = '';
  do {
    const q = new URLSearchParams({ readMask: 'name,title', pageSize: '100', ...(pageToken && { pageToken }) });
    const page = await json('Business list', `https://mybusinessbusinessinformation.googleapis.com/v1/${account.name}/locations?${q}`, { headers });
    locations.push(...(page.locations ?? []));
    pageToken = page.nextPageToken ?? '';
  } while (pageToken);
}
const unique = [...new Map(locations.map((l) => [l.name, l])).values()];
if (unique.length === 0) throw new Error('This Google account has no Business Profile. Log in with the owner account.');
let chosen = unique[0];
if (unique.length > 1) {
  unique.forEach((l, i) => console.log(`${i + 1}. ${l.title}`));
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  chosen = unique[Number(await rl.question('Number of the WOW Gutters Ltd profile: ')) - 1];
  rl.close();
  if (!chosen) throw new Error('Not a number from the list.');
}

fs.writeFileSync(
  '.env.google-reviews',
  [
    `GOOGLE_OAUTH_CLIENT_ID=${client.client_id}`,
    `GOOGLE_OAUTH_CLIENT_SECRET=${client.client_secret}`,
    `GOOGLE_OAUTH_REFRESH_TOKEN=${token.refresh_token}`,
    `GOOGLE_LOCATION_ID=${chosen.name.replace('locations/', '')}`,
    '',
  ].join('\n'),
  { mode: 0o600 },
);
console.log(`\nConnected to: ${chosen.title}`);
console.log('Saved .env.google-reviews. Keep it private.');
console.log('Next: node scripts/sync-google-reviews.mjs --dry-run');
