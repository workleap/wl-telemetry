import { defineConfig, type RsbuildConfig } from "@rsbuild/core";
import { pluginImageCompress } from "@rsbuild/plugin-image-compress";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";
import { defineEnvironmentVariables, type EnvironmentVariables } from "./environmentVariables.ts";

export interface DefineBuildConfigOptions {
    // The variables to expose on "process.env".
    environmentVariables?: EnvironmentVariables;
}

export function defineBuildConfig(options: DefineBuildConfigOptions = {}): RsbuildConfig {
    const { environmentVariables = {} } = options;

    return defineConfig({
        mode: "production",
        source: {
            entry: {
                index: path.resolve("./src/index.tsx")
            },
            define: defineEnvironmentVariables(environmentVariables)
        },
        output: {
            target: "web",
            distPath: {
                root: path.resolve("./dist")
            },
            cleanDistPath: true,
            assetPrefix: "/",
            minify: true,
            sourceMap: {
                js: "source-map",
                css: true
            },
            // The polyfills come from the "core-js" dependency of this package.
            polyfill: "usage"
        },
        splitChunks: {
            preset: "per-package",
            chunks: "all"
        },
        html: {
            template: path.resolve("./public/index.html")
        },
        plugins: [pluginReact({ fastRefresh: false }), pluginImageCompress(["jpeg", "png", "ico", "svg"])]
    });
}
