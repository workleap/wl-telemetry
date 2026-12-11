---
order: 190
label: TelemetryClient
toc:
    depth: 2-3
---

# TelemetryClient

!!!warning
Don't create your own instance of `TelemetryClient`, use the `initializeTelemetry` function instead.
!!!

## Reference

```ts
const client = new TelemetryClient(logRocketClient?, honeycombClient?, mixpanelClient?, telemetryContext?);
```

### Parameters

- `logRocketClient`: An optional [LogRocketInstrumentationClient](./LogRocketInstrumentationClient.md) instance.
- `honeycombClient`: An optional [HoneycombInstrumentationClient](./HoneycombInstrumentationClient.md) instance.
- `mixpanelClient`: An optional [MixpanelClient](./MixpanelClient.md) instance.
- `telemetryContext`: An optional telemetry context.

### Getters

- `logRocketClient`: Return the [LogRocketInstrumentationClient](./LogRocketInstrumentationClient.md) instance.
- `honeycombClient`: Return the [HoneycombInstrumentationClient](./HoneycombInstrumentationClient.md) instance.
- `mixpanelClient`: Return the [MixpanelClient](./MixpanelClient.md) instance.
- `telemetryId`: Return the telemetry id set on every Honeycomb span, LogRocket session and Mixpanel event.
- `deviceId`: Return the device id set on every Honeycomb span, LogRocket session and Mixpanel event.

## Usage

### LogRocket instrumentation client

```ts !#5-7
import { useTelemetryClient } from "@workleap/telemetry/react";

const client = useTelemetryClient();

client.logRocket.registerGetSessionUrlListener(sessionUrl => {
    console.log(sessionUrl);
});
```

### Honeycomb instrumentation client

```ts !#5-7
import { useTelemetryClient } from "@workleap/telemetry/react";

const client = useTelemetryClient();

client.honeycomb.setGlobalSpanAttributes({
    "app.user_id": "123"
});
```

### Mixpanel client

```ts !#5-7
import { useTelemetryClient } from "@workleap/telemetry/react";

const client = useTelemetryClient();

client.mixpanel.setGlobalEventProperties({
    "User Id": "123"
});
```

### Telemetry id and device id

```ts !#5-6
import { useTelemetryClient } from "@workleap/telemetry/react";

const client = useTelemetryClient();

const telemetryId = client.telemetryId;
const deviceId = client.deviceId;
```
