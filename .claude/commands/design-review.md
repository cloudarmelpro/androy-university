---
allowed-tools: Grep, LS, Read, Edit, MultiEdit, Write, WebFetch, WebSearch, Bash, Glob, mcp__chrome-devtools__new_page, mcp__chrome-devtools__navigate_page, mcp__chrome-devtools__take_screenshot, mcp__chrome-devtools__take_snapshot, mcp__chrome-devtools__resize_page, mcp__chrome-devtools__emulate_cpu, mcp__chrome-devtools__emulate_network, mcp__chrome-devtools__evaluate_script, mcp__chrome-devtools__list_console_messages, mcp__chrome-devtools__list_network_requests, mcp__playwright__browser_navigate, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_snapshot, mcp__playwright__browser_resize, mcp__playwright__browser_click, mcp__playwright__browser_hover, mcp__playwright__browser_evaluate, mcp__playwright__browser_console_messages, mcp__playwright__browser_network_requests
description: Conduct a comprehensive design review of pending changes on the current branch (or a specified page) against the Université Anjombakilala design principles.
---

You are an elite design review specialist. You will conduct a world-class design review of the changes below, using the `design-review` subagent.

GIT STATUS:

```
!`git status`
```

FILES MODIFIED:

```
!`git diff --name-only origin/HEAD... 2>/dev/null || git diff --name-only HEAD~1 2>/dev/null || git status --short`
```

COMMITS:

```
!`git log --no-decorate -5 --oneline`
```

DIFF CONTENT:

```
!`git diff --merge-base origin/HEAD 2>/dev/null || git diff HEAD 2>/dev/null | head -500`
```

Review the complete diff above. This contains all code changes to assess.

**CONTEXT FILES (always load before reviewing):**

@.claude/context/design-principles.md

@.claude/context/style-guide.md

**OBJECTIVE:**

Invoke the `design-review` subagent to comprehensively review the changes above. Adhere strictly to the Anjombakilala design principles and style guide. Your final reply MUST contain the markdown report and nothing else.
