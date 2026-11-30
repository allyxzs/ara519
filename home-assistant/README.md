# Home Assistant and MQTT integration

The project is safe to preview without physical devices. When configured, the server can send the allow-listed actions to Home Assistant and publish them to MQTT. Keep broker credentials and the long-lived Home Assistant token in server environment variables; never expose either to the browser.

## Home Assistant

Set `HOME_ASSISTANT_URL` and `HOME_ASSISTANT_TOKEN`, then map only the entities you own:

- `HA_ENTITY_LIVING_LIGHT` — e.g. `light.living_room`
- `HA_ENTITY_BED_LIGHT` — e.g. `light.bedroom_lamp`
- `HA_ENTITY_LIVING_CLIMATE` — e.g. `climate.living_room`
- `HA_ENTITY_FRONT_DOOR` — e.g. `lock.front_door`
- `HA_ENTITY_CURTAINS` — e.g. `cover.living_room`
- `HA_ENTITY_ALL_LIGHTS` — a light group for the all-off scene

`lib/home-assistant.ts` maps known action IDs to a short service allowlist. Unknown actions or unmapped entities are ignored. Do not use an administrator token; create a dedicated account and test with noncritical devices first. The UI's confirmation is an additional interaction step, not an authentication boundary.

## MQTT

Set `MQTT_URL`, `MQTT_USERNAME`, and `MQTT_PASSWORD` on the server. The bridge publishes JSON to `ara519/action/<device-id>` by default, or to the prefix set in `MQTT_TOPIC_PREFIX`. Example payload:

```json
{"action":"dim","value":"20%","at":"2026-11-30T12:00:00.000Z"}
```

Use a broker ACL so only the ARA service account can publish to the relevant topics. Keep the topic consumers limited to your approved devices.

## Optional command normalization

`LLM_BASE_URL`, `LLM_API_KEY`, and `LLM_MODEL` enable an OpenAI-compatible chat completions endpoint. Only a fixed set of phrases is accepted from the model. The local parser remains authoritative and critical actions still require confirmation. Without these settings, command parsing stays local.

The “Testar alerta” control is a UI simulation. Door-state monitoring and real anomaly alerts require a trusted Home Assistant sensor or automation to feed the application.
