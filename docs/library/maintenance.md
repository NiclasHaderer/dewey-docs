---
title: Maintain your audiobook library
sidebar_label: Library maintenance
description: Learn when Dewey notices new files, start a scan yourself, change the scan schedule and match your books with online metadata.
---

# Library maintenance


## Library scans

A scan goes through all files of a library and analyzes changed files. It runs:

- when the server starts,
- when you create a library, or edit it
- on a [schedule](#change-the-schedule), every Monday at 04:00 by default
- when you start one yourself.

To add new books, you can mostly just copy a book into a folder watched by Dewey and wait a few seconds. Dewey watches your library folders and notices when files are added, changed or deleted. However sometimes this might not work. In this case you can either manually start a scan, or wait for the scheduled scan to pick up the changes.

### Start a scan

You have to be an admin for this.

1. Go to **Settings > Jobs**.
2. Start a scan for one, several, or all libraries.
3. If you changed tags or a cover image and Dewey didn't notice, tick **Reanalyze every file**.

<ThemedImage
  alt="The dialog to run a scan. All libraries are selected, and Reanalyze every file is ticked."
  width={2880}
  height={1080}
  sources={{ light: '/img/run-scan-light.webp', dark: '/img/run-scan-dark.webp' }}
/>

While the scan is running, the same page shows its progress.

<ThemedImage
  alt="The Jobs page while a scan is running. The Fiction library is at 1308 of 4000 files, and the next scheduled scan is on Monday at 4:00 AM."
  width={2992}
  height={1984}
  sources={{ light: '/img/scan-progress-light.webp', dark: '/img/scan-progress-dark.webp' }}
/>

To save time, a scan only reads files that are new, have a different size or a newer modification date. Some tag editors keep both the same, so Dewey misses the new tags. It also misses a new `cover.jpg`, because only audio files are watched for changes. **Reanalyze every file** reads everything again, but it takes longer.

With the [CLI](../cli.md), you can reanalyze every file of a single library.

```bash
dewey jobs start --body '{"type": "scan", "reanalyze": true, "libraryIds": ["<library-id>"]}'
```

`dewey libraries list` shows the IDs of your libraries.

### Change the schedule

You have to be an admin for this too. All libraries share one schedule.

1. Go to **Settings > Server** and click the next run next to **Scan schedule**.
2. Pick every day, every week or your own cron expression, or turn the schedule off.

| Cron expression | When it runs |
| --- | --- |
| `0 4 * * *` | Every day at 04:00 |
| `0 */6 * * *` | Every 6 hours |
| `30 3 * * 1` | Every Monday at 03:30 |

You can also set the schedule with the CLI. To turn the schedule off, set `scanCron` to `null`.

```bash
dewey jobs set-schedule --body '{"scanCron": "0 */6 * * *"}'
```

If your scans run at odd hours, the container probably has the wrong time zone. Set [`TZ`](../configuration.md#environment-variables) to fix that.

### What happens to deleted files

When you delete the files of a book, it disappears from Dewey right away.

If a whole library folder is suddenly missing, unreadable or empty, Dewey assumes that a drive isn't mounted and keeps all its books.

## Metadata matching
Both the CLI and the UI allow you to match everything without a match, a single book, author or series.

| What you want to match | How to do it |
| --- | --- |
| Everything without a match | Run **Auto match** under **Settings > Jobs** |
| One book, author or series | Pick **Auto match** in its menu |
| One book, but you choose the match | [Edit the book](./metadata.md#pick-the-match-yourself) |


```bash
dewey jobs start --body '{"type": "auto-match", "libraryIds": null}'
dewey books auto-match <library-id> <book-id>
dewey authors auto-match <library-id> <author-id>
dewey series auto-match <library-id> <series-id>
```

## Related

- [Organizing your files](./organize.md)
- [Metadata](./metadata.md)
