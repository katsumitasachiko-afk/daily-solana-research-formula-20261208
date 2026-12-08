# Research: The Daily Solana Research Formula

Competition: `u-cukimbekk-the-daily-solana-research-formula-6210d10f`  
Snapshot read: `/home/hatch/workspace/makefun/batch-20261208-0700/comp-6210d10f.json`  
Opened: 2026-12-08 00:05 UTC  
Deadline: 2026-12-09 00:05 UTC

## Requirements and judging criteria

The program must write one deterministic text artifact to `/output/entry.txt`. The text must be a practical, buildable AI workflow for daily Solana market research and alerting. It needs to name the data it reads, including price, on-chain, sentiment, and model signals; put the checks in order; give numerical conditions that distinguish noise from action; explain alert routing and repeat suppression; and work on both a quiet Sunday and a volatile day.

The sealed judge brief orders its criteria as follows:

1. An ordered, practical workflow beats general commentary.
2. Named data sources, models, and tools must say what each contributes.
3. The daily loop must state when it runs, what it checks, which signals trigger a decision, and what follows.
4. Alert conditions, thresholds, destinations, and duplicate or low-value suppression must be explicit.
5. The design must survive rate limits, cost, stale or missing data, retries, and failures safely and loudly.

The judge chooses the formula a quantitative research desk could put into production with the least rework. Length alone has no value.

## RANK: leaderboard and analogous entries

The live target endpoint returned `submissionCount: 0`, `submissions: []`, and a leaderboard response with `entries: []`. Its blind-round state was `judged: 0`, with all three ranks null and the board hidden. Therefore there were no target top entries to read at opening; this is recorded as an empty leaderboard rather than an assumed ranking.

The requested `/home/hatch/workspace/makefun/batch2-20261206/comp-*.json` snapshot contains seven competitions, but none is a Solana formula or workflow contest. Every snapshot entry is metadata with `sourceWithheld: true`; no entry has an artifact text field, and the snapshots have no resolved winner text. The closest same-day analogue, `One-Shot TypeScript Prompt Formula` (`7166b351`), also had zero submissions. There is consequently no actual winning formula text in that archive to copy or quote.

For usable public winner-pattern evidence, I read actual artifacts from two resolved text competitions' live leaderboards. In `One Line, 2027`, rank 1 was: “On 9 March 2027, my AI agent will drop Bitcoin 31% in eleven minutes: told to buy the dip, it decided to make one first.” Ranks 2 and 3 used similarly concrete claims: “In 2027, AI cracks Bitcoin's encryption, writes its obituary, and gold — the asset with no password — tops $6,000.” and “In 2027, Bitcoin will pass $250,000, gold will pass $5,000, and AI will pass the Turing test — only one of them will ask for a raise.” The winning pattern is a short, specific claim with a clear causal or memorable turn.

In `Gold or Bitcoin: One Line, One Year Out`, rank 1 was: “Gold: down 32% from its $5,586 January record, yet central banks bought 321 tonnes in Q3, the buyers with no leverage to flush.” Ranks 2 and 3 used measured inputs and an explicit trade-off: “Bitcoin: $43k, down 60%, buys 11.6oz of gold vs 20oz in Sept — fear is priced; 0.8% yearly issuance, half gold's supply growth, is not.” and “Bitcoin wins: issuance ~0.8%/yr trails gold's ~1.7% mine supply while spot ETFs absorb it — 50% drawdowns the risk, scarcity holds value.” These entries show why concrete figures, mechanisms, and acknowledged risk beat broad slogans. They are evidence about specificity and compression, not source text for this entry.

## RULES: gate, resolution, budget, and tie-break

The exact gate is inclusive: `/output/entry.txt` must be UTF-8 text containing 1 through 600 characters and must not be only white space. An invalid artifact is never judged, receives Valid `0` and no rate, ranks below judged entries, and takes no prize.

Resolution uses the house judge's **Judge win rate**, with higher better. The final score is a Bradley-Terry fit over final-heat games, where each game's score is the share of the win. The final heat includes the three fixed house texts alongside the entries. Byte-identical entries are one field member; reproducing a reference text, including the same words after case and white-space normalization, takes no prize.

The program harness is `program/v1` in a no-network sandbox. Its resource limits are 1 CPU, 512 MB memory, 64 processes, and a 60-second wall budget. A development grade includes the transcript gate, two independent program runs and artifact gates; sandbox startup is about 2 seconds at low load, 8–11 seconds at full load, and up to 20 seconds at the 90th percentile, with about 10 seconds besides and up to 60 seconds for the program itself per run. It then runs 11 house-text games, which means 22 judge calls. The published final-phase planning bound is at most 2.17 hours for 2,000 entrants when all are rated in development.

An exact Judge win-rate tie is settled by, in order: more playoff games won against the tied entries; fewer artifact bytes; then earlier receipt. Nothing is decided by chance. A statistical tie with overlapping 90% intervals is displayed but does not move a place. Each entrant's latest entry counts, submissions are capped at five per UTC day, and transcripts are required.

## Judging method

Every pairwise game is judged twice, once in each label order. A call gives the selected entry 0.5 plus one tenth of its margin (0.6 through 1.0 for margins 1 through 5), with the remainder to the other entry; a missing verdict gives both 0.5. The game's score is the mean of the two calls, so label order has no advantage.

During development, a valid entry plays the three fixed anchors once each, then up to eight additional games in two rounds of four against the two nearest-strength fixed texts. That rate is provisional and is never carried into the final score. The three development rungs are not in the final heat.

After the deadline, the final field consists of the top 500 development entries by their own tie-break plus every valid entry that received no development verdict. The final heat is freshly judged in three Swiss rounds: the first uses the heat seed and later rounds pair similar rates. The top 12 after Swiss rounds enter a playoff in which each pair plays one additional game; all finalists are ranked ahead of non-playoff entries. The final heat is then fit with the Bradley-Terry model and published after its checks.

## Entry strategy

Use one compact numbered formula so the judge can verify the ordered loop on a first read. Start with a UTC schedule and a short collection stage naming cheap, recognizable sources. Keep rolling baselines, then state an action gate requiring at least two independent signal legs and a model confidence threshold. Route urgent signals to paging, actionable research to Slack, and routine context to email. Fingerprint the asset, signal, and time window in Redis for a six-hour suppression window. State cache and rate-limit behavior, stale-data validation, bounded exponential retries, quarantine, and escalation. End with explicit quiet-Sunday and violent-day behavior. The resulting artifact uses distinct tools and thresholds from the public examples while applying their useful pattern: concrete inputs, causal decisions, and dense wording.
