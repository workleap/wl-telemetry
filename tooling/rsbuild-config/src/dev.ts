import { defineConfig, type RsbuildConfig, type ServerConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";
import { defineEnvironmentVariables, type EnvironmentVariables } from "./environmentVariables.ts";

export interface DefineDevConfigOptions {
    host?: string;
    port?: number;
    // The certificate to serve the application over HTTPS.
    https?: ServerConfig["https"];
    // The variables to expose on "process.env".
    environmentVariables?: EnvironmentVariables;
}

export function defineDevConfig(options: DefineDevConfigOptions = {}): RsbuildConfig {
    const { host = "localhost", port = 8080, https, environmentVariables = {} } = options;

    return defineConfig({
        mode: "development",
        dev: {
            assetPrefix: "/",
            lazyCompilation: false,
            hmr: true
        },
        server: {
            https,
            host,
            port,
            historyApiFallback: true
        },
        source: {
            entry: {
                index: path.resolve("./src/index.tsx")
            },
            define: defineEnvironmentVariables(environmentVariables)
        },
        output: {
            target: "web",
            minify: false,
            sourceMap: {
                js: "cheap-module-source-map",
                css: true
            }
        },
        html: {
            template: path.resolve("./public/index.html")
        },
        plugins: [pluginReact({ fastRefresh: true })]
    });
}
