import { BrandLogo } from "@/components/BrandLogo";
import { WIX_O_SVG } from "@/constants/logos";
import { Colors, Spacing } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface TopBrandBarProps {
  onBack?: () => void;
  backLabel?: string;
  brandName?: string;
}

export function TopBrandBar({
  onBack,
  backLabel = "← Inicio",
  brandName = "wix-o",
}: TopBrandBarProps) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backBtnText}>{backLabel}</Text>
        </Pressable>
      ) : (
        <View style={styles.brandBox}>
          <BrandLogo xml={WIX_O_SVG} width={96} height={32} flipY />
        </View>
      )}

      <Text style={styles.headerBrand}>{brandName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  brandBox: {
    borderWidth: 1.5,
    borderColor: Colors.text,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  backBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  backBtnText: {
    color: Colors.text,
    fontWeight: "600",
  },
  headerBrand: {
    color: Colors.text,
    fontWeight: "800",
    fontSize: 16,
  },
});
