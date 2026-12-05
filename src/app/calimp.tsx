import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CalculatorView } from '@/components/CalculatorView';
import { ProductsListView } from '@/components/ProductsListView';
import { Colors, Spacing } from '@/constants/theme';
import { ExtraItem, SavedQuote } from '@/types/quote';
import { calculateQuote } from '@/utils/calculations';

type CalimpTab = 'calc' | 'prod';

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function CalimpScreen() {
  const [activeTab, setActiveTab] = useState<CalimpTab>('calc');

  const [productName, setProductName] = useState('');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('0');
  const [filamentCost, setFilamentCost] = useState('0');
  const [realprice, setRealprice] = useState('0');
  const [pieces, setPieces] = useState('0');
  const [unidPrice, setUnidPrice] = useState('0');
  const [extras, setExtras] = useState<ExtraItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([]);

  const results = useMemo(
    () =>
      calculateQuote({
        hours,
        minutes,
        filamentCost,
        realprice,
        pieces,
        unidPrice,
        extras,
      }),
    [hours, minutes, filamentCost, realprice, pieces, unidPrice, extras],
  );

  const handleAddExtra = () => {
    setExtras((prev) => [
      ...prev,
      { id: createId(), name: '', price: '0', quantity: '1' },
    ]);
  };

  const handleUpdateExtra = (
    id: string,
    field: keyof Omit<ExtraItem, 'id'>,
    value: string,
  ) => {
    setExtras((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleRemoveExtra = (id: string) => {
    setExtras((prev) => prev.filter((item) => item.id !== id));
  };

  const resetForm = () => {
    setProductName('');
    setHours('0');
    setMinutes('0');
    setFilamentCost('0');
    setRealprice('0');
    setPieces('0');
    setUnidPrice('0');
    setExtras([]);
    setEditingId(null);
  };

  const handleSaveQuote = () => {
    if (!productName.trim()) {
      Alert.alert(
        'Nombre requerido',
        'Ingresa un nombre para el producto antes de guardar.',
      );
      return;
    }

    const quoteData: SavedQuote = {
      id: editingId ?? createId(),
      date: new Date().toLocaleDateString(),
      productName: productName.trim(),
      details: {
        hours,
        minutes,
        filamentCost,
        pieces,
        realprice,
        unidPrice,
        extras,
      },
      results,
    };

    if (editingId) {
      setSavedQuotes((prev) =>
        prev.map((q) => (q.id === editingId ? quoteData : q)),
      );
    } else {
      setSavedQuotes((prev) => [quoteData, ...prev]);
    }

    resetForm();
    Alert.alert('Listo', 'Producto guardado en la lista de productos.');
  };

  const handleEditQuote = (quote: SavedQuote) => {
    setProductName(quote.productName);
    setHours(String(quote.details.hours ?? 0));
    setMinutes(String(quote.details.minutes ?? 0));
    setFilamentCost(String(quote.details.filamentCost ?? 0));
    setPieces(String(quote.details.pieces ?? 0));
    setRealprice(String(quote.details.realprice ?? 0));
    setUnidPrice(String(quote.details.unidPrice ?? 0));
    setExtras(quote.details.extras ?? []);
    setEditingId(quote.id);
    setActiveTab('calc');
  };

  const handleDeleteQuote = (idToRemove: string) => {
    setSavedQuotes((prev) => prev.filter((q) => q.id !== idToRemove));
    if (editingId === idToRemove) {
      resetForm();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Inicio</Text>
        </Pressable>
        <Text style={styles.headerBrand}>wix-o</Text>
      </View>

      <View style={styles.subTabs}>
        <Pressable
          style={[styles.subTab, activeTab === 'calc' && styles.subTabActive]}
          onPress={() => setActiveTab('calc')}
        >
          <Text
            style={[
              styles.subTabText,
              activeTab === 'calc' && styles.subTabTextActive,
            ]}
          >
            CALIMP
          </Text>
        </Pressable>

        <Pressable
          style={[styles.subTab, activeTab === 'prod' && styles.subTabActive]}
          onPress={() => setActiveTab('prod')}
        >
          <Text
            style={[
              styles.subTabText,
              activeTab === 'prod' && styles.subTabTextActive,
            ]}
          >
            PROD ({savedQuotes.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === 'calc' ? (
          <CalculatorView
            productName={productName}
            onChangeProductName={setProductName}
            hours={hours}
            onChangeHours={setHours}
            minutes={minutes}
            onChangeMinutes={setMinutes}
            filamentCost={filamentCost}
            onChangeFilamentCost={setFilamentCost}
            realprice={realprice}
            onChangeRealprice={setRealprice}
            pieces={pieces}
            onChangePieces={setPieces}
            unidPrice={unidPrice}
            onChangeUnidPrice={setUnidPrice}
            extras={extras}
            onAddExtra={handleAddExtra}
            onUpdateExtra={handleUpdateExtra}
            onRemoveExtra={handleRemoveExtra}
            results={results}
            editingId={editingId}
            onSave={handleSaveQuote}
            onCancelEdit={resetForm}
          />
        ) : (
          <ProductsListView
            quotes={savedQuotes}
            onEdit={handleEditQuote}
            onDelete={handleDeleteQuote}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backBtn: { paddingVertical: 4, paddingHorizontal: 8 },
  backBtnText: { color: Colors.text, fontWeight: '600' },
  headerBrand: { color: Colors.text, fontWeight: '800', fontSize: 16 },
  subTabs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  subTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  subTabActive: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  subTabText: { color: Colors.text, fontWeight: '800', fontSize: 12 },
  subTabTextActive: { color: Colors.accentText },
  scrollContent: { padding: Spacing.md, paddingBottom: 48, gap: Spacing.md },
});