/**
 * Official INKOVA logo — files extracted as-is from the brand charter
 * (inkova charter.pdf, pages 4–5): cropped only, never redrawn or recoloured.
 *   primary        = drop + wordmark, dark (for light backgrounds)
 *   primary-white  = drop + wordmark, white (for dark backgrounds)
 *   icon / icon-white = the drop alone
 * Minimum sizes from the charter: ~140 px wide (primary), ~110 px (icon) in print;
 * on screen we never go below 34 px tall for the icon.
 */
type Variant = 'primary' | 'primary-white' | 'icon' | 'icon-white';

const RATIO: Record<Variant, number> = {
  primary: 566 / 349,
  'primary-white': 567 / 349,
  icon: 181 / 262,
  'icon-white': 193 / 279,
};

export default function Logo({ variant = 'primary-white', height = 44, className = '' }: { variant?: Variant; height?: number; className?: string }) {
  return (
    <img
      src={`/brand/inkova-${variant}.svg`}
      alt="INKOVA Communication"
      width={Math.round(height * RATIO[variant])}
      height={height}
      className={`block select-none ${className}`}
      draggable={false}
    />
  );
}
