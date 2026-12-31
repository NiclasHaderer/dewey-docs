---
title: Android app for your audiobook server
sidebar_label: Android app
description: Install the Dewey app on Android, connect it to your server and download books for offline listening.
---

# Android app

## Prerequisites

- Android 8 or newer
- A [running Dewey server](./install/docker.md) that your phone can reach

## Install and connect the app

1. Download `dewey-audiobooks.apk` from the [latest release](https://github.com/NiclasHaderer/dewey-audiobooks/releases) and open it on your phone.
2. Enter the address of your server, like `http://192.168.1.10:5959` or `https://dewey.example.com`. Without `http://` or `https://`, the app defaults to HTTPS.
3. Log in with your Dewey account.

## App only features

The app has a few features that the web app doesn't. Downloads continue when you close the app and can wait for Wi-Fi, and a sleep timer can start by itself at night. You can change the Wi-Fi and sleep timer settings under **Settings > App**.

## Related

- [Troubleshooting](./troubleshooting.md#the-android-app-cant-reach-the-server), if the app can't reach your server
- [Reverse proxy](./install/docker.md#running-behind-a-reverse-proxy), to reach your server from outside your home
