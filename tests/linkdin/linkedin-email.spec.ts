


// import { test, chromium, type BrowserContext, type Page } from '@playwright/test';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import * as crypto from 'node:crypto';

// const TIME_ZONES = [
//     'UTC', 'Asia/Kolkata', 'Asia/Dubai', 'Asia/Singapore',
//     'Europe/London', 'Europe/Paris', 'America/New_York',
//     'America/Los_Angeles', 'Australia/Sydney'
// ] as const;

// const TIME_ZONE = 'Asia/Kolkata';
// const SEARCH_KEYWORDS = [
//     'Hiring QA Automation Tester',
//     'Send your CV QA Engineer',
//     'Immediate Joiner Automation Tester',
//     'Playwright Tester Hiring',
//     'Share your resume QA'
// ];

// // Choose one at run time:
// //   set LINKEDIN_TIME_FILTER=24h
// //   set LINKEDIN_TIME_FILTER=1w
// // PowerShell: $env:LINKEDIN_TIME_FILTER="1w"
// const TIME_FILTER = (process.env.LINKEDIN_TIME_FILTER || '24h').toLowerCase();
// const TIME_FILTER_OPTIONS = {
//     '24h': { hours: 24, label: 'Past 24 Hours' },
//     '1w': { hours: 7 * 24, label: 'Past Week' }
// } as const;

// type TimeFilter = keyof typeof TIME_FILTER_OPTIONS;

// if (!(TIME_FILTER in TIME_FILTER_OPTIONS)) {
//     throw new Error('LINKEDIN_TIME_FILTER must be either "24h" or "1w".');
// }

// const ACTIVE_TIME_FILTER = TIME_FILTER_OPTIONS[TIME_FILTER as TimeFilter];
// const RUN_CONTINUOUSLY = false;
// const HOURLY_INTERVAL_MS = 60 * 60 * 1000;
// const SCROLL_PIXELS = 700;
// const SCROLL_DELAY_MS = 2500;
// const PAGE_LOAD_WAIT_MS = 5000;
// const STABLE_BOTTOM_ROUNDS_TO_STOP = 5;
// const MAX_SCROLLS_PER_KEYWORD = 250;

// type RecruiterLead = { email: string; phone: string; keyword: string };
// type ProcessedPost = { id: string; url: string; processedAt: string };
// type VisiblePost = {
//     id: string;
//     url: string;
//     text: string;
//     dateValue: string | null;
//     dateLabel: string | null;
// };

// function csvCell(value: string): string {
//     return `"${String(value).replace(/"/g, '""')}"`;
// }

// function normalizePhone(value: string): string {
//     const digits = value.replace(/\D/g, '');
//     if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
//     if (digits.length === 10) return digits;
//     return value.trim();
// }

// function fallbackPostId(text: string): string {
//     return crypto.createHash('sha256').update(text.trim()).digest('hex');
// }

// function parseEpoch(value: string): Date | null {
//     const number = Number(value);
//     if (!Number.isFinite(number)) return null;
//     const milliseconds = number < 10_000_000_000 ? number * 1000 : number;
//     const date = new Date(milliseconds);
//     return Number.isNaN(date.getTime()) ? null : date;
// }

// function parsePostTimestamp(post: VisiblePost): Date | null {
//     if (post.dateValue) {
//         const numericDate = parseEpoch(post.dateValue);
//         if (numericDate) return numericDate;
//         const exactDate = new Date(post.dateValue);
//         if (!Number.isNaN(exactDate.getTime())) return exactDate;
//     }

//     const label = (post.dateLabel || '').trim().toLowerCase();
//     if (!label) return null;
//     if (/\b(just now|now|moments ago)\b/.test(label)) return new Date();

//     const match = label.match(/\b(\d+)\s*(m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days|w|wk|week|weeks)\b/);
//     if (!match) return null;

//     const amount = Number(match[1]);
//     const unit = match[2];
//     const estimated = new Date();
//     if (/^(m|min|mins|minute|minutes)$/.test(unit)) estimated.setMinutes(estimated.getMinutes() - amount);
//     else if (/^(h|hr|hrs|hour|hours)$/.test(unit)) estimated.setHours(estimated.getHours() - amount);
//     else if (/^(d|day|days)$/.test(unit)) estimated.setDate(estimated.getDate() - amount);
//     else estimated.setDate(estimated.getDate() - amount * 7);
//     return estimated;
// }

// async function readVisiblePosts(page: Page): Promise<VisiblePost[]> {
//     const selectors = [
//         '.feed-shared-update-v2',
//         '.occludable-update',
//         '[data-urn*="activity"]',
//         'div[data-id*="urn:li:activity"]',
//         '[role="listitem"]'
//     ];

//     const posts = await page.locator(selectors.join(', ')).evaluateAll(elements => elements.map(element => {
//         const post = element as HTMLElement;
//         const timeElement = post.querySelector('time');
//         const urn = post.getAttribute('data-urn')
//             || post.getAttribute('data-id')
//             || post.querySelector('[data-urn]')?.getAttribute('data-urn')
//             || '';
//         const link = post.querySelector<HTMLAnchorElement>(
//             'a[href*="/posts/"], a[href*="/feed/update/"], a[href*="urn:li:activity"]'
//         );

//         return {
//             urn,
//             url: link?.href || '',
//             text: [post.innerText || '', ...Array.from(post.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]'), a => a.href)].join('\n'),
//             dateValue: timeElement?.getAttribute('datetime')
//                 || post.querySelector('[data-epoch]')?.getAttribute('data-epoch')
//                 || null,
//             dateLabel: timeElement?.getAttribute('aria-label')
//                 || timeElement?.getAttribute('title')
//                 || timeElement?.innerText
//                 || post.querySelector('.update-components-actor__sub-description')?.textContent?.trim()
//                 || post.querySelector('[aria-label*="ago"]')?.getAttribute('aria-label')
//                 || null
//         };
//     }));

//     return posts
//         .filter(post => post.text.trim().length > 0)
//         .map(post => ({
//             id: post.urn || post.url || fallbackPostId(post.text),
//             url: post.url,
//             text: post.text,
//             dateValue: post.dateValue,
//             dateLabel: post.dateLabel
//         }));
// }

// // Opens shortened posts, where the email is often hidden.
// async function expandPosts(page: Page): Promise<void> {
//     await page.evaluate(() => {
//         document.querySelectorAll<HTMLElement>('button, [role="button"]').forEach(button => {
//             const label = (button.innerText || '').trim();
//             if (button.dataset.testid === 'expandable-text-button'
//                 || /^(…|\.\.\.)\s*(see )?more$|^see more$/i.test(label)) button.click();
//         });
//     });
//     await page.waitForTimeout(500);
// }

// // Also catches "name [at] company [dot] com".
// function extractEmails(text: string): string[] {
//     const plain = text
//         .replace(/\s*[\[({]\s*at\s*[\])}]\s*/gi, '@')
//         .replace(/\s*[\[({]\s*dot\s*[\])}]\s*/gi, '.');
//     const found = plain.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
//     return [...new Set(found.map(email => email.toLowerCase()))];
// }

// function escapeHtml(value: string): string {
//     const entities: Record<string, string> = {
//         '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
//     };
//     return value.replace(/[&<>"']/g, char => entities[char]);
// }

// test(`LinkedIn Recruiter Contacts - ${ACTIVE_TIME_FILTER.label}`, async () => {
//     test.setTimeout(0);
//     if (!TIME_ZONES.includes(TIME_ZONE)) {
//         throw new Error(`TIME_ZONE must be one of: ${TIME_ZONES.join(', ')}`);
//     }

//     const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
//     const outputDir = path.resolve('output');
//     fs.mkdirSync(outputDir, { recursive: true });

//     const csvPath = path.join(outputDir, 'hr-emails.csv');
//     const leadsJsonPath = path.join(outputDir, 'leads.json');
//     const processedPostsPath = path.join(outputDir, 'processed-posts.json');
//     const dashboardPath = path.join(outputDir, 'dashboard.html');

//     try {
//         const context: BrowserContext | undefined = browser.contexts()[0];
//         if (!context) throw new Error('Open LinkedIn in Chrome and sign in first.');

//         const linkedInPage: Page | undefined = context.pages().find(p => p.url().includes('linkedin.com'));
//         if (!linkedInPage) throw new Error('Open LinkedIn in Chrome and sign in first.');

//         const page: Page = linkedInPage;
//         const leads = new Map<string, RecruiterLead>();
//         const processedPosts = new Map<string, ProcessedPost>();

//         if (fs.existsSync(processedPostsPath)) {
//             const stored = JSON.parse(fs.readFileSync(processedPostsPath, 'utf8')) as unknown;
//             if (Array.isArray(stored)) {
//                 for (const item of stored) {
//                     if (item && typeof item === 'object' && 'id' in item && typeof item.id === 'string') {
//                         processedPosts.set(item.id, item as ProcessedPost);
//                     }
//                 }
//             }
//         }

//         if (fs.existsSync(leadsJsonPath)) {
//             const saved = JSON.parse(fs.readFileSync(leadsJsonPath, 'utf8')) as RecruiterLead[];
//             for (const item of saved) leads.set(`${item.email.toLowerCase()}|${item.phone}`, item);
//         }

//         const phonePattern = /(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g;

//         function saveOutputs(): void {
//             const records = [...leads.values()];
//             const csv = [
//                 ['EMAIL', 'PHONE', 'KEYWORD'],
//                 ...records.map(item => [item.email, item.phone, item.keyword])
//             ].map(row => row.map(csvCell).join(',')).join('\n');

//             fs.writeFileSync(csvPath, '\uFEFF' + csv, 'utf8');
//             fs.writeFileSync(leadsJsonPath, JSON.stringify(records, null, 2), 'utf8');
//             fs.writeFileSync(processedPostsPath, JSON.stringify([...processedPosts.values()], null, 2), 'utf8');

//             const rows = records.map((item, index) => `
//                 <tr><td>${index + 1}</td><td><strong>${escapeHtml(item.email)}</strong></td>
//                 <td>${escapeHtml(item.phone)}</td><td>${escapeHtml(item.keyword)}</td></tr>`).join('');

//             fs.writeFileSync(dashboardPath, `<!DOCTYPE html>
// <html><head><meta charset="UTF-8"><title>Recruiter Contacts - ${escapeHtml(ACTIVE_TIME_FILTER.label)}</title>
// <style>body{font-family:Arial;padding:24px;background:#f4f6fa}table{width:100%;border-collapse:collapse;background:white}th,td{border:1px solid #ddd;padding:10px;text-align:left}th{background:#e8eef8}</style>
// </head><body><h1>Recruiter Contacts - ${escapeHtml(ACTIVE_TIME_FILTER.label)}</h1>
// <p><a href="hr-emails.csv" download>Download CSV</a></p>
// <p>Timezone: ${escapeHtml(TIME_ZONE)} | Unique contacts: ${records.length} | Processed posts: ${processedPosts.size}</p>
// <table><thead><tr><th>No.</th><th>Email</th><th>Phone</th><th>Keyword</th></tr></thead><tbody>${rows}</tbody></table>
// </body></html>`, 'utf8');
//         }

//         async function runHourlyCollectionCycle(): Promise<void> {
//             const windowStart = new Date(
//                 Date.now() - ACTIVE_TIME_FILTER.hours * 60 * 60 * 1000
//             );
//             const windowEnd = new Date();
//             let totalNew = 0;
//             let processedNewPosts = 0;

//             console.log('\n==============================================');
//             console.log(`Collection window: ${windowStart.toISOString()} to ${windowEnd.toISOString()}`);
//             console.log(`Timezone for display: ${TIME_ZONE}`);
//             console.log('==============================================');

//             for (const keyword of SEARCH_KEYWORDS) {
//                 const searchUrl = 'https://www.linkedin.com/search/results/content/?keywords=' + encodeURIComponent(keyword)
//                     + `&datePosted=%22${TIME_FILTER === '24h' ? 'past-24h' : 'past-week'}%22&sortBy=%22date_posted%22`;
//                 await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
//                 await page.waitForTimeout(PAGE_LOAD_WAIT_MS);

//                 let stableRounds = 0;
//                 const seen = new Set<string>();

//                 for (let step = 0; step <= MAX_SCROLLS_PER_KEYWORD; step++) {
//                     await expandPosts(page);
//                     const posts = await readVisiblePosts(page);
//                     if (step === 0) console.log(`"${keyword}": ${posts.length} posts on first screen`);

//                     for (const post of posts) {
//                         const timestamp = parsePostTimestamp(post);
//                         // Unknown dates are kept: the search URL already limits the period.
//                         if (timestamp && timestamp < windowStart) continue;

//                         if (!processedPosts.has(post.id)) {
//                             processedPosts.set(post.id, {
//                                 id: post.id,
//                                 url: post.url,
//                                 processedAt: windowEnd.toISOString()
//                             });
//                             processedNewPosts++;
//                         }

//                         const emails = extractEmails(post.text);
//                         const phones = [...new Set((post.text.match(phonePattern) || []).map(normalizePhone))];
//                         const contacts = emails.length > 0
//                             ? emails.map(email => ({ email, phone: phones[0] || 'Not shared' }))
//                             : phones.map(phone => ({ email: 'Not shared', phone }));

//                         for (const contact of contacts) {
//                             const key = `${contact.email.toLowerCase()}|${contact.phone}`;
//                             const existing = leads.get(key);
//                             if (existing) {
//                                 const keywords = new Set(existing.keyword.split(' | ').filter(Boolean));
//                                 keywords.add(keyword);
//                                 existing.keyword = [...keywords].join(' | ');
//                             } else {
//                                 leads.set(key, { email: contact.email, phone: contact.phone, keyword });
//                                 totalNew++;
//                             }
//                         }
//                     }

//                     saveOutputs();
//                     if (step === MAX_SCROLLS_PER_KEYWORD) break;

//                     const size = await page.evaluate(() => ({ w: window.innerWidth, h: window.innerHeight }));
//                     await page.mouse.move(size.w / 2, size.h / 2);
//                     await page.mouse.wheel(0, SCROLL_PIXELS);
//                     const loadMore = page.getByRole('button', { name: /show more results|load more/i }).first();
//                     if (await loadMore.isVisible()) await loadMore.click();
//                     await page.waitForTimeout(SCROLL_DELAY_MS);

//                     // Stop when several scrolls in a row bring no new post.
//                     const current = await readVisiblePosts(page);
//                     const fresh = current.filter(post => !seen.has(post.id));
//                     fresh.forEach(post => seen.add(post.id));
//                     stableRounds = fresh.length > 0 ? 0 : stableRounds + 1;
//                     if (stableRounds >= STABLE_BOTTOM_ROUNDS_TO_STOP) break;
//                 }

//                 console.log(`Keyword "${keyword}" completed.`);
//             }

//             console.log('New posts processed:', processedNewPosts);
//             console.log('New contacts:', totalNew);
//             console.log('Total unique contacts:', leads.size);
//             console.log('CSV:', csvPath);
//             console.log('Lead JSON:', leadsJsonPath);
//             console.log('Processed posts JSON:', processedPostsPath);
//         }

//         do {
//             await runHourlyCollectionCycle();
//             if (RUN_CONTINUOUSLY) {
//                 console.log(`Waiting ${HOURLY_INTERVAL_MS / 60000} minutes for next hourly collection.`);
//                 await new Promise(resolve => setTimeout(resolve, HOURLY_INTERVAL_MS));
//             }
//         } while (RUN_CONTINUOUSLY);

//         console.log('\nOpen output/dashboard.html to review the results.');
//     } finally {
//         await browser.close();
//     }
// });


// */