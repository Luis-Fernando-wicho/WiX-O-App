import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BrandLogo } from './BrandLogo';
import { Colors, Fonts, Spacing } from '../constants/theme';

interface TopBrandBarProps {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function TopBrandBar({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}: TopBrandBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        <BrandLogo variant="main" width={118} height={36} />
        {(title || subtitle) && (
          <View style={styles.titleGroup}>
            {title ? <Text style={styles.title}>{title}</Text> : null}
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
        )}
      </View>

      {actionLabel && onActionPress ? (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onActionPress}
          activeOpacity={0.8}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flexShrink: 1,
  },
  titleGroup: {
    flexShrink: 1,
  },
  title: {
    fontFamily: Fonts.display,
    color: Colors.text,
    fontSize: 16,
  },
  subtitle: {
    fontFamily: Fonts.body,
    color: Colors.textMuted,
    fontSize: 12,
  },
  actionButton: {
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.accent,
    backgroundColor: Colors.surface,
  },
  actionText: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 13,
  },
});