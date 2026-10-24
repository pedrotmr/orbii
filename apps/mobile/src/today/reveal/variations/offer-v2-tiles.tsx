import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { OfferVariationProps } from "./offer-variation-props";
import { selectionFeedback } from "../../../components/controls/feedback";
import PrimaryButton from "../../../components/primary-button";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";
import OfferHabitIcon from "./offer-habit-icon";

export default function OfferV2Tiles({
  usualCount,
  offeredHabits,
  selectedIds,
  busy,
  committed,
  notice,
  onToggle,
  onCommit,
  onRefresh,
}: OfferVariationProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const count = selectedIds.length;

  return (
    <View style={styles.root}>
      <View style={styles.topLine}>
        <Text style={styles.eyebrow}>Today’s offer</Text>
        <Text style={styles.usual}>Usual {usualCount} · guide</Text>
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        Make room for today.
      </Text>
      <View style={styles.actionLine}>
        <Text style={styles.subtitle}>Choose what fits.</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Refresh the offer"
          accessibilityState={{ disabled: busy }}
          disabled={busy}
          hitSlop={8}
          onPress={() => {
            selectionFeedback();
            onRefresh();
          }}
          style={({ pressed }) => [styles.refresh, pressed && styles.pressed]}
        >
          <Ionicons name="shuffle-outline" size={17} color={colors.primary} />
          <Text style={styles.refreshLabel}>Refresh</Text>
        </Pressable>
      </View>

      <View style={styles.grid}>
        {offeredHabits.map((habit) => {
          const selected = selectedIds.includes(habit.id);
          return (
            <Pressable
              key={habit.id}
              accessibilityRole="checkbox"
              accessibilityLabel={`${habit.name}, ${habit.pointValue} points`}
              accessibilityState={{ checked: selected, disabled: busy }}
              disabled={busy}
              onPress={() => {
                selectionFeedback();
                onToggle(habit.id);
              }}
              style={({ pressed }) => [
                styles.tile,
                selected && styles.tileSelected,
                pressed && !busy && styles.pressed,
                busy && styles.disabled,
              ]}
            >
              <View style={styles.tileTop}>
                <OfferHabitIcon
                  glyph={habit.glyph}
                  selected={selected}
                  size={34}
                />
                <View
                  accessible={false}
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  style={[styles.check, selected && styles.checkSelected]}
                >
                  {selected ? (
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color={colors.onPrimary}
                    />
                  ) : null}
                </View>
              </View>
              <Text style={styles.name}>{habit.name}</Text>
              <Text style={styles.points}>{habit.pointValue} points</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={styles.selection} accessibilityLiveRegion="polite">
          {count} picked · sets today’s capacity
        </Text>
        <PrimaryButton
          label={committed ? "Orbit committed" : "Commit today’s Orbit"}
          disabled={busy || count === 0 || committed}
          onPress={onCommit}
        />
        {notice ? (
          <Text style={styles.notice} accessibilityLiveRegion="polite">
            {notice}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    root: { flexGrow: 1, gap: space[2] },
    topLine: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[2],
    },
    eyebrow: {
      color: colors.muted,
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 0.8,
      textTransform: "uppercase",
    },
    usual: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "600",
      fontVariant: ["tabular-nums"],
    },
    title: {
      color: colors.ink,
      fontSize: 25,
      lineHeight: 30,
      fontWeight: "700",
      letterSpacing: -0.5,
    },
    actionLine: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[2],
      marginBottom: space[1],
    },
    subtitle: { color: colors.muted, fontSize: 14, lineHeight: 19 },
    refresh: {
      minHeight: 36,
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
      paddingHorizontal: 2,
    },
    refreshLabel: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
    pressed: { opacity: 0.75 },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: space[2],
    },
    tile: {
      width: "48%",
      minHeight: 104,
      justifyContent: "space-between",
      gap: space[1],
      padding: space[3],
      borderRadius: radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    tileSelected: {
      backgroundColor: colors.primarySoft,
      borderColor: colors.primary,
    },
    tileTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    check: {
      width: 22,
      height: 22,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1.5,
      borderColor: colors.muted,
      borderRadius: radius.full,
    },
    checkSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    name: {
      color: colors.ink,
      fontSize: 15,
      lineHeight: 18,
      fontWeight: "600",
    },
    points: {
      color: colors.primary,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "600",
    },
    disabled: { opacity: 0.55 },
    footer: { gap: space[2], marginTop: "auto" },
    selection: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 18,
      textAlign: "center",
      fontVariant: ["tabular-nums"],
    },
    notice: {
      color: colors.success,
      fontSize: 13,
      lineHeight: 18,
      textAlign: "center",
    },
  });
