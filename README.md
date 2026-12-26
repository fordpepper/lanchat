# psst

Chat with whoever is on the same wifi: https://fordpepper.github.io/psst/

```
              psst

     mia  who has the good charger
   jonas  me. it's behind the sofa
╭────────────────────────────────────╮
│ say something                      │
╰────────────────────────────────────╯
 name      mia
 here      jonas
 invite    link   code   offline
 history   clear
```

No account, no server, no database. Messages go straight between browsers over WebRTC and are saved on each device.

- **Same wifi, online:** open the page, others show up. If a firewall or router gets in the way, use `link` or `code`.
- **No internet:** open the page once while online and it is kept on the device. Later, press `offline` on both devices, scan one screen with the other device, then hold the answer up to the first one's camera.
- Introductions go encrypted through public MQTT relays (HiveMQ, EMQX). A public IP lookup and STUN help devices on one network find each other. None of them see messages.

`index.html` is the whole app. `qr.js` is a bundle of [qr](https://github.com/paulmillr/qr) (MIT), loaded only for codes. No build step.
