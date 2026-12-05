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
import { OrderCard } from '@/components/OrderCard';
import { SubTabOption, SubTabs } from '@/components/SubTabs';
import { Colors, Spacing } from '@/constants/theme';
import { OrderItem, OrderProductItem, OrderStatus } from '@/types/order';

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function generarCodigoPedido(): string {
  const ahora = new Date();
  const dia = String(ahora.getDate()).padStart(2, '0');
  const hora = String(ahora.getHours()).padStart(2, '0');
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const abecedario = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letra1 = abecedario.charAt(
    Math.floor(Math.random() * abecedario.length),
  );
  const letra2 = abecedario.charAt(
    Math.floor(Math.random() * abecedario.length),
  );
  return `WX${dia}${hora}${mes}${letra1}${letra2}`;
}

function createEmptyProduct(): OrderProductItem {
  return {
    id: createId(),
    productName: '',
    price: '0',
    quantity: '1',
    pay: '0',
  };
}

export default function WibasScreen() {
  const [activeTab, setActiveTab] = useState<OrderStatus>('todo');
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [expandedCodes, setExpandedCodes] = useState<string[]>([]);

  // Sumatoria de TOTAL GLOB de todos los pedidos de las 3 pantallas
  const globalSumAllOrders = useMemo(() => {
    return orders.reduce((accOrder, order) => {
      const orderTotal = order.products.reduce((accProd, prod) => {
        return accProd + Number(prod.price || 0) * Number(prod.quantity || 0);
      }, 0);
      return accOrder + orderTotal;
    }, 0);
  }, [orders]);

  const counts = useMemo(
    () => ({
      todo: orders.filter((o) => o.status === 'todo').length,
      done: orders.filter((o) => o.status === 'done').length,
      send: orders.filter((o) => o.status === 'send').length,
    }),
    [orders],
  );

  const tabs: SubTabOption<OrderStatus>[] = [
    { key: 'todo', label: `TO DO (${counts.todo})` },
    { key: 'done', label: `DONE (${counts.done})` },
    { key: 'send', label: `SEND (${counts.send})` },
  ];

  const filteredOrders = useMemo(
    () => orders.filter((o) => o.status === activeTab),
    [orders, activeTab],
  );

  // Solo en TO DO se pueden agregar pedidos
  const handleAddOrder = () => {
    const code = generarCodigoPedido();
    const newOrder: OrderItem = {
      id: createId(),
      code,
      clientName: '',
      products: [createEmptyProduct()],
      status: 'todo',
      createdAt: new Date().toLocaleDateString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setExpandedCodes((prev) => [...prev, code]);
  };

  const handleToggleExpand = (code: string) => {
    setExpandedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleCopyCode = (code: string) => {
    Alert.alert('Código de pedido', code);
  };

  const handleUpdateClientName = (id: string, value: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, clientName: value } : order,
      ),
    );
  };

  const handleAddProduct = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, products: [...order.products, createEmptyProduct()] }
          : order,
      ),
    );
  };

  const handleRemoveLastProduct = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId || order.products.length <= 1) return order;
        return { ...order, products: order.products.slice(0, -1) };
      }),
    );
  };

  const handleUpdateProduct = (
    orderId: string,
    productId: string,
    field: 'productName' | 'price' | 'quantity' | 'pay',
    value: string,
  ) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        return {
          ...order,
          products: order.products.map((prod) =>
            prod.id === productId ? { ...prod, [field]: value } : prod,
          ),
        };
      }),
    );
  };

  const handleMoveStatus = (id: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: nextStatus } : order,
      ),
    );
  };

  // Botón verde en SEND: iguala PAY al TOTAL de cada producto del pedido
  const handleMarkPaidInSend = (id: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order;
        return {
          ...order,
          products: order.products.map((prod) => {
            const total = Number(prod.price || 0) * Number(prod.quantity || 0);
            return { ...prod, pay: String(total) };
          }),
        };
      }),
    );
  };

  const handleDeleteOrder = (id: string) => {
    const target = orders.find((o) => o.id === id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
    if (target) {
      setExpandedCodes((prev) => prev.filter((c) => c !== target.code));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Barra superior con logo wix-o y sumatoria global de las 3 pantallas */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.brandLeft}>
          <Text style={styles.brandText}>← wix-o</Text>
        </Pressable>

        <View style={styles.globalSumBox}>
          <Text style={styles.globalSumText}>
            ${globalSumAllOrders.toFixed(2)}
          </Text>
        </View>
      </View>

      <SubTabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === 'todo' && (
          <Pressable style={styles.addOrderBtn} onPress={handleAddOrder}>
            <Text style={styles.addOrderBtnText}>+ PEDIDO</Text>
          </Pressable>
        )}

        {filteredOrders.length === 0 ? (
          <Text style={styles.emptyText}>
            {activeTab === 'todo'
              ? 'No hay pedidos en TO DO. Toca "+ PEDIDO" para agregar uno.'
              : `No hay pedidos en ${activeTab.toUpperCase()}.`}
          </Text>
        ) : (
          filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              isExpanded={expandedCodes.includes(order.code)}
              onToggleExpand={handleToggleExpand}
              onCopyCode={handleCopyCode}
              onUpdateClientName={handleUpdateClientName}
              onAddProduct={handleAddProduct}
              onRemoveLastProduct={handleRemoveLastProduct}
              onUpdateProduct={handleUpdateProduct}
              onMoveStatus={handleMoveStatus}
              onMarkPaidInSend={handleMarkPaidInSend}
              onDeleteOrder={handleDeleteOrder}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  brandLeft: { paddingVertical: 4 },
  brandText: { color: Colors.text, fontWeight: '800', fontSize: 16 },
  globalSumBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  globalSumText: { color: Colors.text, fontWeight: '900', fontSize: 14 },
  scrollContent: { padding: Spacing.md, paddingBottom: 48, gap: Spacing.md },
  addOrderBtn: {
    backgroundColor: Colors.text,
    paddingVertical: 11,
    borderRadius: 6,
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 28,
  },
  addOrderBtnText: {
    color: Colors.accentText,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0.6,
  },
  emptyText: {
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
});