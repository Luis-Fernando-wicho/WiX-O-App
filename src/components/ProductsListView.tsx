import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Spacing } from '@/constants/theme';
import { SavedQuote } from '@/types/quote';

interface ProductsListViewProps {
  quotes: SavedQuote[];
  onEdit: (quote: SavedQuote) => void;
  onDelete: (id: string) => void;
}

export function ProductsListView({
  quotes,
  onEdit,
  onDelete,
}: ProductsListViewProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>BASE DE DATOS DE PRODUCTOS</Text>

      {quotes.length === 0 ? (
        <Text style={styles.emptyText}>
          Aún no hay productos guardados. Calcula y guarda uno desde CALIMP.
        </Text>
      ) : (
        quotes.map((quote) => (
          <View key={quote.id} style={styles.productCard}>
            <View style={styles.productHeader}>
              <Text style={styles.productName}>{quote.productName}</Text>
              <Text style={styles.productDate}>{quote.date}</Text>
            </View>
            <Text style={styles.productMeta}>
              Costo Base: ${quote.results.baseCost.toFixed(2)} · Precio x1.75: $
              {quote.results.priceTier1.toFixed(2)}
            </Text>
            <Text style={styles.productMeta}>
              Costo Unidad: ${quote.results.unidCost.toFixed(2)} (
              {quote.details.pieces} pz)
            </Text>
            <View style={styles.productActions}>
              <Pressable
                style={styles.editBtn}
                onPress={() => onEdit(quote)}
              >
                <Text style={styles.btnTextWhite}>EDITAR</Text>
              </Pressable>
              <Pressable
                style={styles.deleteBtn}
                onPress={() => onDelete(quote.id)}
              >
                <Text style={styles.btnTextWhite}>ELIMINAR</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}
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
  emptyText: {
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
  productCard: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: { color: Colors.text, fontWeight: '800', fontSize: 16 },
  productDate: { color: Colors.textMuted, fontSize: 12 },
  productMeta: { color: Colors.textMuted, fontSize: 13 },
  productActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  editBtn: {
    flex: 1,
    backgroundColor: Colors.info,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: Colors.danger,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnTextWhite: { color: Colors.text, fontWeight: '800', fontSize: 12 },
});