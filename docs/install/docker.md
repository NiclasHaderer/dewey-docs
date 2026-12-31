---
title: Install the audiobook server with Docker Compose
sidebar_label: Docker
description: Install Dewey with Docker or Docker Compose, and put it behind a reverse proxy to reach it over HTTPS.
keywords: [deploy, setup]
---

import TabItem from '@theme/TabItem'
import Tabs from '@theme/Tabs'

# Docker

The server and the web app come in one image, `ghcr.io/niclashaderer/dewey-audiobooks`. This page shows how to start it and how to reach it over HTTPS.

## Prerequisites

- Docker on an `amd64` or `arm64` machine
- A folder with your audiobooks

## Choose a version

Dewey publishes multiple different tags to the Docker registry.

| Tag | What you get |
| --- | --- |
| `main` | The latest changes. It's rebuilt with every change that is merged, so you get new features (and bugs) first. |
| `latest` | The latest release. |
| `v1.2.3` | Exactly this release. Nothing changes until you change the number yourself. All released versions can be seen on the [releases page](https://github.com/NiclasHaderer/dewey-audiobooks/releases). |


You can always upgrade to a newer version, but downgrading is not always possible. Make a [backup](../backup.md) before you switch. Automatic backups before upgrading are on the [roadmap](../roadmap.md).

## Starting Dewey

| In container path | What it holds |
| --- | --- |
| `/data` | The location of the database and the signing key. It has to be writable, and it is what you can/should [back up](../backup.md). |
| `/audiobooks` | Your audiobooks. Dewey currently only reads them, so you can mount them as read-only. |

1. Create a folder for Dewey's data. It has to belong to [the user Dewey runs as](#user-and-permissions).

   ```bash
   sudo mkdir -p <path to your data folder>
   sudo chown 65532:65532 <path to your data folder>
   ```

2. Copy the example and replace the templates `<>`

   <Tabs>
   <TabItem value="compose" label="Docker Compose" default>

   ```yaml title="compose.yaml"
   services:
     dewey:
       image: ghcr.io/niclashaderer/dewey-audiobooks:latest
       container_name: dewey
       restart: unless-stopped
       # Nothing can change the files of the image
       read_only: true
       # Dewey needs none of the special rights Docker gives to containers
       cap_drop:
         - ALL
       # Programs in the container can't get more rights later
       security_opt:
         - no-new-privileges:true
       # Dewey loads its native libraries from /tmp, which only works with exec
       tmpfs:
         - /tmp:exec,mode=1777,size=64m
       ports:
         - "5959:5959"
       environment:
         TZ: <your time zone, like Europe/Berlin>
       volumes:
         # Your accounts and listening progress
         - <path to your data folder>:/data
         # ro means that Dewey can only read your audiobooks
         - <path to your audiobooks>:/audiobooks:ro
         # Optional, add a line like this for every other folder
         - <path to more audiobooks>:/more-audiobooks:ro
   ```

   </TabItem>
   <TabItem value="run" label="Docker run">

   ```bash title="bash"
   docker run -d \
     --name dewey \
     --restart unless-stopped \
     --read-only \
     --cap-drop ALL \
     --security-opt no-new-privileges:true \
     --tmpfs /tmp:exec,mode=1777,size=64m \
     -p 5959:5959 \
     -e TZ="<your time zone, like Europe/Berlin>" \
     -v "<path to your data folder>:/data" \
     -v "<path to your audiobooks>:/audiobooks:ro" \
     -v "<path to more audiobooks>:/more-audiobooks:ro" \
     ghcr.io/niclashaderer/dewey-audiobooks:latest
   ```

   </TabItem>
   </Tabs>

3. Start Dewey with docker or docker compose.
4. Open `http://<your-server>:5959` and register. The first account will be an admin. After that, signups are disabled unless you [turn them on](../users.md#share-libraries-with-other-users).
5. [Create your first library](../library/organize.md).

If you want to fine tune your server more, see the settings in [Server configuration](../configuration.md), this is, however, not necessary.

## User and permissions

Many images run as root, or let you pick a user with `PUID` and `PGID`. Dewey runs as uid `65532`, or the user you set with `user: "1000:1000"`. This user needs different access to your folders.

### Data folder

Dewey has to write to it, so it should belong to the user Dewey runs as. Set the owner after you create the folder, and again if you change `user`. In that case, use your own numbers instead of `65532:65532`.

```bash
sudo chown -R 65532:65532 <path to your data folder>
```

### Audiobooks

If Dewey isn't allowed to read your audiobooks, give the Dewey container the same group as your audiobook files.

1. Run `ls -ln <path to your audiobooks>` on your server. The fourth column is the number of the group, for example `1000`.
2. Add that number to your `compose.yaml` and start Dewey again. With `docker run`, use `--group-add 1000`.

   ```yaml title="compose.yaml"
   services:
     dewey:
       group_add:
         - "1000"
   ```

## Running behind a reverse proxy

Dewey doesn't do HTTPS on its own. You need a reverse proxy like Traefik, Caddy or nginx in front of it.

1. Tell Dewey about the proxy.

   ```yaml
       environment:
         DEWEY_TLS: "true"
         DEWEY_TRUSTED_PROXIES: "1"
   ```

   `DEWEY_TLS` makes the login cookie HTTPS-only

   `DEWEY_TRUSTED_PROXIES` configures how many proxies are in front of Dewey, so with a single one it's `1`. Dewey needs it to see who is guessing passwords.

2. Point the proxy to Dewey. Make sure it forwards the real IP address of the client in `X-Forwarded-For`, because Dewey uses it to limit wrong passwords. This is an example for nginx.

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:5959;
       client_max_body_size 25m;
       proxy_http_version 1.1;
       proxy_set_header Host $host;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";
   }
   ```

3. Log in through the proxy and look at `docker logs dewey`. If it says `DEWEY_TRUSTED_PROXIES is not set`, the setting from step 1 is missing.

## Related

- [Troubleshooting](../troubleshooting.md)
- [Organizing your files](../library/organize.md)
- [Backups and updates](../backup.md)
- [Security](../security.md), for what protects your server and how to lock it down further
