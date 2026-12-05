export const BrandLogos = {
  main: require('../../assets/images/WIX-O.svg'),
  bw: require('../../assets/images/LOGO-WiX-O-BYN.svg'),
} as const;

export type BrandLogoVariant = keyof typeof BrandLogos;