/**
 * Official INKOVA logos — Brand Kit v3 (Dec 2026), files used as delivered
 * (SVG optimised only, never redrawn or recoloured).
 *   horizontal / stacked  = primary logo (house-nib icon + INKOVA)
 *   arabic                = إنكوفا horizontal, icon on the right (RTL pages)
 *   icon                  = the house-nib alone
 *   1208                  = secondary logo "1208 INKOVA" + CMYK dots
 * `dark` = for dark backgrounds (white logo, coloured drops/dots).
 * Charter minimum on screen: 120 px wide (stacked), 160 px (horizontal), 32 px (icon).
 */
type Kind = 'horizontal' | 'stacked' | 'arabic' | 'icon' | '1208';

const FILE: Record<Kind, string> = {
  horizontal: 'primary-horizontal',
  stacked: 'primary-stacked',
  arabic: 'arabic-horizontal',
  icon: 'icon',
  '1208': 'secondary-1208',
};

const RATIO: Record<Kind, number> = {
  horizontal: 910 / 348.8,
  stacked: 502 / 454.92,
  arabic: 820 / 348.8,
  icon: 325 / 348.8,
  '1208': 481.7 / 129.6,
};

export default function Logo({
  kind = 'horizontal',
  dark = true,
  height = 44,
  className = '',
}: {
  kind?: Kind;
  dark?: boolean;
  height?: number;
  className?: string;
}) {
  return (
    <img
      src={`/brand/inkova-${FILE[kind]}-${dark ? 'white-colour' : 'colour'}.svg`}
      alt={kind === '1208' ? '1208 INKOVA' : 'INKOVA Communication'}
      width={Math.round(height * RATIO[kind])}
      height={height}
      className={`block select-none ${className}`}
      draggable={false}
    />
  );
}
