---
title: Install the audiobook server on unRAID
sidebar_label: unRAID
description: Install Dewey on unRAID with the Docker tab or the Compose Manager plugin.
---

import TabItem from '@theme/TabItem'
import Tabs from '@theme/Tabs'

# unRAID

Follow the [Docker guide](./docker.md) to install Dewey. This page only covers some Unraid specific differences.

## Data folder

Files in unRAID shares usually belong to the user `99:100`, so run Dewey as that user instead of `65532`. Create the data folder for it in the unRAID terminal and change the user. Without this, Dewey will not be able to write to the data directory.

```bash
mkdir -p /mnt/user/appdata/dewey
chown 99:100 /mnt/user/appdata/dewey
```

## Container

<Tabs>
<TabItem value="docker-tab" label="Docker tab" default>

1. Go to **Docker > Add Container** and turn on **Advanced View**.
2. Fill in the fields.

   | Field | Value |
   | --- | --- |
   | Name | `dewey` |
   | Repository | `ghcr.io/niclashaderer/dewey-audiobooks:latest` |
   | Icon URL | `https://dewey-audiobooks.com/img/icon.png` |
   | WebUI | `http://[IP]:[PORT:5959]/` |
   | Extra Parameters | The line below this table |

   ```text
   --user 99:100 --restart unless-stopped --read-only --cap-drop ALL --security-opt no-new-privileges:true --tmpfs /tmp:exec,mode=1777,size=64m
   ```

3. Click **Add another Path, Port, Variable, Label or Device** for each of these.

   | Type | Container | Host |
   | --- | --- | --- |
   | Port | `5959` | `5959`, or any free port |
   | Path | `/data` | `/mnt/user/appdata/dewey` |
   | Path | `/audiobooks` | The share/folder with your audiobooks, with access mode **Read Only** |

</TabItem>
<TabItem value="compose" label="Compose Manager">

Create a stack with the `compose.yaml` from the [Docker guide](./docker.md#starting-dewey). Use `/mnt/user/appdata/dewey` as the data folder and add these lines to it.

```yaml title="compose.yaml"
services:
  dewey:
    user: "99:100"
    labels:
      net.unraid.docker.icon: https://dewey-audiobooks.com/img/icon.png
      net.unraid.docker.webui: http://[IP]:[PORT:5959]/
```

</TabItem>
</Tabs>

Once Dewey runs, [register and create your first library](./docker.md#starting-dewey) as in the Docker guide.
