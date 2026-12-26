# Earshot

Chat with whoever is on the same wifi: https://fordpepper.github.io/earshot/

Static page, no backend, no database. Messages travel over WebRTC between devices and live only in open tabs.
Public Nostr relays (via [trystero](https://github.com/dmotz/trystero)) carry the encrypted handshake, a public IP
lookup names the network's room, and STUN is used for invite links. None of them see messages.

Bundled: trystero (MIT), qrcode-generator (MIT), Anybody (OFL).
