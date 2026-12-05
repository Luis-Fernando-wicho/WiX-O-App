import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Colors, Fonts, Spacing } from '../constants/theme';
import { FilamentMaterial, QuoteBreakdown, QuoteInput } from '../types/quote';
import { calculateQuote, formatMXN } from '../utils/calculations';

const MATERIALS: FilamentMaterial[] = ['PLA', 'Silk PLA', 'PETG', 'TPU', 'PC'];

interface CalculatorViewProps {
  onCreateOrderFromQuote?: (input: QuoteInput, breakdown: QuoteBreakdown) => void;
}

export function CalculatorView({ onCreateOrderFromQuote }: CalculatorViewProps) {
  const [productName, setProductName] = useState('');
  const [material, setMaterial] = useState<FilamentMaterial>('PLA');
  const [gramsUsed, setGramsUsed] = useState('45');
  const [printHours, setPrintHours] = useState('2.5');
  const [quantity, setQuantity] = useState('1');
  const [filamentCostPerKg, setFilamentCostPerKg] = useState('320');
  const [electricityCostPerKwh, setElectricityCostPerKwh] = useState('2.8');
  const [printerWatts, setPrinterWatts] = useState('120');
  const [maintenanceCostPerHour, setMaintenanceCostPerHour] = useState('8');
  const [shippingCost, setShippingCost] = useState('0');
  const [profitMarginPercent, setProfitMarginPercent] = useState('100');
  const [depositPercent, setDepositPercent] = useState('30');

  const quoteInput: QuoteInput = useMemo(
    () => ({
      productName: productName.trim() || 'Pieza personalizada WiX-O',
      material,
      gramsUsed: parseFloat(gramsUsed) || 0,
      printHours: parseFloat(printHours) || 0,
      quantity: parseInt(quantity, 10) || 1,
      filamentCostPerKg: parseFloat(filamentCostPerKg) || 0,
      electricityCostPerKwh: parseFloat(electricityCostPerKwh) || 0,
      printerWatts: parseFloat(printerWatts) || 0,
      maintenanceCostPerHour: parseFloat(maintenanceCostPerHour) || 0,
      shippingCost: parseFloat(shippingCost) || 0,
      profitMarginPercent: parseFloat(profitMarginPercent) || 0,
      depositPercent: parseFloat(depositPercent) || 0,
    }),
    [
      productName,
      material,
      gramsUsed,
      printHours,
      quantity,
      filamentCostPerKg,
      electricityCostPerKwh,
      printerWatts,
      maintenanceCostPerHour,
      shippingCost,
      profitMarginPercent,
      depositPercent,
    ]
  );

  const breakdown = useMemo(() => calculateQuote(quoteInput), [quoteInput]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Datos de la pieza</Text>

        <Text style={styles.label}>Nombre o referencia</Text>
        <TextInput
          style={styles.input}
          value={productName}
          onChangeText={setProductName}
          placeholder="Ej. Llavero NFC / Funko custom"
          placeholderTextColor={Colors.textMuted}
        />

        <Text style={styles.label}>Filamento</Text>
        <View style={styles.chipsRow}>
          {MATERIALS.map((mat) => {
            const active = mat === material;
            return (
              <TouchableOpacity
                key={mat}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setMaterial(mat)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {mat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Gramos por pieza</Text>
            <TextInput
              style={styles.input}
              value={gramsUsed}
              onChangeText={setGramsUsed}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Horas de impresión</Text>
            <TextInput
              style={styles.input}
              value={printHours}
              onChangeText={setPrintHours}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Cantidad de piezas</Text>
            <TextInput
              style={styles.input}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Envío total ($ MXN)</Text>
            <TextInput
              style={styles.input}
              value={shippingCost}
              onChangeText={setShippingCost}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Costos y margen</Text>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Bobina ($ / kg)</Text>
            <TextInput
              style={styles.input}
              value={filamentCostPerKg}
              onChangeText={setFilamentCostPerKg}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Margen (%)</Text>
            <TextInput
              style={styles.input}
              value={profitMarginPercent}
              onChangeText={setProfitMarginPercent}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Luz ($ / kWh)</Text>
            <TextInput
              style={styles.input}
              value={electricityCostPerKwh}
              onChangeText={setElectricityCostPerKwh}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Consumo (Watts)</Text>
            <TextInput
              style={styles.input}
              value={printerWatts}
              onChangeText={setPrinterWatts}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Mantto ($ / hr)</Text>
            <TextInput
              style={styles.input}
              value={maintenanceCostPerHour}
              onChangeText={setMaintenanceCostPerHour}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Anticipo (%)</Text>
            <TextInput
              style={styles.input}
              value={depositPercent}
              onChangeText={setDepositPercent}
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Resumen de cotización</Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Costo unitario de producción:</Text>
          <Text style={styles.summaryValue}>
            {formatMXN(breakdown.unitProductionCost)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Precio unitario sugerido:</Text>
          <Text style={styles.summaryValue}>
            {formatMXN(breakdown.unitSuggestedPrice)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Ganancia estimada (piezas):</Text>
          <Text style={[styles.summaryValue, styles.positiveText]}>
            {formatMXN(breakdown.estimatedProfit)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Anticipo sugerido:</Text>
          <Text style={styles.summaryValue}>
            {formatMXN(breakdown.depositAmount)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total con envío:</Text>
          <Text style={styles.totalValue}>
            {formatMXN(breakdown.totalWithShipping)}
          </Text>
        </View>

        {onCreateOrderFromQuote ? (
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => onCreateOrderFromQuote(quoteInput, breakdown)}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Convertir en pedido</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingVertical: Spacing.sm,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 16,
    marginBottom: 2,
  },
  label: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
  },
  input: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.sm,
    color: Colors.text,
    fontFamily: Fonts.body,
    fontSize: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  chip: {
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceElevated,
  },
  chipActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.background,
  },
  chipText: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
  },
  chipTextActive: {
    fontFamily: Fonts.display,
    color: Colors.accent,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  half: {
    flex: 1,
    gap: Spacing.xs,
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.accent,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 13,
  },
  summaryValue: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 14,
  },
  positiveText: {
    color: Colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  totalLabel: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 16,
  },
  totalValue: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 18,
  },
  primaryButton: {
    marginTop: Spacing.xs,
    backgroundColor: Colors.accent,
    paddingVertical: Spacing.sm + 4,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontFamily: Fonts.display,
    color: Colors.background,
    fontSize: 15,
  },
});