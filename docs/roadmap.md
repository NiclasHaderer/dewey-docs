---
description: See which features are planned for Dewey
---

# Roadmap

This is what I'd like to build next in (somewhat) random order. As always, no promises and no dates.

1. **Plugins:** Bring your own [file scanners](./library/organize.md#file-scanners) and [metadata agents](./library/metadata.md#choose-the-metadata-providers).
2. **A native iOS app.** Since I already built most of the abstractions needed for the Android app, I hope that this will not be too long.
3. Getting the Android/IOS apps into their respective app stores. 
4. **Android Auto and Apple CarPlay.**
5. **Native apps for Windows, Linux and macOS.** This one is pretty low prio, because the web app already does most things, including downloads
6. **Running the server natively** Windows and macOS. Linux support will probably stay docker only, since this is the best way of running Dewey on Linux.
7. **Automatic backups before upgrading.** Until then, [make a backup yourself](./backup.md#make-a-backup) before you switch to a new version.
8. **Chapter covers.** Some of the nicer audiobooks have chapter covers. We currently ignore those
9. **Sorting and filtering books.** Books are currently only listed alphabetically. I would like some filtering and sorting ui there.
10. **Better ignore rules.** Right now, a [`.deweyignore`](./library/organize.md#ignore-a-folder) file always hides its whole folder. Ideally a `.deweyignore` would work the same as a `.gitignore`, so you can write rules like `*.wav` or `samples/`.
11. **Internationalization.** Dewey is currently only available in English. I would like to translate the web and Android apps into other languages.
