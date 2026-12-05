import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Spacing } from '@/constants/theme';

export interface SubTabOption<T extends string> {
  key: T;
  label: string;
}

interface SubTabsProps<T extends string> {
  tabs: SubTabOption<T>[];
  activeTab: T;
  onChangeTab: (tab: T) => void;
}

export function SubTabs<T extends string>({
  tabs,
  activeTab,
  onChangeTab,
}: SubTabsProps<T>) {
  return (
    <View style={styles.subTabs}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            style={[styles.subTab, isActive && styles.subTabActive]}
            onPress={() => onChangeTab(tab.key)}
          >
            <Text style={[styles.subTabText, isActive && styles.subTabTextActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  subTabs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  subTab: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  subTabActive: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  subTabText: {
    color: Colors.text,
    fontWeight: '800',
    fontSize: 12,
  },
  subTabTextActive: {
    color: Colors.accentText,
  },
});