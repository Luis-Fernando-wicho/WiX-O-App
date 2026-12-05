import { useRouter } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BrandLogo } from "../components/BrandLogo";
import { TopBrandBar } from "../components/TopBrandBar";
import { Colors, Fonts, Spacing } from "../constants/theme";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <TopBrandBar subtitle="Taller 3D & Gestión" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <BrandLogo variant="main" width={180} height={56} />
          <Text style={styles.heroTitle}>WiX-O App</Text>
          <Text style={styles.heroDescription}>
            Cotiza piezas en impresión 3D, calcula márgenes con precisión y da
            seguimiento a tus pedidos en un solo lugar.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.moduleCard}
          onPress={() => router.push("/calimp")}
          activeOpacity={0.85}
        >
          <View style={styles.moduleHeader}>
            <Text style={styles.moduleTitle}>CalImp</Text>
            <Text style={styles.moduleTag}>Cotizador</Text>
          </View>
          <Text style={styles.moduleText}>
            Calcula filamento, energía, mantenimiento, margen de ganancia,
            anticipo y total con envío para tus impresiones.
          </Text>
          <Text style={styles.moduleCta}>Abrir calculadora →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.moduleCard}
          onPress={() => router.push("/wibas")}
          activeOpacity={0.85}
        >
          <View style={styles.moduleHeader}>
            <Text style={styles.moduleTitle}>WiBas</Text>
            <Text style={styles.moduleTag}>Pedidos</Text>
          </View>
          <Text style={styles.moduleText}>
            Revisa pedidos activos o entregados, consulta anticipos y avanza el
            estado de producción paso a paso.
          </Text>
          <Text style={styles.moduleCta}>Ver pedidos →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  heroCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    alignItems: "center",
    gap: Spacing.sm,
  },
  heroTitle: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 24,
    marginTop: Spacing.xs,
  },
  heroDescription: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  moduleCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md + 2,
    gap: Spacing.xs + 2,
  },
  moduleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  moduleTitle: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 20,
  },
  moduleTag: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 12,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  moduleText: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  moduleCta: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 14,
    marginTop: Spacing.xs,
  },
});
