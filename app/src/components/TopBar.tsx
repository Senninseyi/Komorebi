import React from "react";
import { Pressable, TextInput, View } from "react-native";
import { C, row } from "../theme";
import { Label } from "./AppPrimitives";

type Props = { compact: boolean; tab: string; query: string; onQueryChange: (value: string) => void };

export default function TopBar({ compact, tab, query, onQueryChange }: Props) {
  return (
    <View style={{ ...row, paddingHorizontal: compact ? 26 : 42, height: 83, borderBottomWidth: 1, borderColor: C.line, gap: 22 }}>
      <Label style={{ fontSize: 14, color: C.muted }}>{tab}</Label>
      <View style={{ flex: 1 }} />
      <View style={{ ...row, width: compact ? 280 : 360, borderWidth: 1, borderColor: C.line, borderRadius: 7, paddingHorizontal: 13, backgroundColor: "#191d18" }}>
        <Label style={{ color: C.muted, fontSize: 20 }}>⌕</Label>
        <TextInput
          accessibilityLabel="Search stories"
          placeholder={tab === "Extensions" ? "Search sources and extensions..." : "Search titles, creators, genres..."}
          placeholderTextColor="#737d6b"
          value={query}
          onChangeText={onQueryChange}
          style={{ color: C.text, flex: 1, padding: 12, fontSize: 12, outlineStyle: "none" } as any}
        />
        {query !== "" && (
          <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => onQueryChange("")}>
            <Label>×</Label>
          </Pressable>
        )}
      </View>
      <View style={{ height: 26, width: 1, backgroundColor: C.line }} />
      <Label style={{ fontSize: 12, color: C.muted }}>EN</Label>
      <View style={{ width: 32, height: 32, borderRadius: 20, backgroundColor: "#30382b", alignItems: "center", justifyContent: "center" }}>
        <Label style={{ color: C.green }}>R</Label>
      </View>
    </View>
  );
}
