---
title: Server configuration and environment variables
sidebar_label: Server configuration
description: Look up the environment variables of the Dewey server, their defaults and how to use a configuration file.
---

# Server configuration

Dewey runs fine without any configuration, so you can skip this page if you want.

You can change a setting in two places:

- **Environment variables** in your `compose.yaml` or `docker run` command. This is the simplest way, and the guides in these docs use it.
- **A [configuration file](#configuration-file)** in your data folder. It's optional. Almost everything that can be done using environment variables can also be done using the config file.

Dewey only reads the configuration file and environment variables on startup, so make sure to restart Dewey after changing any values.

## Environment variables

| Variable                   | Default | What it does                                                                                                                                                                                           |
| -------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DEWEY_TLS`                | `false` | Marks the login cookie as secure. Set it to `true` if you use HTTPS through a [reverse proxy](./install/docker.md#running-behind-a-reverse-proxy).                                                     |
| `DEWEY_TRUSTED_PROXIES`    | `0`     | How many [reverse proxies](./install/docker.md#running-behind-a-reverse-proxy) are in front of Dewey. Leave it at `0` if you have none. A wrong number breaks the limit for wrong passwords.           |
| `DEWEY_ALLOW_NEW_SIGNUPS`  | `false` | Controls if new users can register themselves. The very first account can always register, and after that [admins can add users](./users.md#share-libraries-with-other-users) even with this disabled. |
| `DEWEY_SCAN_THREADS`       | `0`     | How many threads are scanning your audiobook files at once. Setting this to `0` defaults to `min(max(cpu_cores - 1, 2), 6)`. Use a lower number for hard disks.                                               |
| `DEWEY_SETTLE_MILLIS`      | `2000`  | How long does an audio file have to stay unchanged before Dewey reads it, in milliseconds. Raise it if files are imported while they are still being copied.                                                        |
| `DEWEY_BATCH_QUIET_MILLIS` | `1000`  | How long Dewey waits for more file changes before it batches them together, in milliseconds.                                                                                                           |
| `DEWEY_PORT`               | `5959`  | The port the server listens on.                                                                                                                                                                        |
| `DEWEY_DATA_DIR`           | `/data` | Where the database and the signing key are stored.                                                                                                                                                     |
| `DEWEY_CONFIG_PATH`        | not set | Where the [configuration file](#configuration-file) is, if it's not in the data folder.                                                                                                                |
| `TZ`                       | UTC     | The time zone of the server, like `Europe/Berlin`.                                                                                                 |

## Configuration file

Dewey doesn't create this file. If you want to configure Dewey using a configuration file instead of environment variables, create `dewey-config.yaml` in your data folder, next to `dewey.db`.

```yaml title="dewey-config.yaml"
tls: true
trustedProxies: 1
scanThreads: 2
```

This does the same as setting `DEWEY_TLS`, `DEWEY_TRUSTED_PROXIES` and `DEWEY_SCAN_THREADS`. The keys of this file are the environment variables without `DEWEY_` and in camel case.

- If a setting is set in both places, the environment variable wins.
- `TZ`, `DEWEY_DATA_DIR` and `DEWEY_CONFIG_PATH` only work as environment variables.
- To keep the file somewhere else, create it and set `DEWEY_CONFIG_PATH` to its path in the container. Dewey then only looks there, and doesn't start if the file is missing.

## Related

- [Docker](./install/docker.md)
- [Security](./security.md)
