# Puppet heist

A first-person co-op horror comedy that runs in the browser. You are a puppet. Rob the puppet maker, and don't let him snip you.

## Put it online with GitHub Pages

There is nothing to build.

1. Create a **public** repository named `puppet-heist`, with nothing in it.
2. Unzip `puppet-heist.zip` and open the `puppet-heist` folder.
3. Select **everything inside it**, not the folder itself. Drag it onto **uploading an existing file**, then click **Commit changes**.
4. Open **Settings**, then **Pages**. Under Source choose **Deploy from a branch**. Under Branch choose **main** and **/ (root)**, then click **Save**.
5. After a minute or two, open `https://YOUR-USERNAME.github.io/puppet-heist/`.

To update later, drag everything from the new zip in the same way. All the files sit side by side, with no folders. If your repository still has a `data` folder from an older version, the game no longer uses it.

## Play with friends

Up to four players. One person clicks **Play with friends**, then **Host a new run**, and sends the invite link. Press Esc in the game to copy the link again. The host has to keep the game open. Everyone needs the same version, so refresh after an update.

Use Chrome or Edge on a computer, with headphones.

## Is it safe?

It is a web page. It installs nothing, asks for no account, and can't touch files on anyone's computer. The only permission it asks for is your microphone, and only for playing with friends.

- Voices go straight from player to player whenever they can. If two networks won’t connect directly, a relay server passes the sound along, encrypted, so the relay can’t listen in. Nothing is recorded. One monster repeats short bits of what you said; those stay in memory while you play, and you can switch that off in Settings, Sound.
- Only people in your room can hear you. Once everyone is in, untick **Let new friends in** (press Esc) to lock the room.
- Like any game where players connect directly, people in your room could find out your internet address. Share room links with friends, not in public.
- A free public service, PeerJS, introduces the players to each other and runs that relay. A Google server helps each browser work out its own address. Neither gets your save, and neither can hear you.

## Found a bug?

Press Esc and click **Copy bug report**.

## Libraries

[three.js](https://threejs.org) and [PeerJS](https://peerjs.com), both MIT licensed. Fonts: Caveat Brush, Bowlby One and Oswald, SIL Open Font License.
