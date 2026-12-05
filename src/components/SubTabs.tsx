import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Fonts, Spacing } from '../constants/theme';

export interface SubTabOption<T extends string> {
  key: T;
  label: string;
  badge?: number;
}

interface SubTabsProps<T extends string> {
  tabs: SubTabOption<T>[];
  activeTab: T;
  onChange: (tab: T) => void;
}

export function SubTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
}: SubTabsProps<T>) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onChange(tab.key)}
            activeOpacity={0.85}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
            {typeof tab.badge === 'number' && tab.badge > 0 ? (
              <View style={[styles.badge, isActive && styles.badgeActive]}>
                <Text
                  style={[styles.badgeText, isActive && styles.badgeTextActive]}
                >
                  {tab.badge}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    padding: Spacing.xs,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.xs,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: 8,
    gap: 6,
  },
  tabActive: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  label: {
    fontFamily: Fonts.display,
    color: Colors.textMuted,
    fontSize: 13,
  },
  labelActive: {
    color: Colors.accent,
  },
  badge: {
    backgroundColor: Colors.border,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 999,
  },
  badgeActive: {
    backgroundColor: Colors.accent,
  },
  badgeText: {
    fontFamily: Fonts.body,
    color: Colors.text,
    fontSize: 11,
  },
  badgeTextActive: {
    color: Colors.background,
  },
});