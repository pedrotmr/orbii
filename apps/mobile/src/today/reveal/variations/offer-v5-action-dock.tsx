import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { OfferVariationProps } from "./offer-variation-props";
import { selectionFeedback } from "../../../components/controls/feedback";
import PrimaryButton from "../../../components/primary-button";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";
import OfferHabitIcon from "./offer-habit-icon";

export default function OfferV5ActionDock({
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
          <Ionicons name="shuffle-outline" size={19} color={colors.primary} />
        </Pressable>
      </View>

      <Text style={styles.usual}>Your usual {usualCount} is a guide.</Text>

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
                pressed && !busy && styles.rowPressed,
                busy && styles.disabled,
              ]}
            >
              <OfferHabitIcon
                glyph={habit.glyph}
                selected={selected}
                size={30}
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
                    size={14}
                    color={colors.onPrimary}
                  />
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.dock}>
        <View style={styles.summary}>
          <View style={styles.summaryCopy}>
            <Text style={styles.count} accessibilityLiveRegion="polite">
              {count} picked
            </Text>
            <Text style={styles.capacityHint}>Sets today’s capacity</Text>
          </View>
          <View style={styles.usualGuide}>
            <Text style={styles.usualValue}>{usualCount}</Text>
            <Text style={styles.usualLabel}>usual guide</Text>
          </View>
        </View>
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
    heading: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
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
    refresh: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    pressed: { opacity: 0.72 },
    usual: { color: colors.muted, fontSize: 13, lineHeight: 18 },
    list: {
      overflow: "hidden",
      borderTopWidth: StyleSheet.hairlineWidth,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    row: {
      minHeight: 54,
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
      paddingVertical: space[2],
    },
    divider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.line,
    },
    name: {
      flex: 1,
      minWidth: 0,
      color: colors.ink,
      fontSize: 14,
      lineHeight: 18,
      fontWeight: "600",
    },
    points: {
      minWidth: 58,
      color: colors.primary,
      fontSize: 11,
      lineHeight: 15,
      fontWeight: "600",
      textAlign: "right",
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
    rowPressed: { opacity: 0.72 },
    disabled: { opacity: 0.55 },
    dock: {
      gap: space[2],
      marginTop: "auto",
      padding: space[3],
      borderRadius: radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    summary: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[2],
    },
    summaryCopy: { flex: 1, gap: 2 },
    count: {
      color: colors.ink,
      fontSize: 17,
      lineHeight: 21,
      fontWeight: "700",
      fontVariant: ["tabular-nums"],
    },
    capacityHint: { color: colors.muted, fontSize: 12, lineHeight: 16 },
    usualGuide: { alignItems: "center" },
    usualValue: {
      color: colors.ink,
      fontSize: 19,
      lineHeight: 22,
      fontWeight: "700",
      fontVariant: ["tabular-nums"],
    },
    usualLabel: { color: colors.muted, fontSize: 10, lineHeight: 13 },
    notice: {
      color: colors.success,
      fontSize: 13,
      lineHeight: 18,
      textAlign: "center",
    },
  });
