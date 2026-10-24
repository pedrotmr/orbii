import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { OfferVariationProps } from "./offer-variation-props";
import { selectionFeedback } from "../../../components/controls/feedback";
import PrimaryButton from "../../../components/primary-button";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";
import OfferHabitIcon from "./offer-habit-icon";

export default function OfferV1InsetList({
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
      <View style={styles.heading}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>Today’s offer</Text>
          <Text accessibilityRole="header" style={styles.title}>
            Make room for today.
          </Text>
        </View>
        <Text style={styles.usual}>Usual {usualCount} · guide</Text>
      </View>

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
        <Text style={styles.refreshLabel}>Refresh the offer</Text>
      </Pressable>

      <View style={styles.list}>
        {offeredHabits.map((habit, index) => {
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
                styles.row,
                index < offeredHabits.length - 1 && styles.divider,
                selected && styles.rowSelected,
                pressed && !busy && styles.rowPressed,
                busy && styles.disabled,
              ]}
            >
              <OfferHabitIcon
                glyph={habit.glyph}
                selected={selected}
                size={34}
              />
              <Text style={styles.name}>{habit.name}</Text>
              <Text style={styles.points}>{habit.pointValue} points</Text>
              <View
                accessible={false}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={[styles.check, selected && styles.checkSelected]}
              >
                {selected ? (
                  <Ionicons
                    name="checkmark"
                    size={15}
                    color={colors.onPrimary}
                  />
                ) : null}
              </View>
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
    root: { flexGrow: 1, gap: space[3] },
    heading: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: space[2],
    },
    headingCopy: { flex: 1, gap: 4 },
    eyebrow: {
      color: colors.muted,
      fontSize: 11,
      fontWeight: "700",
      letterSpacing: 0.8,
      textTransform: "uppercase",
    },
    title: {
      color: colors.ink,
      fontSize: 25,
      lineHeight: 30,
      fontWeight: "700",
      letterSpacing: -0.5,
    },
    usual: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "600",
      paddingBottom: 2,
      fontVariant: ["tabular-nums"],
    },
    refresh: {
      minHeight: 36,
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
      paddingHorizontal: 2,
    },
    refreshLabel: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "600",
    },
    pressed: { opacity: 0.72 },
    list: {
      overflow: "hidden",
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    row: {
      minHeight: 60,
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
      paddingHorizontal: space[3],
      paddingVertical: space[2],
      backgroundColor: colors.surface,
    },
    divider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.line,
    },
    rowSelected: { backgroundColor: colors.primarySoft },
    rowPressed: { opacity: 0.8 },
    disabled: { opacity: 0.55 },
    name: {
      flex: 1,
      minWidth: 0,
      color: colors.ink,
      fontSize: 15,
      lineHeight: 19,
      fontWeight: "600",
    },
    points: {
      minWidth: 60,
      color: colors.primary,
      fontSize: 11,
      lineHeight: 15,
      fontWeight: "600",
      textAlign: "right",
    },
    check: {
      width: 23,
      height: 23,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      borderWidth: 1.5,
      borderColor: colors.muted,
    },
    checkSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    footer: { gap: space[2], marginTop: "auto", paddingTop: space[1] },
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
