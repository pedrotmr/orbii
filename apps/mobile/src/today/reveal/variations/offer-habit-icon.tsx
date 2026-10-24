import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius } from "@orbii/tokens";
import { StyleSheet, View } from "react-native";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";

interface OfferHabitIconProps {
  glyph: string;
  selected?: boolean;
  size?: number;
}

const icons = {
  walk: "walk-outline",
  read: "book-outline",
  journal: "journal-outline",
  stretch: "body-outline",
  meditate: "flower-outline",
} as const;

export default function OfferHabitIcon({
  glyph,
  selected = false,
  size = 36,
}: OfferHabitIconProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const symbol = glyph.startsWith("symbol:") ? glyph.slice(7) : glyph;
  const iconName = icons[symbol as keyof typeof icons] ?? "sparkles-outline";
  const earthy = symbol === "journal" || symbol === "meditate";

  return (
    <View
      style={[
        styles.wrap,
        { width: size, height: size },
        earthy && !selected ? styles.earthy : styles.warm,
        selected && styles.selected,
      ]}
    >
      <Ionicons
        name={iconName}
        size={size * 0.65}
        color={selected || !earthy ? colors.primary : colors.accent}
      />
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    wrap: {
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    warm: { backgroundColor: colors.primarySoft },
    earthy: { backgroundColor: colors.accentSoft },
    selected: { backgroundColor: colors.primarySoft },
  });
