import React from "react";
import { Image, Pressable, Text } from "react-native";
import { artwork } from "../catalog";
import { C } from "../theme";

export function Label({ children, style = {} }: any) {
  return <Text style={{ color: C.text, fontSize: 14, ...style }}>{children}</Text>;
}

export function Btn({ children, onPress, primary = false, style = {}, testID, accessibilityLabel }: any) {
  return (
    <Pressable
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      onPress={onPress}
      style={({ hovered }: any) => ({
        backgroundColor: primary ? C.green : hovered ? "#30372d" : "#20251f",
        borderRadius: 7,
        paddingHorizontal: 18,
        paddingVertical: 12,
        ...style,
      })}
    >
      <Label style={{ color: primary ? "#172011" : C.text, fontWeight: "600" }}>
        {children}
      </Label>
    </Pressable>
  );
}

export function Cover({ id, width, height, wide = false }: { id: number; width: any; height: number; wide?: boolean }) {
  return (
    <Image
      source={{ uri: artwork(id, wide) }}
      resizeMode="cover"
      style={{ width, height, borderRadius: 7 }}
    />
  );
}

