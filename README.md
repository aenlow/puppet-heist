# Puppet heist

![A wooden puppet on strings, alone in a spotlight](share.jpg)

### [Play it now, free, in your browser](https://aenlow.github.io/puppet-heist/)

You are a puppet. Rob the puppet maker in the dark, alone or with up to three friends, and don't let him snip you. Your friends can hear you. So can he.

- Works in Chrome or Edge on a computer with a keyboard and mouse. Wear headphones.
- Nothing to install and no account.
- There is a casino hidden in the theatre. It only ever uses the game’s pretend money. Nothing in the game can be bought with real money.

## Play with friends

One person clicks **Host a game**, then **New run**, and sends the invite link. Press Esc in the game to copy the link again. The host has to keep the game open. Everyone needs the same version, so refresh after an update.

## Is it safe?

It is a web page. It installs nothing, asks for no account, and can't touch files on anyone's computer. The only permission it asks for is your microphone, and only for playing with friends.

- Voices go straight from player to player whenever they can. If two networks won’t connect directly, a relay server passes the sound along, encrypted, so the relay can’t listen in. Nobody’s voice is ever recorded. One monster repeats short bits of what you said; those stay in memory while you play, and you can switch that off in Settings, Sound.
- You can turn on **Clips** in Settings. Then one key saves the last few seconds as a video on your own computer. It has the game’s picture and sound, never anyone’s voice, and it isn’t sent anywhere.
- Only people in your room can hear you. Once everyone is in, untick **Let new friends in** (press Esc) to lock the room.
- Like any game where players connect directly, people in your room could find out your internet address. Share room links with friends, not in public.
- A free public service, PeerJS, introduces the players to each other and runs that relay. A Google server helps each browser work out its own address. Neither gets your save, and neither can hear you.

## Found a bug?

Press Esc and click **Copy bug report**.

## Updating this page

Drag everything from the new zip onto **Add file, Upload files**, then click **Commit changes**. All the files sit side by side, with no folders. If there is still a `data` folder from an older version, the game no longer uses it. If you move the game to a different address, the picture people see when you share the link has to be pointed at the new one.

## Libraries

[three.js](https://threejs.org) and [PeerJS](https://peerjs.com), both MIT licensed. Fonts: Caveat Brush, Bowlby One and Oswald, SIL Open Font License.

The game itself, with its art, sounds and code, is not open source. All rights reserved.
