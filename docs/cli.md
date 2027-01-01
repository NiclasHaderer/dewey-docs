---
title: Command line client for audiobooks
sidebar_label: CLI
description: Install the dewey command line client, log in with an access token and use it in the terminal or in scripts.
---

# CLI

If you like the terminal, `dewey` lets you do nearly everything there that you can do in the web app. It's also the easiest way to write scripts for your server.

## Install the CLI

On Linux and macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/NiclasHaderer/dewey-audiobooks/main/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/NiclasHaderer/dewey-audiobooks/main/install.ps1 | iex
```

You get tab completion along with it. When there's a new version, run `dewey update`.

## Log in

1. In the web app, create a token under **Settings > Access tokens**. If you want to manage libraries or scans with it, tick **Admin rights**.
2. Run this with the address of your server, and paste the token when it asks.

   ```bash
   dewey auth login --url https://dewey.example.com
   ```

3. Check that it worked.

   ```bash
   dewey auth status
   ```

In scripts and containers, set `DEWEY_URL` and `DEWEY_TOKEN` instead.

## Run commands

```bash
dewey libraries list
dewey libraries search --query "good omens"
dewey books list <library-id> --limit 50
dewey me continue-listening
```

If you're stuck, add `--help` to any command. `dewey help agents` shows every command on one page, along with tips for [AI agents](./ai-agents.md).

## Updating fields

Commands that change something take JSON through `--body`. You can write it inline, read it from a file with `@file`, or pipe it in with `-`. Which fields there are is in the [REST API reference](./api/dewey.info.mdx).

```bash
dewey books edit <library-id> <book-id> --body '{"title": "Good Omens"}'
```

:::warning

Commands run right away and never ask for confirmation, not even `dewey libraries delete`. It leaves your audio files alone, but deletes the library with all its books and edits.

:::

## Output and exit codes

By default, the output of the CLI is a table. If you pipe the CLI into something else, you get tab-separated values without header instead. More complicated filtering or expressions can use the `--json` or `--jq` arguments instead.

| Flag | What it does |
| --- | --- |
| `--json id,title` | Prints only these fields. Without fields, it lists the available ones. |
| `--jq '.items[].title'` | Filters the response with a jq expression. You do not need to install jq. |

| Exit code | Meaning |
| --- | --- |
| `0` | Success |
| `1` | Failure |
| `2` | Cancelled |
| `4` | Not logged in, or the server rejected the token |

## Related

- [AI agents](./ai-agents.md), to let an agent use the CLI
- [Access tokens](./users.md#use-access-tokens-for-scripts)
- [REST API reference](./api/dewey.info.mdx)
