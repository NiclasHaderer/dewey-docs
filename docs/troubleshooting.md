---
title: Fix common problems with Dewey
sidebar_label: Troubleshooting
description: Find out why Dewey doesn't start, why books are missing, split or merged, and why the Android app can't reach your server.
---

# Troubleshooting

## Dewey stops right after starting

Look at `docker logs dewey`. If it shows `AccessDeniedException: /data/dewey.db` or `SQLITE_CANTOPEN`, Dewey can't write to `/data`. The folder has to belong to [the user Dewey runs as](./install/docker.md#user-and-permissions).

## Books are missing

- **All of them are missing.** [The user Dewey runs as](./install/docker.md#user-and-permissions) may not be allowed to read the folder.
- **Only some are missing.** None of the library's [file scanners](./library/organize.md#file-scanners) finds an author and a book title. For the tag scanner, give the files an artist and an album tag. For the folder scanner, move them into `Author/Book`.

## Books are split, merged or have the wrong title

| Problem | Cause | Fix |
| --- | --- | --- |
| One book shows up as several | Its files have different album or artist tags, or are in different book folders | Make the tags the same, or put the files into one folder |
| Two books ended up as one | They have the same title and author, for example because you own two recordings | Change the album tag or the folder name of one of them |
| Something is missing from a title | Dewey read a part of the [folder name](./library/organize.md#book-folders) as the position, the year, the narrators or the ASIN | Rename the folder, or give the files an album tag and put the [tag scanner first](./library/organize.md#changing-the-scanner-order) |
| A book has no cover, description or genres | Dewey didn't find the book online, often because its title, author or language is wrong | Check that your [tags](./library/organize.md#tags) or [folder names](./library/organize.md#folder-names) are supported, or [pick the match yourself](./library/metadata.md#pick-the-match-yourself) |

If you changed the tags and nothing happens, [scan again with **Reanalyze every file**](./library/maintenance.md#start-a-scan).

## The Android app can't reach the server

- If your server is at home, the app may ask for access to your local network. It can't reach the server unless you allow that.
- If your server doesn't use HTTPS, enter its address with `http://` in front. Without it, the app tries HTTPS.

## Related

- [Organizing your files](./library/organize.md)
- [Server configuration](./configuration.md)
