import Ionicons from "@expo/vector-icons/Ionicons";
import { type Palette, radius, space } from "@orbii/tokens";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { OfferVariationProps } from "./offer-variation-props";
import { selectionFeedback } from "../../../components/controls/feedback";
import PrimaryButton from "../../../components/primary-button";
import { useTheme, useThemedStyles } from "../../../theme/use-theme";
import OfferHabitIcon from "./offer-habit-icon";

export default function OfferV3PickedShelf({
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
  const selectedHabits = offeredHabits.filter((habit) =>
    selectedIds.includes(habit.id),
  );
  const availableHabits = offeredHabits.filter(
    (habit) => !selectedIds.includes(habit.id),
  );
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
        <Text style={styles.usual}>Usual {usualCount} is a guide</Text>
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

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>For today</Text>
          <Text style={styles.sectionCount}>{count} picked</Text>
        </View>
        {selectedHabits.length > 0 ? (
          <View style={styles.shelf}>
            {selectedHabits.map((habit) => (
              <Pressable
                key={habit.id}
                accessibilityRole="checkbox"
                accessibilityLabel={`${habit.name}, ${habit.pointValue} points`}
                accessibilityState={{ checked: true, disabled: busy }}
                disabled={busy}
                onPress={() => {
                  selectionFeedback();
                  onToggle(habit.id);
                }}
                style={({ pressed }) => [
                  styles.pickedItem,
                  pressed && !busy && styles.pressed,
                  busy && styles.disabled,
                ]}
              >
                <OfferHabitIcon glyph={habit.glyph} selected size={30} />
                <View style={styles.pickedCopy}>
                  <Text style={styles.pickedName}>{habit.name}</Text>
                  <Text style={styles.pickedPoints}>
                    {habit.pointValue} points
                  </Text>
                </View>
                <Ionicons
                  name="close-circle-outline"
                  size={20}
                  color={colors.muted}
                  accessible={false}
                />
              </Pressable>
            ))}
          </View>
        ) : (
          <Text style={styles.emptySelection}>
            Choose from the offer below.
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Still available</Text>
        <View style={styles.availableList}>
          {availableHabits.map((habit, index) => (
            <Pressable
              key={habit.id}
              accessibilityRole="checkbox"
              accessibilityLabel={`${habit.name}, ${habit.pointValue} points`}
              accessibilityState={{ checked: false, disabled: busy }}
              disabled={busy}
              onPress={() => {
                selectionFeedback();
                onToggle(habit.id);
              }}
              style={({ pressed }) => [
                styles.availableRow,
                index < availableHabits.length - 1 && styles.divider,
                pressed && !busy && styles.pressed,
                busy && styles.disabled,
              ]}
            >
              <OfferHabitIcon glyph={habit.glyph} size={30} />
              <Text style={styles.availableName}>{habit.name}</Text>
              <Text style={styles.availablePoints}>
                {habit.pointValue} points
              </Text>
              <View style={styles.addMark}>
                <Ionicons
                  name="add"
                  size={16}
                  color={colors.muted}
                  accessible={false}
                />
              </View>
            </Pressable>
          ))}
        </View>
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
      maxWidth: 90,
      color: colors.muted,
      fontSize: 11,
      lineHeight: 15,
      fontWeight: "500",
      textAlign: "right",
    },
    refresh: {
      minHeight: 34,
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
    section: { gap: space[2] },
    sectionHeading: {
      flexDirection: "row",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: space[2],
    },
    sectionTitle: {
      color: colors.ink,
      fontSize: 15,
      lineHeight: 19,
      fontWeight: "700",
    },
    sectionCount: {
      color: colors.muted,
      fontSize: 12,
      fontWeight: "500",
      fontVariant: ["tabular-nums"],
    },
    shelf: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: space[2],
    },
    pickedItem: {
      flex: 1,
      minWidth: 145,
      minHeight: 54,
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
      paddingHorizontal: space[2],
      paddingVertical: space[2],
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.primary,
      borderRadius: radius.md,
      backgroundColor: colors.primarySoft,
    },
    pickedCopy: { flex: 1, minWidth: 0, gap: 2 },
    pickedName: {
      color: colors.ink,
      fontSize: 14,
      lineHeight: 17,
      fontWeight: "600",
    },
    pickedPoints: {
      color: colors.primary,
      fontSize: 11,
      lineHeight: 14,
      fontWeight: "600",
    },
    emptySelection: {
      paddingVertical: space[3],
      paddingHorizontal: space[3],
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      color: colors.muted,
      fontSize: 13,
      lineHeight: 18,
    },
    availableList: {
      overflow: "hidden",
      borderTopWidth: StyleSheet.hairlineWidth,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    availableRow: {
      minHeight: 48,
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
      paddingVertical: space[1],
    },
    divider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.line,
    },
    availableName: {
      flex: 1,
      minWidth: 0,
      color: colors.ink,
      fontSize: 14,
      lineHeight: 18,
      fontWeight: "600",
    },
    availablePoints: {
      color: colors.primary,
      fontSize: 11,
      fontWeight: "600",
    },
    addMark: {
      width: 22,
      height: 22,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: radius.full,
    },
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
