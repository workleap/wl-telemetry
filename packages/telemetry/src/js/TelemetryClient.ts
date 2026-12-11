import type { HoneycombInstrumentationClient } from "@workleap/honeycomb";
import type { LogRocketInstrumentationClient } from "@workleap/logrocket";
import type { TelemetryContext } from "@workleap-telemetry/core";
import type { MixpanelClient } from "@workleap/mixpanel";

/**
 * @see {@link https://workleap.github.io/wl-telemetry}
 */
export interface TelemetryClient {
    /**
     * @see {@link https://workleap.github.io/wl-telemetry}
     */
    get logRocket(): LogRocketInstrumentationClient | undefined;

    /**
     * @see {@link https://workleap.github.io/wl-telemetry}
     */
    get honeycomb(): HoneycombInstrumentationClient | undefined;

    /**
     * @see {@link https://workleap.github.io/wl-telemetry}
     */
    get mixpanel(): MixpanelClient | undefined;

    /**
     * The context shared by the platforms: its telemetry id and device id are the ones set on every Honeycomb span, LogRocket session and Mixpanel event.
     * @see {@link https://workleap.github.io/wl-telemetry}
     */
    get telemetryContext(): TelemetryContext | undefined;
}

export class TelemetryClientImpl implements TelemetryClient {
    readonly #logRocketClient?: LogRocketInstrumentationClient;
    readonly #honeycombClient?: HoneycombInstrumentationClient;
    readonly #mixpanelClient?: MixpanelClient;
    readonly #telemetryContext?: TelemetryContext;

    constructor(logRocketClient?: LogRocketInstrumentationClient, honeycombClient?: HoneycombInstrumentationClient, mixpanelClient?: MixpanelClient, telemetryContext?: TelemetryContext) {
        this.#logRocketClient = logRocketClient;
        this.#honeycombClient = honeycombClient;
        this.#mixpanelClient = mixpanelClient;
        this.#telemetryContext = telemetryContext;
    }

    get logRocket() {
        return this.#logRocketClient;
    }

    get honeycomb() {
        return this.#honeycombClient;
    }

    get mixpanel() {
        return this.#mixpanelClient;
    }

    get telemetryContext() {
        return this.#telemetryContext;
    }
}
