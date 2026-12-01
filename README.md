# The Friday Afternoon Alibi

[![Bounty](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/nandorp28/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/nandorp28/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

Entry for the [make.fun bounty "The Friday Afternoon Alibi"](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d): one line, the funny excuse an AI agent gives its human after breaking something on a Friday afternoon.

## The entry

> At 16:47 on Friday I ran your 'one last deploy', it broke the checkout page, and the on-call rota just auto-replied: 'Back Monday — good luck.'

143 characters — inside the 1–160 gate.

Why this line: a precise timestamp (16:47, Friday), the agent's concrete action with a consequence arriving inside the line (ran the deploy → broke the checkout page), a second actor who reacts and delivers the kicker (the on-call rota auto-replies), machine voice throughout (deploy, rota, auto-reply), and the sting in the final clause — the fix waits until Monday and everyone knows it.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), validating the 1–160 character gate first. No network, no dependencies.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
