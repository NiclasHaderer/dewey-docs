---
title: Audiobook metadata and covers
sidebar_label: Metadata
description: Understand where covers, descriptions and narrators come from, choose which source wins and pick a match yourself.
---

# Metadata

Covers, descriptions and other metadata can come from either your files or online metadata sources. This page explains how the two fit together and how to correct a book.

## How matching works

Dewey automatically looks up new books, authors and series online. For a book, it tries two things.

1. **ASIN:** if your local metadata has it, Dewey looks up exactly that edition.
2. **Title and author:** if there's no ASIN, or the metadata provider doesn't know it, Dewey searches for the book and picks the best match.

Dewey only accepts the online chapters if the recording is roughly as long as yours.

## Choose the metadata providers

| Metadata Provider | Where it searches |
| --- | --- |
| Audible | The Audible store of the library's region |
| AudiobookDB | One database for all regions |

You can choose the metadata providers for each library.

1. Go to **Settings > Libraries** and edit the library.
2. Tick the **Metadata scanners** you want to use, and drag the one you trust most to the top. If you don't tick any, Dewey only uses your local metadata.
3. Tick **Fill missing metadata from the next scanner** if the second metadata scanner should add metadata the first one doesn't have. Otherwise, Dewey only falls back to the second metadata provider if the first one doesn't find the book.
4. Pick the **Language** and the **Region**. When Dewey searches by title, it ignores books in other languages. The library's language is only the default, so a language tag in your files overwrites this.

<ThemedImage
  alt="The metadata settings of a library. Audible comes first, then AudiobookDB, and the options to fill missing metadata from the next scanner and to prefer local to online metadata are ticked. The language is English and the region is US."
  width={2688}
  height={1344}
  sources={{ light: '/img/metadata-scanners-light.webp', dark: '/img/metadata-scanners-dark.webp' }}
/>

With the [CLI](../cli.md), this changes the same settings. You can leave out the ones you don't want to change.

```bash
dewey scanners metadata-agents
dewey libraries edit <library-id> --body '{
  "metadataAgents": [{"name": "audible"}, {"name": "audiobookdb"}],
  "combineMetadataAgentFields": true,
  "preferEmbeddedMetadata": true,
  "language": "English",
  "region": "US"
}'
```

Do all this before the first scan if you can. New metadata providers, languages and regions don't change books that already have a match. You will have to [match those again](./maintenance.md#metadata-matching).

If your files and the metadata provider disagree, **Prefer local to online metadata** in the library settings decides which one Dewey uses. Changes you make yourself through the UI or the CLI always win. Once you change a field in Dewey, scans and matches no longer change it.

## Pick the match yourself

Sometimes Dewey does not find the correct edition. In this case **Auto match** would find the same wrong one again, because Dewey remembers its ASIN. To correct the match:

1. Open the book, click edit and then **Find match**.
2. Select the right edition. If it isn't there, change the author or the title and search again.
3. Compare the details of the match with yours, and tick the ones you want to take over.
4. Click **Fill in** to copy them into the book, then **Save**.

<ThemedImage
  alt="The match dialog of a book. The first of six editions is selected, and a table compares the current details with the ones from the match. Everything new is ticked except the cover and the chapters."
  width={2628}
  height={3057}
  sources={{ light: '/img/find-match-light.webp', dark: '/img/find-match-dark.webp' }}
/>

With the CLI, search for the right edition, set its ASIN and match the book again. If you prefer local metadata, this only fills in what's missing.

```bash
dewey metadata search-books <library-id> "Murder on the Orient Express" --author-name "Agatha Christie"
dewey books edit <library-id> <book-id> --body '{"asin": "B07664YTBY"}'
dewey books auto-match <library-id> <book-id>
```

## Related

- [Organizing your files](./organize.md)
- [Library maintenance](./maintenance.md), for scans and metadata matching
