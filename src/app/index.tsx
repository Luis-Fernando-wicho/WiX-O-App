import { BrandLogo } from "@/components/BrandLogo";
import { LOGO_WIX_O_BYN_SVG, WIX_O_SVG } from "@/constants/logos";
import { Colors, Spacing } from "@/constants/theme";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <BrandLogo xml={LOGO_WIX_O_BYN_SVG} width={50} height={50} />
        <BrandLogo xml={WIX_O_SVG} width={88} height={26} flipY />
      </View>

      <View style={styles.centerContent}>
        <BrandLogo
          xml={WIX_O_SVG}
          width={120}
          height={39}
          flipY
          style={styles.heroBrandLogo}
        />
        <Text style={styles.heroTitle}>App</Text>

        <View style={styles.actionsRow}>
          <Pressable
            style={({ pressed }) => [
              styles.mainBtn,
              pressed && styles.mainBtnPressed,
            ]}
            onPress={() => router.push("/calimp")}
          >
            <Text style={styles.mainBtnText}>CALIMP</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.mainBtn,
              pressed && styles.mainBtnPressed,
            ]}
            onPress={() => router.push("/wibas")}
          >
            <Text style={styles.mainBtnText}>WIBAS</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    paddingHorizontal: Spacing.lg,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Spacing.sm,
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  heroBrandLogo: {
    marginBottom: 2,
  },
  heroTitle: {
    color: Colors.accent,
    fontSize: 54,
    fontWeight: "900",
    fontStyle: "italic",
    marginBottom: Spacing.xl,
  },
  actionsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    width: "100%",
    justifyContent: "center",
  },
  mainBtn: {
    backgroundColor: Colors.text,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 120,
    alignItems: "center",
  },
  mainBtnPressed: {
    opacity: 0.75,
  },
  mainBtnText: {
    color: Colors.accentText,
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 0.8,
  },
});
