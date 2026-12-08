# Strategy

A prompt that ships real software in one pass has to do four jobs at once, and this formula gives each job its own explicit line.

First, the role. Telling the agent it is a senior engineer shipping production code sets the bar before a single line is written. A vague role invites vague output, so the formula names the standard up front.

Second, the constraints. Strict typing, no escape hatches, typed functions, and explicit error handling remove the shortcuts an agent reaches for under pressure. Constraints written as rules beat constraints implied by tone, because the agent can check each one.

Third, the workflow. Scaffolding first, tests before implementation, then a green gate of typecheck, lint, and tests turns one big leap into a short sequence of verifiable steps. The agent never has to guess what "done" looks like.

Fourth, the proof. Requiring pasted passing output plus a manual smoke checklist before the word shipped closes the loop. An agent that must show its evidence cannot quietly skip a failing step.

Finally, adaptability. Three short placeholders carry the whole project-specific part, so the same formula fits a dashboard, a CLI, or an API without rewriting the engineering rules. The formula stays stable while the project changes, which is what makes it reusable rather than a one-off prompt.
