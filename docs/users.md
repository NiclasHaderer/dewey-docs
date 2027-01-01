---
title: Share audiobooks with family and friends
sidebar_label: Users and access
description: Share your libraries with family and friends, create access tokens for scripts, change your password and log out other devices.
---

# Users and access

I would recommend you give everyone who listens their own account. That way, Dewey remembers progress and ratings for each person, and you decide which libraries they can use. Only admins can create and manage accounts. Access tokens, passwords and logging out devices are relevant for everyone.

## Share libraries with other users

1. Go to **Settings > Users** and click **Create new user**.
2. Pick a name and a password. They can change both later.
3. Choose what they can do with each library.
4. Enter your own password and click **Create**.

<ThemedImage
  alt="The form to create a user. Jonas can read and write the Fiction library, only read the Kids library and has no access to Non-fiction."
  width={2880}
  height={2504}
  sources={{ light: '/img/create-user-light.webp', dark: '/img/create-user-dark.webp' }}
/>

| Access | What it allows |
| --- | --- |
| No access | Nothing, they don't even see the library |
| Read only | Listen, download, and keep their own progress and ratings |
| Read & write | Also edit and match books, authors and series |
| Admin rights | Read and write every library, and manage users, libraries, jobs and the server settings |

When you create a new library, only admins can see it until you give other people access.

If someone forgets their password, pick **Change password** in their menu and set a new one. You can log out all their devices and revoke their access tokens at the same time.

If you delete a user, their progress and ratings are deleted too.

### Let people sign up themselves

Go to **Settings > Server** and turn on **Anyone can create an account**. Then anyone who can reach your server can sign up, but they don't see any library until you give them access. You can turn it off again at any time, and the accounts people already created stay.

## Use access tokens for scripts

Scripts, [AI agents](./ai-agents.md) and the [CLI](./cli.md) log in with an access token, so you never have to give them your password.

1. Go to **Settings > Access tokens** and click **Create token**.
2. Give it a name, and choose when it expires.
3. To limit it to some libraries or make it read only, set **Libraries** to **Selected**.
4. Enter your password, click **Create token** and copy the token.

<ThemedImage
  alt="The form to create an access token. The token AI agent expires in 90 days, has no admin rights and can only read two of the three libraries."
  width={2880}
  height={2720}
  sources={{ light: '/img/create-token-light.webp', dark: '/img/create-token-dark.webp' }}
/>

A token can never do more than your own account. It also can't change your password, manage users, let people sign up themselves or create other tokens, not even with admin rights.

## Change your password

Go to **Settings > Account** and click **Password**.

<ThemedImage
  alt="The form to change your password. Log out other devices is ticked, Revoke access tokens is not."
  width={2880}
  height={1960}
  sources={{ light: '/img/change-password-light.webp', dark: '/img/change-password-dark.webp' }}
/>

By default, this logs out your other devices, but your access tokens keep working. If someone else might know your password, tick **Revoke access tokens** as well. You then have to create new ones for your scripts and the CLI.

## Log out other devices

Under **Settings > Account** you can see where you're logged in, and log out devices you no longer use. If you don't use a device for 30 days, it's logged out automatically.

<ThemedImage
  alt="The list of devices you're logged in on. Every device except the current one has a button to log it out."
  width={3392}
  height={896}
  sources={{ light: '/img/logged-in-devices-light.webp', dark: '/img/logged-in-devices-dark.webp' }}
/>

## Related

- [CLI](./cli.md)
- [AI agents](./ai-agents.md)
- [Security](./security.md)
