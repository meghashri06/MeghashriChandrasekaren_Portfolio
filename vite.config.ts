import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localLeetcodeApiPlugin(): Plugin {
  return {
    name: 'local-leetcode-api',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        try {
          const reqUrl = (req as { url?: string }).url || '';
          const match = reqUrl.match(/[?&]username=([^&]+)/);
          const username = (match ? decodeURIComponent(match[1]) : 'Meghashri06').trim();

          const fetchFn = (globalThis as unknown as {
            fetch: (input: string, init?: Record<string, unknown>) => Promise<{
              ok: boolean;
              status: number;
              json: () => Promise<unknown>;
            }>;
          }).fetch;

          const upstream = await fetchFn('https://leetcode.com/graphql', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Referer: 'https://leetcode.com',
              'User-Agent': 'Mozilla/5.0',
            },
            body: JSON.stringify({
              query: `
                query getUserProfile($username: String!) {
                  matchedUser(username: $username) {
                    username
                    submitStatsGlobal {
                      acSubmissionNum {
                        difficulty
                        count
                      }
                    }
                  }
                }
              `,
              variables: { username },
            }),
          });

          if (!upstream.ok) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: `LeetCode upstream returned ${upstream.status}` }));
            return;
          }

          const payload = (await upstream.json()) as {
            data?: {
              matchedUser?: {
                username: string;
                submitStatsGlobal?: {
                  acSubmissionNum?: { difficulty: string; count: number }[];
                };
              } | null;
            };
          };

          const matchedUser = payload?.data?.matchedUser;
          if (!matchedUser) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'LeetCode user not found' }));
            return;
          }

          const counts = matchedUser.submitStatsGlobal?.acSubmissionNum || [];
          const getCount = (diff: string) =>
            counts.find((item) => item.difficulty === diff)?.count ?? 0;

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              username: matchedUser.username,
              totalSolved: getCount('All'),
              easySolved: getCount('Easy'),
              mediumSolved: getCount('Medium'),
              hardSolved: getCount('Hard'),
            }),
          );
        } catch {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Failed to fetch LeetCode stats' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localLeetcodeApiPlugin()],
  server: {
    watch: {
      awaitWriteFinish: {
        stabilityThreshold: 300,
        pollInterval: 100,
      },
    },
  },
});
