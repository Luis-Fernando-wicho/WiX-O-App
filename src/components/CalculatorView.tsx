import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors, Spacing } from '@/constants/theme';
import { ExtraItem, QuoteCalculation } from '@/types/quote';

interface CalculatorViewProps {
  productName: string;
  onChangeProductName: (value: string) => void;
  hours: string;
  onChangeHours: (value: string) => void;
  minutes: string;
  onChangeMinutes: (value: string) => void;
  filamentCost: string;
  onChangeFilamentCost: (value: string) => void;
  realprice: string;
  onChangeRealprice: (value: string) => void;
  pieces: string;
  onChangePieces: (value: string) => void;
  unidPrice: string;
  onChangeUnidPrice: (value: string) => void;
  extras: ExtraItem[];
  onAddExtra: () => void;
  onUpdateExtra: (
    id: string,
    field: keyof Omit<ExtraItem, 'id'>,
    value: string,
  ) => void;
  onRemoveExtra: (id: string) => void;
  results: QuoteCalculation;
  editingId: string | null;
  onSave: () => void;
  onCancelEdit: () => void;
}

export function CalculatorView({
  productName,
  onChangeProductName,
  hours,
  onChangeHours,
  minutes,
  onChangeMinutes,
  filamentCost,
  onChangeFilamentCost,
  realprice,
  onChangeRealprice,
  pieces,
  onChangePieces,
  unidPrice,
  onChangeUnidPrice,
  extras,
  onAddExtra,
  onUpdateExtra,
  onRemoveExtra,
  results,
  editingId,
  onSave,
  onCancelEdit,
}: CalculatorViewProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>CALCULADORA DE PRODUCTOS 3D</Text>

      <TextInput
        style={styles.titleInput}
        placeholder="Nombre del producto"
        placeholderTextColor={Colors.textMuted}
        value={productName}
        onChangeText={onChangeProductName}
      />

      <View style={styles.rowInputs}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Horas</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={hours}
            onChangeText={onChangeHours}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Minutos</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={minutes}
            onChangeText={onChangeMinutes}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Material ($)</Text>
          <TextInput
            style={styles.input}
            keyboardType="decimal-pad"
            value={filamentCost}
            onChangeText={onChangeFilamentCost}
          />
        </View>

        <Pressable style={styles.addBtn} onPress={onAddExtra}>
          <Text style={styles.addBtnText}>+ Extra</Text>
        </Pressable>
      </View>

      {extras.map((extra) => (
        <View key={extra.id} style={styles.extraRow}>
          <TextInput
            style={[styles.input, styles.extraName]}
            placeholder="Ej. Imán"
            placeholderTextColor={Colors.textMuted}
            value={extra.name}
            onChangeText={(val) => onUpdateExtra(extra.id, 'name', val)}
          />
          <TextInput
            style={[styles.input, styles.extraSmall]}
            keyboardType="decimal-pad"
            placeholder="$"
            value={String(extra.price)}
            onChangeText={(val) => onUpdateExtra(extra.id, 'price', val)}
          />
          <TextInput
            style={[styles.input, styles.extraSmall]}
            keyboardType="numeric"
            placeholder="Cant."
            value={String(extra.quantity)}
            onChangeText={(val) => onUpdateExtra(extra.id, 'quantity', val)}
          />
          <Pressable
            style={styles.removeBtn}
            onPress={() => onRemoveExtra(extra.id)}
          >
            <Text style={styles.removeBtnText}>X</Text>
          </Pressable>
        </View>
      ))}

      <View style={styles.card}>
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Costo Base</Text>
          <Text style={styles.resultValue}>${results.baseCost.toFixed(2)}</Text>
        </View>
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Precio (x1.75)</Text>
          <Text style={styles.resultValue}>
            ${results.priceTier1.toFixed(2)}
          </Text>
        </View>
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Precio (x2)</Text>
          <Text style={styles.resultValue}>
            ${results.priceTier2.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.rowInputs}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Precio Real ($)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={realprice}
              onChangeText={onChangeRealprice}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ganancia</Text>
            <Text style={styles.resultValue}>
              ${results.revenue.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={[styles.rowInputs, { marginTop: Spacing.sm }]}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Piezas</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={pieces}
              onChangeText={onChangePieces}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Costo Unidad</Text>
            <Text style={styles.resultValue}>
              ${results.unidCost.toFixed(2)}
            </Text>
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Precio Unidad</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={unidPrice}
              onChangeText={onChangeUnidPrice}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gan. Unidad</Text>
            <Text style={styles.resultValue}>
              ${results.unidRevenue.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsRow}>
        {editingId && (
          <Pressable style={styles.cancelBtn} onPress={onCancelEdit}>
            <Text style={styles.btnTextWhite}>CANCELAR</Text>
          </Pressable>
        )}
        <Pressable
          style={[
            styles.saveBtn,
            { backgroundColor: editingId ? Colors.info : Colors.accent },
          ]}
          onPress={onSave}
        >
          <Text
            style={[
              styles.saveBtnText,
              { color: editingId ? Colors.text : Colors.accentText },
            ]}
          >
            {editingId ? 'ACTUALIZAR' : 'GUARDAR'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.md },
  sectionTitle: {
    color: Colors.text,
    fontWeight: '800',
    fontSize: 15,
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  titleInput: {
    backgroundColor: Colors.surface,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: Spacing.sm,
    fontSize: 16,
    fontWeight: '700',
  },
  rowInputs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  inputGroup: { flex: 1, minWidth: 72 },
  label: { color: Colors.textMuted, fontSize: 12, marginBottom: 4 },
  input: {
    backgroundColor: Colors.surfaceElevated,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 8,
    fontSize: 14,
  },
  addBtn: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  addBtnText: { color: Colors.accentText, fontWeight: '800', fontSize: 12 },
  extraRow: { flexDirection: 'row', gap: Spacing.xs, alignItems: 'center' },
  extraName: { flex: 2 },
  extraSmall: { flex: 1 },
  removeBtn: {
    backgroundColor: Colors.danger,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 6,
  },
  removeBtnText: { color: Colors.text, fontWeight: '800', fontSize: 12 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultLabel: { color: Colors.textMuted, fontSize: 14 },
  resultValue: { color: Colors.text, fontWeight: '800', fontSize: 15 },
  actionsRow: { flexDirection: 'row', gap: Spacing.sm },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#4b5563',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveBtnText: { fontWeight: '900', fontSize: 15 },
  btnTextWhite: { color: Colors.text, fontWeight: '800', fontSize: 12 },
});