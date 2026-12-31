---
title: Manage your audiobooks with an AI agent
sidebar_label: AI agents
description: Give an AI agent like Claude Code or Codex safe access to your Dewey library through the CLI.
---

# AI agents

Any AI agent that can run shell commands, like Claude Code or Codex, can use Dewey through the [CLI](./cli.md). It can clean up your series, find books with missing metadata, or answer questions about your library.

## Prerequisites

- The [CLI is installed](./cli.md#install-the-cli) on the machine the agent runs on.
- You have a [backup](./backup.md#make-a-backup) in case the agent may edits your library, so you can undo its changes. Alternatively you can give your agent only read access.

## Give it a token

1. Create a token under **Settings > Access tokens**.
   - Switch **Libraries** to **Selected** and give each library **Read only**, unless you want the agent to edit them. The CLI never asks for confirmation, so the token is what stops an agent from changing your library by mistake. Even with read only access, it can still change your own progress and ratings. It just cannot edit the library.
   - Leave **Admin rights** off.
2. Start the agent with the token in its environment.

   ```bash
   export DEWEY_URL=https://dewey.example.com
   export DEWEY_TOKEN=<token>
   ```

Keep in mind that the agent might see this token, and that whatever it reads about your library goes to the company behind its model.

## Tell it about Dewey

An agent can figure out most commands from their help texts, but a few hints save it some detours. Copy this into its instructions, for example into `AGENTS.md` or `CLAUDE.md`.

```markdown
## Dewey

`dewey` is the CLI of my audiobook server. It is already logged in.

- Run `dewey --help` and `dewey <command> <subcommand> --help` before you use a command for the first time.
- Read with `--json <fields>` or `--jq <expression>`. `--json` without fields lists the available ones.
- Most commands need a library id. Get it from `dewey libraries list --json id,name`.
- Lists return 20 items. Compare with `total` and use `--limit` and `--offset` to get the rest.
- Exit code 4 means that the token was rejected. Stop and tell me.
- Before you change anything, show me the exact commands and wait for my approval.
- Edited fields are locked, so later scans no longer update them. Only send the fields that have to change.
```
## Related

- [CLI](./cli.md)
- [Access tokens](./users.md#use-access-tokens-for-scripts)
