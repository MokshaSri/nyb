import { LinearGradient } from "@tamagui/linear-gradient";
import React from "react";
import { TamaguiProvider, Text, Theme, YStack } from "tamagui";
import { config } from "../../tamagui.config";

export default function RainbowBingoPage() {
  return (
    <TamaguiProvider config={config}>
      <Theme name="light">
        <YStack
          flex={1}
          justifyContent="center"
          alignItems="center"
          backgroundColor="$background"
        >
          {/* Gradient applied directly to text */}
          <LinearGradient
            colors={[
              "#ff0040",
              "#ff7a00",
              "#ffd400",
              "#35e600",
              "#00c2ff",
              "#7a00ff",
            ]}
            start={[0, 0]}
            end={[1, 0]}
          >
            <Text
              fontSize={96}
              fontWeight="900"
              letterSpacing={4}
              // this is the trick: make text transparent, gradient shows through
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text", // iOS/web
                color: "transparent",
              }}
            >
              BINGO
            </Text>
          </LinearGradient>
        </YStack>
      </Theme>
    </TamaguiProvider>
  );
}
