// tamagui.config.ts
import { config as baseConfig } from "@tamagui/config";
import { createTamagui } from "tamagui";

export const config = createTamagui(baseConfig);

export type AppConfig = typeof config;
