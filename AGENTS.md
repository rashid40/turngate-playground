## CI (TurnGate)
Full CI runs once per review round. If the `turngate` check is pending, read the
TurnGate comment on the PR: fix each open AI comment and push, or resolve its
conversation if you skip it on purpose. If you only resolved comments and pushed
nothing, comment `/turngate run`. Never push empty commits to restart CI.
