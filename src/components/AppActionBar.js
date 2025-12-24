import { View, Text, StyleSheet, Pressable } from "react-native";

export default function AppActionBar({
  title = "Daily Quotes",
  onRightPress,
  rightLabel = "❤️",
}) {
  return (
    <View style={styles.container}>
      {/* Left spacer (for symmetry) */}
      <View style={styles.side} />

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Right Action */}
      <View style={styles.side}>
        {onRightPress && (
          <Pressable onPress={onRightPress} hitSlop={10}>
            <Text style={styles.action}>{rightLabel}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: "#F2F2F7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    // iOS subtle divider
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#D1D5DB",
  },
  side: {
    width: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  action: {
    fontSize: 20,
  },
});
