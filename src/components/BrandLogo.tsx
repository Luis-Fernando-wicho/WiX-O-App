import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

interface BrandLogoProps {
  xml: string;
  width?: number;
  height?: number;
  flipY?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function BrandLogo({
  xml,
  width = 96,
  height = 32,
  flipY = false,
  style,
}: BrandLogoProps) {
  const whiteXml = xml
    .replace(/fill="(#000000|#000|black)"/gi, 'fill="#FFFFFF"')
    .replace(/stroke="(#000000|#000|black)"/gi, 'stroke="#FFFFFF"')
    .replace(/<path(?![^>]*\bfill=)/gi, '<path fill="#FFFFFF"');

  return (
    <View style={[styles.wrap, { width, height }, style]}>
      <SvgXml
        xml={whiteXml}
        color="#FFFFFF"
        width={width}
        height={height}
        style={flipY ? styles.flipY : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flipY: {
    transform: [{ scaleY: -1 }],
  },
});