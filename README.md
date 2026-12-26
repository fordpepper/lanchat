# lanchat

Chat with whoever is on the same wifi: https://fordpepper.github.io/lanchat/

```
                  lanchat

   linux-7f3  who has the good charger
 pixel-7-c02  me. it's behind the sofa
╭──────────────────────────────────────╮
│ say something                        │
╰──────────────────────────────────────╯
 you       linux-7f3
 here      pixel-7-c02
 invite    copy link
 history   clear
```

No account, no server, no database. Messages go straight between browsers over WebRTC and are saved on each device.

- Open the page and others on the wifi show up. If a firewall gets in the way, send them the link.
- Names come from the kind of device plus part of an id the device keeps. Colors never clash with anyone else present.
- Introductions go encrypted through public MQTT relays (HiveMQ, EMQX). A public IP lookup and STUN help devices on one network find each other. None of them see messages.

`index.html` is the whole app. No build step.
