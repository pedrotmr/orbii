import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { StyleSheet, Text, View } from "react-native";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";

const tabs = [
  { label: "Today", icon: "sunny" as const, selected: true },
  { label: "Orbit", icon: "apps-outline" as const, selected: false },
  { label: "Rewards", icon: "gift-outline" as const, selected: false },
  { label: "Settings", icon: "options-outline" as const, selected: false },
];

export default function OfferPrototypeTabs() {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.bar}>
      {tabs.map((tab) => (
        <View
          key={tab.label}
          style={[styles.item, tab.selected && styles.selectedItem]}
        >
          <Ionicons
            name={tab.icon}
            size={22}
            color={tab.selected ? colors.primary : colors.muted}
          />
          <Text style={[styles.label, tab.selected && styles.selectedLabel]}>
            {tab.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    bar: {
      minHeight: 68,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[1],
      marginHorizontal: space[4],
      marginTop: space[1],
      marginBottom: space[1],
      padding: 4,
      borderRadius: radius.full,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.bgMid,
    },
    item: {
      flex: 1,
      minHeight: 58,
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      borderRadius: radius.full,
    },
    selectedItem: { backgroundColor: colors.bg },
    label: { color: colors.ink, fontSize: 11, lineHeight: 14 },
    selectedLabel: { color: colors.primary, fontWeight: "700" },
  });
