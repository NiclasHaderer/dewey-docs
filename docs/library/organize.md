---
title: How to organize audiobook files and folders
sidebar_label: Organizing your files
description: Arrange your audiobook folders so Dewey recognizes every book, author and series, and look up which file types, tags and folder names it reads.
---

# Organizing your files

Dewey uses the tags and folder names of your files to work out which book they belong to. This page shows compatible folder structures and lists everything Dewey reads from your files. If a book still comes out wrong, check out [Troubleshooting](../troubleshooting.md).

## Arrange your folders

Give every book its own folder, like this.

```text
Audiobooks
|-- Terry Pratchett
|   `-- Good Omens
|       |-- 01.mp3
|       `-- 02.mp3
`-- Dan Brown
    `-- Robert Langdon
        |-- 01 - Angels and Demons
        |   `-- Angels and Demons.m4b
        `-- 02 - The Da Vinci Code
            |-- CD 1
            |   `-- 01.mp3
            `-- CD 2
                `-- 01.mp3
```

The number in front of a book is its position in the series. You can also put the year, the narrators and the ASIN into the name of a book folder, like `Vol 1 - 2000 - Angels and Demons [B07XK4M2QD] {Richard Poe}`. All possible folder names are listed [below](#folder-names).

:::note

Dewey ignores symbolic links, so put the real files and folders into your library.

:::

## Ignore a folder

To hide a folder from Dewey, put an empty file called `.deweyignore` into it. Dewey then ignores the folder and everything below it. Books from there that are already in your library automatically disappear afterward.

## File scanners

A file scanner reads your files and works out which book they belong to. Dewey has two:

| Scanner | What it reads | What it needs |
| --- | --- | --- |
| Tag scanner | Only the [tags](#tags) and the cover inside the file. Folder and file names don't matter | An author and a book title tag |
| Folder scanner | Only the [folder and file names](#folder-names) and a [cover image](#cover-images) in the folder. Tags don't matter | A book folder inside an author folder |

Dewey uses the first scanner that finds an author and a book title, and ignores the other ones. If neither finds a title and author, Dewey skips the file. If you want to combine metadata from multiple scanners, you can check **Fill missing metadata from the next scanner**. In this case, the first scanner setting a value wins, but the second one can still add missing metadata.

### Changing the scanner order

Put the source you trust more on top. For example, if your files are well tagged but the series is only in the folder name, put the tag scanner first and let the folder scanner fill the gaps. If the tags are a mess but your folders are tidy, put the folder scanner first (or omit the tag scanner).

1. Go to **Settings > Libraries** and edit the library.
2. Drag the **File scanners** into the order you want. Untick the ones you don't want to use.
3. Tick **Fill missing metadata from the next scanner** if the second scanner should add metadata the first one didn't find.
4. Click **Next**, then **Save**. Dewey automatically scans the library again.

<ThemedImage
  alt="The file scanners of a library. The tag scanner comes first, then the folder scanner, and the option to fill missing metadata from the next scanner is ticked."
  width={2688}
  height={744}
  sources={{ light: '/img/file-scanners-light.webp', dark: '/img/file-scanners-dark.webp' }}
/>

With the [CLI](../cli.md), list the scanners you want to use in the right order.

```bash
dewey scanners file-scanners
dewey libraries edit <library-id> --body '{
  "fileScanners": [{"name": "AudioTagScanner"}, {"name": "AudioFolderScanner"}],
  "combineFileScannerFields": true
}'
```

## Folder names

The folder scanner understands these layouts.

1. `Author/Book/file`
2. `Author/Book/CD 1/file`
3. `Author/Series/Book/file`
4. `Author/Series/Book/CD 1/file`

* A disc folder can be called `CD 1`, `Disc 1`, `Disk 1` or `Part 1`.
* If there's a series folder, there can be more folders above the author, like `Fiction/Author/Series/Book/file`. Without one, `Fiction/Author/Book/file` would be read as a series called "Author".
* Don't put other folders into a book folder. In `Author/Series/Book/Bonus/file`, Dewey would take `Bonus` for the book, `Book` for the series and `Series` for the author.

### Book folders

Book folders can contain more information than just the book title. The following example contains all possible information you can put into a book folder. For book folders, everything except for the title is optional.

```text
Terry Pratchett/Discworld/Vol 4 - 1987 - Mort [B07XK4M2QD] {Ada Moss, Ben Holt}/01.mp3
```

| Information | What Dewey reads |
| --- | --- |
| Author | Terry Pratchett |
| Series | Discworld |
| Position in the series | 4 |
| Release year | 1987 |
| Title | Mort |
| ASIN | B07XK4M2QD |
| Narrators | Ada Moss and Ben Holt |

You can write some of these in different ways.

| Information | How to write it |
| --- | --- |
| Position in the series | `4 - Mort`<br />`4. Mort`<br />`4: Mort`<br />`Vol 4 - Mort`<br />`Mort - Vol 4` |
| Release year | `1987 - Mort`<br />`(1987) - Mort`<br />`Mort (1987)` |
| ASIN | `Mort [B07XK4M2QD]` |
| Narrators, always at the end | `Mort {Ada Moss}`<br />`Mort {Ada Moss, Ben Holt}` |

Instead of `Vol`, you can also write `Vol.`, `Volume` or `Book`. Positions like `0.5` work too. Put a dot, a colon or a separate dash after the position, or it can end up in the title.

### Author folders

You can separate several authors or narrators in these ways.

* `Ada Moss, Ben Holt`
* `Ada Moss; Ben Holt`
* `Ada Moss & Ben Holt`
* `Ada Moss and Ben Holt`

Don't put the last name first, because Dewey reads `Moss, Ada` as two people.

### File names

The folder scanner reads the track number and the track name from the file name.

| Information | How to write it |
| --- | --- |
| Track number | `01.mp3` |
| Track number and name | `01 - Prologue.mp3`<br />`1. Prologue.mp3`<br />`01_Prologue.mp3` |
| Book title and track number | `Good Omens 01.mp3` |
| Disc and track number | `Disc 1 - 01.mp3` |

### Cover images

Put the cover next to the audio files. If the book has disc folders, it can also be next to those.

* **Name:** `cover` or `folder`. If there are both, Dewey uses `cover`.
* **File type:** `jpg`, `jpeg`, `png` or `webp`
* **Size:** up to 16 MiB

If you add or replace an image later, [scan again with **Reanalyze every file**](./maintenance.md#start-a-scan), because Dewey doesn't notice it by itself.

## How files become books

Two files are the same book if they're in the same library, have the same book title and share at least one author.

Dewey plays the files by track number. If the numbers start again on every disc, it plays one disc after the other. If even one file of a book has no track number, or two files on the same disc have the same one, Dewey sorts all of them by disc, and then by folder and file name.

## Tags

The tag scanner reads the following tags. If there is more than one tag for something, the first tag wins.

| In Dewey | MP3 (ID3) | M4B, M4A | FLAC, OGG, Opus |
| --- | --- | --- | --- |
| Book title | `TALB` | <code>&copy;alb</code> | `ALBUM` |
| Authors | `TPE1`, `TPE2` | <code>&copy;ART</code>, `aART` | `ARTIST`, `ALBUMARTIST` |
| Narrators | `TCOM` | <code>&copy;wrt</code> | `COMPOSER` |
| Series | `TXXX:SERIES`, `MVNM`, `TIT1`, `GRP1` | `SERIES`, <code>&copy;mvn</code>, <code>&copy;wrk</code>, <code>&copy;grp</code> | `SERIES`, `MOVEMENTNAME`, `WORK`, `GROUPING` |
| Position in the series | `TXXX:SERIES-PART`, `TXXX:PART`, `MVIN`, `TXXX:CATALOGNUMBER` | `SERIES-PART`, `PART`, <code>&copy;mvi</code>, `CATALOGNUMBER` | `SERIES-PART`, `PART`, `MOVEMENTNUMBER`, `MOVEMENT`, `CATALOGNUMBER` |
| Description | `TDES`, `COMM` | `desc`, <code>&copy;cmt</code> | `PODCASTDESC`, `DESCRIPTION`, `COMMENT` |
| Publisher | `TPUB` | `PUBLISHER`, `LABEL` | `PUBLISHER`, `LABEL` |
| Release date | `TDOR`, `TDRL`, `TDRC` | `ORIGINALDATE`, `RELEASEDATE`, <code>&copy;day</code> | `ORIGINALDATE`, `RELEASEDATE`, `DATE` |
| Track name | `TIT2` | <code>&copy;nam</code> | `TITLE` |
| Track number | `TRCK` | `trkn` | `TRACKNUMBER` |
| Disc number | `TPOS` | `disk` | `DISCNUMBER` |
| Genres | `TCON` | <code>&copy;gen</code> | `GENRE` |
| Language | `TLAN` | `LANGUAGE` | `LANGUAGE` |
| ASIN | `TXXX:ASIN`, `TXXX:AUDIBLE_ASIN` | `ASIN`, `AUDIBLE_ASIN` | `ASIN`, `AUDIBLE_ASIN` |
| ISBN | `TXXX:ISBN` | `ISBN` | `ISBN` |

The position can also be part of the series tag, like `Discworld #3` or `Discworld, Book 3`. If a tag lists several series, separated by semicolons, Dewey uses the first one.

Several authors or narrators are supported using the same syntax as the [author folder name](#author-folders), for example `Ada Moss, Ben Holt`.

## File types

Dewey imports `aac`, `aiff`, `dsf`, `flac`, `m4a`, `m4b`, `m4p`, `mp3`, `ogg`, `opus`, `wav` and `wma` files. Your browser or phone has to be able to play them though. Copy-protected `m4p` files won't play at all.

## Related

- [Troubleshooting](../troubleshooting.md), if a book is missing or looks wrong
- [Library maintenance](./maintenance.md)
- [Metadata](./metadata.md), for what Dewey looks up online
