---
publishedAt: 2026-12-23T09:00:00+01:00
---

Benchmarked my two-line concise prompt for @opencode on Haiku 4.5: 42% shorter final answers and 17% fewer generated tokens (including reasoning). Both variants passed 50/50 hidden-test runs on five tasks. Both failed the spec/test conflict task. The concise variant also omitted the root cause from all ten final answers on the root-cause task. [Full benchmark](https://github.com/t128n/opencode-concise/blob/main/bench/results/summary.md).
