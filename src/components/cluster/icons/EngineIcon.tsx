import Svg, { Path } from 'react-native-svg';

type Props = { size: number; color: string };

export default function EngineIcon({ size, color }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M8 7h5M10.5 7V5M8.5 5h4M4 10v6M2 12v2M6 9h8.5l2 2.5H19V10h2v7h-2v-2h-2.5L14 17.5H8l-2-2z" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
