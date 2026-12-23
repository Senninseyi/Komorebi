import React from "react";
import { Pressable, View } from "react-native";
import { C, row } from "../theme";
import { Label } from "./AppPrimitives";

type Props = {
  compact: boolean;
  tab: string;
  savedCount: number;
  onTabChange: (tab: string) => void;
  onImport: () => void;
};

export default function Sidebar({ compact, tab, savedCount, onTabChange, onImport }: Props) {
  return (
    <View
      style={{
        width: compact ? 180 : 226,
        borderRightWidth: 1,
        borderColor: C.line,
        padding: 24,
        paddingTop: 34,
        backgroundColor: "#141713",
      }}
    >
      <View style={{ ...row, gap: 10, marginBottom: 47 }}>
        <View style={{ width: 32, height: 36, backgroundColor: C.green, borderRadius: 6, justifyContent: "center", alignItems: "center" }}>
          <Label style={{ fontSize: 24, color: "#23301e" }}>木</Label>
        </View>
        <Label style={{ fontFamily: "Georgia,serif", fontSize: 25, letterSpacing: -1 }}>komorebi</Label>
      </View>

      <Label style={{ color: "#626e5e", fontSize: 10, letterSpacing: 2, marginBottom: 18 }}>YOUR READING ROOM</Label>
      {[
        ["Discover", "◈"],
        ["My library", "▤"],
        ["History", "◷"],
        ["Extensions", "◇"],
      ].map(([name, icon]) => (
        <Pressable
          key={name}
          accessibilityRole="button"
          onPress={() => onTabChange(name)}
          style={{
            ...row,
            gap: 12,
            padding: 13,
            marginHorizontal: -9,
            marginBottom: 7,
            borderRadius: 7,
            backgroundColor: tab === name ? "#2c3525" : "transparent",
          }}
        >
          <Label style={{ fontSize: 20, color: tab === name ? C.green : C.muted }}>{icon}</Label>
          <Label style={{ color: tab === name ? C.green : C.muted, fontSize: 14 }}>{name}</Label>
          {name === "My library" && (
            <Label style={{ color: C.muted, fontSize: 11, marginLeft: "auto" }}>{savedCount}</Label>
          )}
        </Pressable>
      ))}

      <View style={{ height: 1, backgroundColor: C.line, marginVertical: 25 }} />
      <Label style={{ color: "#626e5e", fontSize: 10, letterSpacing: 2, marginBottom: 20 }}>MAKE IT YOURS</Label>
      <Pressable accessibilityRole="button" onPress={onImport} style={{ ...row, gap: 12 }}>
        <Label style={{ fontSize: 23, color: C.muted }}>⊕</Label>
        <Label style={{ color: C.muted }}>Import pages</Label>
      </Pressable>
      <View style={{ flex: 1 }} />
      <View style={{ padding: 14, borderWidth: 1, borderColor: "#353e2d", borderRadius: 8, backgroundColor: "#1c2319", marginHorizontal: -4 }}>
        <Label style={{ color: C.green, fontSize: 17, marginBottom: 10 }}>A little escape.</Label>
        <Label style={{ color: C.muted, fontSize: 12, lineHeight: 19 }}>A new world is only a{"\n"}chapter away.</Label>
        <Label style={{ color: C.green, marginTop: 16, fontSize: 12 }}>Take your time. ↗</Label>
      </View>
      <View style={{ ...row, gap: 10, marginTop: 27 }}>
        <View style={{ width: 31, height: 31, borderRadius: 18, backgroundColor: "#3d4735", justifyContent: "center", alignItems: "center" }}>
          <Label style={{ color: C.green, fontSize: 12 }}>R</Label>
        </View>
        <View>
          <Label style={{ fontSize: 12 }}>Your space</Label>
          <Label style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>Saved on this device</Label>
        </View>
        <Label style={{ marginLeft: "auto", color: C.muted }}>✧</Label>
      </View>
    </View>
  );
}

