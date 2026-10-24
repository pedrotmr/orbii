import type { ComponentType } from "react";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import type { OfferVariationProps } from "../../src/today/reveal/variations/offer-variation-props";
import type { TodayHabit } from "../../src/today/today-habit";
import ScreenScaffold from "../../src/components/layout/screen-scaffold";
import { useTheme } from "../../src/theme/use-theme";
import TodayHeader from "../../src/today/chrome/today-header";
import OfferPrototypePicker from "../../src/today/reveal/variations/offer-prototype-picker";
import OfferPrototypeTabs from "../../src/today/reveal/variations/offer-prototype-tabs";
import OfferV1InsetList from "../../src/today/reveal/variations/offer-v1-inset-list";
import OfferV2Tiles from "../../src/today/reveal/variations/offer-v2-tiles";
import OfferV3PickedShelf from "../../src/today/reveal/variations/offer-v3-picked-shelf";
import OfferV4OpenRows from "../../src/today/reveal/variations/offer-v4-open-rows";
import OfferV5ActionDock from "../../src/today/reveal/variations/offer-v5-action-dock";
import {
  offerVariants,
  type OfferVariantId,
} from "../../src/today/reveal/variations/offer-variant-options";

const mockHabits: TodayHabit[] = [
  { id: "walk", name: "Walk 10 minutes", glyph: "walk", pointValue: 10 },
  { id: "read", name: "Read 20 pages", glyph: "read", pointValue: 20 },
  { id: "journal", name: "Journal", glyph: "journal", pointValue: 20 },
  { id: "stretch", name: "Stretch", glyph: "stretch", pointValue: 10 },
  { id: "meditate", name: "Meditate", glyph: "meditate", pointValue: 10 },
];

const variations: Record<OfferVariantId, ComponentType<OfferVariationProps>> = {
  v1: OfferV1InsetList,
  v2: OfferV2Tiles,
  v3: OfferV3PickedShelf,
  v4: OfferV4OpenRows,
  v5: OfferV5ActionDock,
};

const localDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function TodayOfferPrototypeRoute() {
  const { colors } = useTheme();
  const { __variant } = useLocalSearchParams<{ __variant?: string }>();
  const activeVariant =
    offerVariants.find((variant) => variant.id === __variant)?.id ?? "v1";
  const Variation = variations[activeVariant];
  const [selectedIds, setSelectedIds] = useState<string[]>(["walk", "read"]);
  const [offerOffset, setOfferOffset] = useState(0);
  const [committed, setCommitted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const offeredHabits = [
    ...mockHabits.slice(offerOffset),
    ...mockHabits.slice(0, offerOffset),
  ];

  const toggleHabit = (habitId: string) => {
    setSelectedIds((current) =>
      current.includes(habitId)
        ? current.filter((selectedId) => selectedId !== habitId)
        : [...current, habitId],
    );
    setCommitted(false);
    setNotice(null);
  };

  const refreshOffer = () => {
    setOfferOffset((current) => (current + 1) % mockHabits.length);
    setCommitted(false);
    setNotice(null);
  };

  const commitOrbit = () => {
    setCommitted(true);
    setNotice("Committed locally for this prototype.");
  };

  const variationProps: OfferVariationProps = {
    usualCount: 2,
    offeredHabits,
    selectedIds,
    busy: committed,
    committed,
    notice,
    onToggle: toggleHabit,
    onCommit: commitOrbit,
    onRefresh: refreshOffer,
  };

  return (
    <ScreenScaffold tabbed scrollable={false}>
      <View style={styles.screen}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { backgroundColor: colors.bg },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="never"
        >
          <TodayHeader localDate={localDate()} />
          <Variation {...variationProps} />
        </ScrollView>
        <OfferPrototypeTabs />
        <OfferPrototypePicker current={activeVariant} />
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    flexGrow: 1,
    gap: 20,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
});
