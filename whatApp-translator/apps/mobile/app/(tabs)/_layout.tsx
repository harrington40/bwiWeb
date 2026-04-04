import { Tabs } from "expo-router";
import { View, StyleSheet, Platform } from "react-native";

const PURPLE = "#6C47FF";
const INACTIVE = "#9CA3AF";
const BG = "#FFFFFF";

function TabIcon({ focused, glyph }: { focused: boolean; glyph: string }) {
  return (
    <View style={[styles.iconWrap, focused && styles.iconActive]}>
      <View>
        <View>
          {/* We use Text-wrapped emoji via children passed by expo-router */}
        </View>
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: PURPLE,
        tabBarInactiveTintColor: INACTIVE,
        tabBarStyle: {
          backgroundColor: BG,
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: "transparent",
          height: Platform.OS === "ios" ? 88 : 68,
          paddingBottom: Platform.OS === "ios" ? 28 : 12,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 2,
        },
        tabBarIconStyle: { marginBottom: 0 },
      }}
    >
      <Tabs.Screen
        name="conversations"
        options={{
          title: "Chats",
          tabBarIcon: ({ focused }) => (
            <View style={[styles.tab, focused && styles.tabActive]}>
              <View style={styles.emojiWrap}>
                {/* emoji via label */}
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tab: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: {
    backgroundColor: "#EDE9FF",
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActive: { backgroundColor: "#EDE9FF" },
  emojiWrap: { width: 20, height: 20 },
});
