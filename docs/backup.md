---
title: Back up and update Dewey
sidebar_label: Backups and updates
description: Back up the Dewey data folder, restore it and update the server to a new version.
---

# Backups and updates

You only need to back up the `/data` folder. It has the database with your libraries, users, progress and edits. Your audiobooks aren't in there, so back those up separately.

The commands on this page expect a container called `dewey`.

## Make a backup

1. Stop the server and copy the folder, or you may end up with a corrupt database. This puts a file like `dewey-2027-01-31.tar.gz` into your current folder, and only root can read it. Don't share the backup, because it has the password hashes and the key that signs all logins, so whoever has it can log in as anyone.

   ```bash
   docker stop dewey
   docker run --rm --volumes-from dewey -v "$PWD:/backup" busybox sh -c '
     umask 077
     tar czf "/backup/dewey-$(date +%F).tar.gz" -C /data .'
   docker start dewey
   ```

2. Check that `dewey.db` and `jwt.pem` are in the file.

   ```bash
   sudo tar tzf dewey-2027-01-31.tar.gz
   ```

3. [Keep the backup safe](./security.md#protect-the-data-folder), also after you copy it somewhere else.

## Restore a backup

:::warning

This replaces everything in `/data` with the backup, so whatever happened since then is gone.

:::

1. If you're going back to an older version of Dewey, switch the image to that version first. Otherwise, the new version changes the database once more. This only works if you [pin versions](./install/docker.md#choose-a-version), because `main` and `latest` always give you the newest one.
2. Replace the template in the command with your own file.

   ```bash
   docker stop dewey
   docker run --rm --volumes-from dewey -v "$PWD:/backup" busybox sh -c '
     file=</backup/dewey-2027-01-31.tar.gz>
     tar tzf "$file" > /dev/null && find /data -mindepth 1 -delete && tar xzf "$file" -C /data'
   docker start dewey
   ```

3. Log in and check that your books and your progress are back.

## Update Dewey

:::warning

Make a backup before you update. Once a new version has changed the database, older versions won't start with it anymore, so without a backup there's no way back.

:::

You get the newest image of the [tag you picked](./install/docker.md#choose-a-version). If you pinned a version, change the number first. If the database needs changes, Dewey makes them when it starts.

With Docker Compose, two commands are enough.

```bash
docker compose pull
docker compose up -d
```

If you started Dewey with `docker run`, get the new image, remove the container and run the same `docker run` command as before. Your data stays, because it's in your data folder and not in the container.

```bash
docker pull ghcr.io/niclashaderer/dewey-audiobooks:latest
docker rm -f dewey
```

On the Docker tab of unRAID, click **Check for Updates** and then update the container.

## Related

- [Docker](./install/docker.md)
- [unRAID](./install/unraid.md)
- [Security](./security.md)
