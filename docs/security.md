---
title: How Dewey keeps your server secure
sidebar_label: Security
description: See what Dewey and its container do to protect your data, and what you can add to make your server even more secure.
---

# Security

Since everyone is getting hacked at the moment, I think it is important to detail what Dewey does stop this from happening to you and what you can do to keep it that way. All of it is optional reading and the install guide already has everything you need to run Dewey safely, also when you [put it online](./install/docker.md#running-behind-a-reverse-proxy).

## Security measurements taken on the Server

- **Passwords** are only stored as Argon2id hashes, so nobody can read them, not even you.
- **Guessing passwords** is slow, because Dewey only allows 10 attempts per minute for each user and network.
- **Registration** closes after the first account. After that, only you decide who gets one, unless you [let people sign up themselves](./users.md#let-people-sign-up-themselves). Either way, you choose [which libraries they can use](./users.md#share-libraries-with-other-users).
- **Changes to accounts** need your own password again. If someone gets to a browser where you're logged in as an admin, they can't take over an account or make anyone an admin.
- **Changing your password** logs out your other devices, unless you untick it. You can also [revoke all your access tokens](./users.md#change-your-password) at the same time.
- **Access tokens** can't change your password, manage users or create other tokens, so a leaked one can't be used to take over your account.
- **The database and the signing key** are created so that only the user of the server can read them.
- **Audio files and images** are sent with a policy that stops the browser from running scripts that might be embedded within them.
- **Downloads** from addresses in private networks are refused, which makes it hard to misuse Dewey to reach other devices in your home network.
- **The Kotlin, Go and TypeScript code** is scanned for security problems with CodeQL for every pull request and once a week.

## Extra security through Docker

The image is built so that someone who breaks into Dewey can do as little as possible.

- **No root.** The server runs as uid `65532`, an ordinary user without special rights.
- **No shell and no package manager.** The image is based on [distroless](https://github.com/GoogleContainerTools/distroless), so it only has Java, Dewey and the libraries they need.
- **Read-only audiobooks.** Dewey never writes to them, so the install guide mounts them with `:ro`.

### Makeing the image even more secure

Docker gives every container rights that Dewey was engineered to not need. The examples for [Docker](./install/docker.md) and [unRAID](./install/unraid.md) already take them away. If you write your own Compose file, add these lines to the service.

```yaml
    read_only: true
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    tmpfs:
      - /tmp:exec,mode=1777,size=64m
```

| Setting | What it prevents |
| --- | --- |
| `read_only` | Changing the files of the image. Only `/data` and `/tmp` stay writable. |
| `cap_drop` | Using special rights of the Linux kernel, even as root |
| `no-new-privileges` | Getting more rights by starting another program |

Don't drop the `exec` on `/tmp`. Dewey unpacks its native libraries there and has to load them, but Docker mounts a tmpfs with `noexec` unless you ask. The long `type: tmpfs` syntax can't do this, so stick with the short one.

## Keep Dewey off the internet

If Dewey is only for you, you may not need to put it online at all. With a VPN like WireGuard or Tailscale you can reach it from anywhere, and nobody else can.

## Give out as little access as possible

- Only make someone an admin if you trust them with the server. To pick library folders, admins can browse the names of all folders the server can read. With Docker, those are the folders inside the container, so nothing of your machine except what you mounted.
- Use [access tokens](./users.md#use-access-tokens-for-scripts) for scripts and AI agents instead of your password, and limit them to what they need.

## Protect the data folder

Treat `/data` and its backups like a password. The key that signs all logins, `jwt.pem`, is in there, so whoever has the folder can log in as anyone.

If you think someone got hold of it:

1. Delete the key and restart the server. Dewey creates a new key, so everyone has to log in once more and all access tokens stop working.

   ```bash
   docker stop dewey
   docker run --rm --volumes-from dewey busybox rm /data/jwt.pem
   docker start dewey
   ```

2. Have everyone change their password, because weak passwords can be guessed from the hashes.
3. Replace the access tokens in your scripts.

## Related

- [Docker](./install/docker.md)
- [Users and access](./users.md)
- [Backups and updates](./backup.md)
