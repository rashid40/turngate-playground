# TurnGate playground

A tiny Node.js project for testing [TurnGate](https://github.com/rashid40/turngate) with real AI reviewers.

`npm run test:integration` sleeps for 2 minutes to stand in for a slow pipeline, so the savings are easy to see in the Actions tab.

## How to test

1. Turn on an AI reviewer: CodeRabbit (free on public repos) or Copilot code review with "Review new pushes".
2. Optional: make `turngate` a required check on `main`.
3. Open a PR that changes `src/cart.js`.
4. Watch the PR: the slow step is skipped and the TurnGate comment lists open AI comments.
5. Fix comments one per commit, or resolve them, and see full CI run only once at the end.
6. Try `/turngate run` as a PR comment and the `turngate:run` label.

The cart also has `maxPrice`, which returns the highest unit price.
