import Svg, { Path } from 'react-native-svg';

type Props = { size: number; color: string };

export default function OilIcon({ size, color }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 10h9l2-2h3l1 1.5 3.5-1 1 2.2-4 1.8V16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3.5L3 11.5z" fill={color} />
      <Path d="M4 8h5M6.5 8V6.5h3" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M21 13.5c1 1.4 1.5 2.3 1.5 3a1.5 1.5 0 0 1-3 0c0-.7.5-1.6 1.5-3z" fill={color} />
    </Svg>
  );
}
