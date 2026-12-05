import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors, Spacing } from '@/constants/theme';
import { OrderItem, OrderStatus } from '@/types/order';

interface OrderCardProps {
  order: OrderItem;
  isExpanded: boolean;
  onToggleExpand: (code: string) => void;
  onCopyCode: (code: string) => void;
  onUpdateClientName: (id: string, value: string) => void;
  onAddProduct: (orderId: string) => void;
  onRemoveLastProduct: (orderId: string) => void;
  onUpdateProduct: (
    orderId: string,
    productId: string,
    field: 'productName' | 'price' | 'quantity' | 'pay',
    value: string,
  ) => void;
  onMoveStatus: (id: string, nextStatus: OrderStatus) => void;
  onMarkPaidInSend: (id: string) => void;
  onDeleteOrder: (id: string) => void;
}

export function OrderCard({
  order,
  isExpanded,
  onToggleExpand,
  onCopyCode,
  onUpdateClientName,
  onAddProduct,
  onRemoveLastProduct,
  onUpdateProduct,
  onMoveStatus,
  onMarkPaidInSend,
  onDeleteOrder,
}: OrderCardProps) {
  const computedRows = order.products.map((item) => {
    const priceNum = Number(item.price || 0);
    const cantNum = Number(item.quantity || 0);
    const payNum = Number(item.pay || 0);
    const total = priceNum * cantNum;
    const rest = total - payNum;
    const isRowPaid = Math.abs(rest) < 0.0001;

    return {
      ...item,
      total,
      rest,
      isRowPaid,
    };
  });

  // TOTAL GLOB = sumatoria de todos los REST del pedido (lo que deben de este pedido)
  const totalGlobDebt = computedRows.reduce((sum, row) => sum + row.rest, 0);
  const allPaid =
    computedRows.length > 0 && computedRows.every((row) => row.isRowPaid);

  const isLockedPaidInSend = order.status === 'send' && allPaid;
  const canEditCatalogFields = order.status === 'todo' && !isLockedPaidInSend;
  const canEditPayField = !isLockedPaidInSend;

  // Color y texto del recuadro TOTAL GLOB
  let totalGlobBg = Colors.surfaceElevated;
  let totalGlobTextColor = Colors.text;
  let totalGlobDisplay = `$${totalGlobDebt.toFixed(2)}`;

  if (order.status === 'send') {
    if (allPaid) {
      totalGlobBg = '#16a34a';
      totalGlobTextColor = '#ffffff';
      totalGlobDisplay = 'PAID';
    } else {
      totalGlobBg = '#dc2626';
      totalGlobTextColor = '#ffffff';
    }
  }

  const handleTryMoveToDone = () => {
    const missingClient = !order.clientName.trim();
    const invalidProduct = order.products.some((prod) => {
      const priceVal = Number(prod.price);
      const cantVal = Number(prod.quantity);
      const payVal = Number(prod.pay);
      return (
        !prod.productName.trim() ||
        Number.isNaN(priceVal) ||
        priceVal <= 0 ||
        Number.isNaN(cantVal) ||
        cantVal <= 0 ||
        Number.isNaN(payVal)
      );
    });

    if (missingClient || invalidProduct) {
      Alert.alert(
        'Campos incompletos',
        'Completa CLIENT y en cada producto llena PRODUCT, PRICE (> 0) y CANT (> 0) antes de pasar a DONE.',
      );
      return;
    }

    onMoveStatus(order.id, 'done');
  };

  const confirmDelete = () => {
    Alert.alert(
      'Eliminar pedido',
      `¿Seguro que deseas borrar el pedido ${order.code}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: () => onDeleteOrder(order.id),
        },
      ],
    );
  };

  return (
    <View style={[styles.card, isLockedPaidInSend && styles.cardDisabled]}>
      <Pressable
        style={styles.headerRow}
        onPress={() => onToggleExpand(order.code)}
      >
        <View style={styles.codeGroup}>
          <Text style={styles.codeLabel}>CÓDIGO:</Text>
          <Text style={styles.codeValue}>{order.code}</Text>
          <Pressable
            style={styles.copyBtn}
            onPress={(e) => {
              e.stopPropagation();
              onCopyCode(order.code);
            }}
          >
            <Text style={styles.copyBtnText}>Copiar</Text>
          </Pressable>
        </View>

        <Text style={styles.arrow}>{isExpanded ? '▲' : '▼'}</Text>
      </Pressable>

      {/* Cabecera CLIENT + TOTAL GLOB */}
      <View style={styles.topMetaRow}>
        <View style={styles.clientBox}>
          <Text style={styles.miniLabel}>CLIENT</Text>
          <TextInput
            style={[
              styles.input,
              !canEditCatalogFields && styles.inputDisabled,
            ]}
            editable={canEditCatalogFields}
            placeholder="Cliente"
            placeholderTextColor={Colors.textMuted}
            value={order.clientName}
            onChangeText={(val) => onUpdateClientName(order.id, val)}
          />
        </View>

        <View style={[styles.totalGlobBox, { backgroundColor: totalGlobBg }]}>
          <Text
            style={[
              styles.miniLabel,
              {
                color:
                  order.status === 'send' ? '#ffffff' : Colors.textMuted,
              },
            ]}
          >
            TOTAL GLOB
          </Text>
          <Text style={[styles.totalGlobValue, { color: totalGlobTextColor }]}>
            {totalGlobDisplay}
          </Text>
        </View>
      </View>

      {isExpanded && (
        <View style={styles.body}>
          {computedRows.map((row) => (
            <View
              key={row.id}
              style={[
                styles.productBox,
                isLockedPaidInSend && styles.boxDisabled,
              ]}
            >
              <View style={styles.prodTopRow}>
                <View style={styles.flexFull}>
                  <Text style={styles.miniLabel}>PRODUCT</Text>
                  <TextInput
                    style={[
                      styles.input,
                      !canEditCatalogFields && styles.inputDisabled,
                    ]}
                    editable={canEditCatalogFields}
                    placeholder="Producto"
                    placeholderTextColor={Colors.textMuted}
                    value={row.productName}
                    onChangeText={(val) =>
                      onUpdateProduct(order.id, row.id, 'productName', val)
                    }
                  />
                </View>

                <View style={styles.mediumCol}>
                  <Text style={styles.miniLabel}>PRICE</Text>
                  <View
                    style={[
                      styles.prefixInputWrap,
                      !canEditCatalogFields && styles.inputDisabled,
                    ]}
                  >
                    <Text style={styles.prefixDollar}>$</Text>
                    <TextInput
                      style={styles.prefixInput}
                      editable={canEditCatalogFields}
                      keyboardType="decimal-pad"
                      value={row.price}
                      onChangeText={(val) =>
                        onUpdateProduct(order.id, row.id, 'price', val)
                      }
                    />
                  </View>
                </View>

                <View style={styles.smallCol}>
                  <Text style={styles.miniLabel}>CANT</Text>
                  <TextInput
                    style={[
                      styles.input,
                      !canEditCatalogFields && styles.inputDisabled,
                    ]}
                    editable={canEditCatalogFields}
                    keyboardType="numeric"
                    value={row.quantity}
                    onChangeText={(val) =>
                      onUpdateProduct(order.id, row.id, 'quantity', val)
                    }
                  />
                </View>
              </View>

              <View style={styles.prodBottomRow}>
                <View style={styles.calcCol}>
                  <Text style={styles.miniLabel}>TOTAL</Text>
                  <View
                    style={[
                      styles.readBox,
                      isLockedPaidInSend && styles.readBoxDisabled,
                    ]}
                  >
                    <Text style={styles.readBoxText}>
                      ${row.total.toFixed(2)}
                    </Text>
                  </View>
                </View>

                <View style={styles.calcCol}>
                  <Text style={styles.miniLabel}>PAY</Text>
                  <View
                    style={[
                      styles.prefixInputWrap,
                      !canEditPayField && styles.inputDisabled,
                    ]}
                  >
                    <Text style={styles.prefixDollar}>$</Text>
                    <TextInput
                      style={styles.prefixInput}
                      editable={canEditPayField}
                      keyboardType="decimal-pad"
                      value={row.pay}
                      onChangeText={(val) =>
                        onUpdateProduct(order.id, row.id, 'pay', val)
                      }
                    />
                  </View>
                </View>

                <View style={styles.calcCol}>
                  <Text style={styles.miniLabel}>REST</Text>
                  <View
                    style={[
                      styles.readBox,
                      isLockedPaidInSend && styles.readBoxDisabled,
                    ]}
                  >
                    <Text style={styles.readBoxText}>
                      ${row.rest.toFixed(2)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}

          {/* Controles inferiores por pestaña */}
          <View style={styles.footerControls}>
            <View style={styles.stepButtonsGroup}>
              {order.status === 'done' && (
                <Pressable
                  style={styles.redBtn}
                  onPress={() => onMoveStatus(order.id, 'todo')}
                >
                  <Text style={styles.btnTextWhite}>← TO DO</Text>
                </Pressable>
              )}

              {order.status === 'send' && (
                <Pressable
                  style={styles.redBtn}
                  onPress={() => onMoveStatus(order.id, 'done')}
                >
                  <Text style={styles.btnTextWhite}>← DONE</Text>
                </Pressable>
              )}

              {/* Solo en TO DO se pueden agregar o quitar productos */}
              {order.status === 'todo' && (
                <>
                  <Pressable
                    style={styles.plusMinusBtn}
                    onPress={() => onRemoveLastProduct(order.id)}
                  >
                    <Text style={styles.plusMinusText}>-</Text>
                  </Pressable>

                  <Pressable
                    style={styles.plusMinusBtn}
                    onPress={() => onAddProduct(order.id)}
                  >
                    <Text style={styles.plusMinusText}>+</Text>
                  </Pressable>
                </>
              )}
            </View>

            <View style={styles.rightButtonsGroup}>
              <Pressable style={styles.trashBtn} onPress={confirmDelete}>
                <Text style={styles.btnTextWhite}>Borrar</Text>
              </Pressable>

              {order.status === 'todo' && (
                <Pressable style={styles.greenBtn} onPress={handleTryMoveToDone}>
                  <Text style={styles.greenBtnText}>DONE →</Text>
                </Pressable>
              )}

              {order.status === 'done' && (
                <Pressable
                  style={styles.greenBtn}
                  onPress={() => onMoveStatus(order.id, 'send')}
                >
                  <Text style={styles.greenBtnText}>SEND →</Text>
                </Pressable>
              )}

              {order.status === 'send' && (
                <Pressable
                  style={[
                    styles.greenBtn,
                    isLockedPaidInSend && styles.btnDisabled,
                  ]}
                  disabled={isLockedPaidInSend}
                  onPress={() => onMarkPaidInSend(order.id)}
                >
                  <Text style={styles.greenBtnText}>
                    {isLockedPaidInSend ? 'PAID' : 'PAGADO'}
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  cardDisabled: {
    backgroundColor: '#262626',
    borderColor: '#404040',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  codeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  codeLabel: { color: Colors.textMuted, fontWeight: '700', fontSize: 11 },
  codeValue: { color: Colors.accent, fontWeight: '900', fontSize: 13 },
  copyBtn: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  copyBtnText: { color: Colors.text, fontSize: 10, fontWeight: '700' },
  arrow: { color: Colors.text, fontSize: 12, fontWeight: '800' },
  topMetaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  clientBox: { flex: 1.5, gap: 3 },
  totalGlobBox: {
    flex: 1,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalGlobValue: { fontWeight: '900', fontSize: 14 },
  miniLabel: { color: Colors.textMuted, fontSize: 10, fontWeight: '800' },
  input: {
    backgroundColor: Colors.surfaceElevated,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 13,
  },
  prefixInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingLeft: 8,
    paddingRight: 4,
  },
  prefixDollar: {
    color: Colors.textMuted,
    fontWeight: '800',
    fontSize: 13,
    marginRight: 2,
  },
  prefixInput: {
    flex: 1,
    color: Colors.text,
    paddingVertical: 6,
    paddingHorizontal: 2,
    fontSize: 13,
  },
  inputDisabled: {
    backgroundColor: '#3f3f46',
    color: '#d4d4d8',
    borderColor: '#52525b',
  },
  body: { gap: Spacing.sm, marginTop: 4 },
  productBox: {
    backgroundColor: Colors.bg,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: Spacing.sm,
    gap: Spacing.xs,
  },
  boxDisabled: {
    backgroundColor: '#333333',
    borderColor: '#52525b',
  },
  prodTopRow: { flexDirection: 'row', gap: Spacing.xs },
  flexFull: { flex: 2, gap: 3 },
  mediumCol: { flex: 1, gap: 3 },
  smallCol: { width: 62, gap: 3 },
  prodBottomRow: { flexDirection: 'row', gap: Spacing.xs },
  calcCol: { flex: 1, gap: 3 },
  readBox: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 7,
    justifyContent: 'center',
  },
  readBoxDisabled: {
    backgroundColor: '#3f3f46',
    borderColor: '#52525b',
  },
  readBoxText: { color: Colors.text, fontWeight: '800', fontSize: 12 },
  footerControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: 4,
  },
  stepButtonsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rightButtonsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  plusMinusBtn: {
    backgroundColor: Colors.text,
    width: 34,
    height: 34,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusMinusText: {
    color: Colors.accentText,
    fontWeight: '900',
    fontSize: 18,
    lineHeight: 20,
  },
  redBtn: {
    backgroundColor: Colors.danger,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  greenBtn: {
    backgroundColor: '#16a34a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  greenBtnText: { color: '#ffffff', fontWeight: '900', fontSize: 11 },
  trashBtn: {
    backgroundColor: '#3f3f46',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  btnDisabled: {
    backgroundColor: '#52525b',
    opacity: 0.7,
  },
  btnTextWhite: { color: '#ffffff', fontWeight: '800', fontSize: 11 },
});