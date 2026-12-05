import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BrandLogos, BrandLogoVariant } from '../constants/logos';
import { Colors, Fonts } from '../constants/theme';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  width?: number;
  height?: number;
}

export function BrandLogo({
  variant = 'main',
  width = 140,
  height = 44,
}: BrandLogoProps) {
  const LogoAsset = BrandLogos[variant] as unknown as
    | React.ComponentType<{ width?: number; height?: number }>
    | undefined;

  if (LogoAsset && typeof LogoAsset === 'function') {
    return (
      <View style={[styles.container, { width, height }]}>
        <LogoAsset width={width} height={height} />
      </View>
    );
  }

  return (
    <View style={[styles.fallbackBox, { minWidth: width, minHeight: height }]}>
      <Text style={styles.fallbackText}>WiX-O</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: 8,
    backgroundColor: Colors.surface,
  },
  fallbackText: {
    fontFamily: Fonts.display,
    color: Colors.accent,
    fontSize: 20,
    letterSpacing: 1,
  },
});