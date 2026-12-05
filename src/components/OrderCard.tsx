import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Fonts, Spacing } from '../constants/theme';
import { OrderItem, OrderStatus } from '../types/order';
import { formatMXN } from '../utils/calculations';

const STATUS_LABELS: Record<OrderStatus, string> = {
  cotizado: 'Cotizado',
  anticipo_recibido: 'Anticipo recibido',
  en_impresion: 'En impresión',
  acabados: 'Acabados / Armado',
  enviado: 'Enviado',
  entregado: 'Entregado',
};

interface OrderCardProps {
  order: OrderItem;
  onAdvanceStatus?: (orderId: string) => void;
  onDelete?: (orderId: string) => void;
}

export function OrderCard({
  order,
  onAdvanceStatus,
  onDelete,
}: OrderCardProps) {
  const isDelivered = order.orderStatus === 'entregado';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.clientName}>{order.clientName}</Text>
          <Text style={styles.productTitle}>
            {order.productTitle} · {order.material} ×{order.quantity}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            isDelivered ? styles.statusDone : styles.statusActive,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isDelivered ? styles.statusTextDone : styles.statusTextActive,
            ]}
          >
            {STATUS_LABELS[order.orderStatus]}
          </Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>
          Total: <Text style={styles.boldWhite}>{formatMXN(order.totalPrice)}</Text>
        </Text>
        <Text style={styles.metaText}>
          Anticipo:{' '}
          <Text style={styles.boldAccent}>{formatMXN(order.depositPaid)}</Text>
        </Text>
      </View>

      {order.trackingCode ? (
        <Text style={styles.trackingText}>Guía: {order.trackingCode}</Text>
      ) : null}

      {order.notes ? (
        <Text style={styles.notesText} numberOfLines={2}>
          {order.notes}
        </Text>
      ) : null}

      <View style={styles.actionsRow}>
        {!isDelivered && onAdvanceStatus ? (
          <TouchableOpacity
            style={styles.advanceBtn}
            onPress={() => onAdvanceStatus(order.id)}
            activeOpacity={0.85}
          >
            <Text style={styles.advanceBtnText}>Siguiente etapa</Text>
          </TouchableOpacity>
        ) : null}

        {onDelete ? (
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => onDelete(order.id)}
            activeOpacity={0.85}
          >
            <Text style={styles.deleteBtnText}>Eliminar</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  headerLeft: {
    flex: 1,
    gap: 2,
  },
  clientName: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 15,
  },
  productTitle: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 13,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.surfaceElevated,
  },
  statusDone: {
    borderColor: Colors.success,
    backgroundColor: Colors.surfaceElevated,
  },
  statusText: {
    fontFamily: Fonts.display,
    fontSize: 11,
  },
  statusTextActive: {
    color: Colors.accent,
  },
  statusTextDone: {
    color: Colors.success,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 13,
  },
  boldWhite: {
    fontFamily: Fonts.display,
    color: Colors.text,
  },
  boldAccent: {
    fontFamily: Fonts.display,
    color: Colors.accent,
  },
  trackingText: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
  },
  notesText: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
    fontStyle: 'italic',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.sm,
    marginTop: 2,
  },
  advanceBtn: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 3,
    borderRadius: 8,
  },
  advanceBtnText: {
    fontFamily: Fonts.display,
    color: Colors.background,
    fontSize: 12,
  },
  deleteBtn: {
    borderWidth: 1,
    borderColor: Colors.danger,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 3,
    borderRadius: 8,
  },
  deleteBtnText: {
    fontFamily: Fonts.display,
    color: Colors.danger,
    fontSize: 12,
  },
});