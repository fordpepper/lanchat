# lanchat

Chat with whoever is on the same wifi: https://fordpepper.github.io/lanchat/

```
                  lanchat

 f3qZ0a+B  who has the good charger
 wCk9/2Lm  me. it's behind the sofa
╭──────────────────────────────────────╮
│ say something                        │
╰──────────────────────────────────────╯
 you       f3qZ0a+B
 here      wCk9/2Lm
 invite    copy link
 history   clear
```

No account, no server, no database. Messages go straight between browsers over WebRTC and are saved on each device.

- Open the page and others on the wifi show up. If a firewall gets in the way, send them the link.
- Names are the start of a random id the device keeps, in base64. Colors never clash with anyone else present.
- Introductions go encrypted through public MQTT relays (HiveMQ, EMQX). A public IP lookup and STUN help devices on one network find each other. None of them see messages.

`index.html` is the whole app. No build step.
