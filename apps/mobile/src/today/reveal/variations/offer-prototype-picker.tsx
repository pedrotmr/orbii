import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { offerVariants, type OfferVariantId } from "./offer-variant-options";

interface OfferPrototypePickerProps {
  current: OfferVariantId;
}

export default function OfferPrototypePicker({
  current,
}: OfferPrototypePickerProps) {
  const router = useRouter();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isTextEntry =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        isTextEntry
      ) {
        return;
      }

      if (event.key.toLowerCase() === "h") {
        setVisible((isVisible) => !isVisible);
        return;
      }

      if (
        event.key !== "ArrowLeft" &&
        event.key !== "ArrowRight" &&
        event.key !== "ArrowUp" &&
        event.key !== "ArrowDown"
      ) {
        return;
      }

      event.preventDefault();
      const currentIndex = offerVariants.findIndex(
        (variant) => variant.id === current,
      );
      const direction =
        event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      const nextIndex =
        (currentIndex + direction + offerVariants.length) %
        offerVariants.length;
      router.setParams({ __variant: offerVariants[nextIndex].id });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [current, router]);

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.position}>
      <View style={styles.panel}>
        <View style={styles.heading}>
          <Text style={styles.headingText}>Structure</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Hide prototype variants"
            onPress={() => setVisible(false)}
            style={styles.hideButton}
          >
            <Ionicons name="close" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
        {offerVariants.map((variant) => (
          <Pressable
            key={variant.id}
            accessibilityRole="button"
            accessibilityLabel={`${variant.id.toUpperCase()}, ${variant.label}`}
            accessibilityState={{ selected: current === variant.id }}
            onPress={() => router.setParams({ __variant: variant.id })}
            style={[
              styles.option,
              current === variant.id && styles.activeOption,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                current === variant.id && styles.activeOptionText,
              ]}
            >
              {variant.id.toUpperCase()} · {variant.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  position: {
    position: "absolute",
    left: 12,
    bottom: 78,
    width: 164,
  },
  panel: {
    gap: 2,
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    backgroundColor: "rgba(20,20,20,0.96)",
  },
  heading: {
    minHeight: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  headingText: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  hideButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  option: {
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 8,
    borderRadius: 7,
  },
  activeOption: { backgroundColor: "rgba(255,255,255,0.14)" },
  optionText: { color: "rgba(255,255,255,0.7)", fontSize: 12 },
  activeOptionText: { color: "#FFFFFF", fontWeight: "600" },
});
