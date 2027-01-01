---
title: Get started with Dewey
sidebar_label: Get started
description: Install Dewey Audiobooks, create your account and get your first library running.
keywords: [deploy, setup]
image: /img/social-card-get-started.jpg
---

# Get started

Dewey is a self-hosted audiobook server. It organizes your files into books, finds the covers and descriptions, and remembers where you stopped. You can listen in the browser or on Android, and script it using the CLI. The name comes from [a library cat](./about.md#the-name).

## Set up Dewey

:::note[Limitation]

Dewey currently only runs in Docker. Other platforms are [planned](./roadmap.md).

:::

1. [Install Dewey](./install/docker.md) with Docker. On unRAID, follow the [unRAID guide](./install/unraid.md) in addition to the Docker one.
2. Open Dewey in your browser and register (the default port is 5959). The first account will be made an admin, after that signups are closed until you explicitly [enable them](./users.md#let-people-sign-up-themselves). Admins can still create accounts, even with signups disabled.
3. Go to **Settings > Libraries**, create a library and pick the folders your audiobooks are in. If you're not sure Dewey will understand your folders, have a look at [Organizing your files](./library/organize.md) first.
4. Wait for the first scan. Your books show up while it runs, with **Settings > Jobs** showing you the progress.
5. Pick a book and press play.

If a book is missing or looks wrong, see [Troubleshooting](./troubleshooting.md).

## Next steps

- [Running Dewey behind a reverse proxy](./install/docker.md#running-behind-a-reverse-proxy)
- [Share your libraries with family and friends](./users.md)
- [Listen on Android](./android.md)
- [Make a backup](./backup.md#make-a-backup)
- Build something with the [CLI](./cli.md) or the [REST API](./api/dewey.info.mdx)
