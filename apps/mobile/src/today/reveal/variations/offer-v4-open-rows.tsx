import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { OfferVariationProps } from "./offer-variation-props";
import { selectionFeedback } from "../../../components/controls/feedback";
import PrimaryButton from "../../../components/primary-button";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";
import OfferHabitIcon from "./offer-habit-icon";

export default function OfferV4OpenRows({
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
        <Text style={styles.eyebrow}>Today</Text>
        <Text accessibilityRole="header" style={styles.title}>
          Choose your focus.
        </Text>
        <Text style={styles.usual}>
          Your usual {usualCount} is just a guide.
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
        <Text style={styles.refreshLabel}>Refresh the offer</Text>
        <Ionicons name="arrow-forward" size={17} color={colors.primary} />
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
                pressed && !busy && styles.rowPressed,
                busy && styles.disabled,
              ]}
            >
              <OfferHabitIcon
                glyph={habit.glyph}
                selected={selected}
                size={34}
              />
              <View style={styles.copy}>
                <Text style={[styles.name, selected && styles.selectedName]}>
                  {habit.name}
                </Text>
                <Text style={styles.points}>{habit.pointValue} points</Text>
              </View>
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
    heading: { gap: space[1] },
    eyebrow: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "600",
      letterSpacing: 0.2,
    },
    title: {
      color: colors.ink,
      fontSize: 26,
      lineHeight: 31,
      fontWeight: "700",
      letterSpacing: -0.5,
    },
    usual: { color: colors.muted, fontSize: 13, lineHeight: 18 },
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
    list: { gap: space[1] },
    row: {
      minHeight: 66,
      flexDirection: "row",
      alignItems: "center",
      gap: space[3],
      paddingHorizontal: space[2],
      paddingVertical: space[2],
    },
    divider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.line,
    },
    copy: { flex: 1, minWidth: 0, gap: 3 },
    name: {
      color: colors.ink,
      fontSize: 16,
      lineHeight: 20,
      fontWeight: "500",
    },
    selectedName: { fontWeight: "700" },
    points: {
      color: colors.primary,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "600",
    },
    check: {
      width: 24,
      height: 24,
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
