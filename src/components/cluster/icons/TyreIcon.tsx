import Svg, { Circle, Path } from 'react-native-svg';

type Props = { size: number; color: string };

export default function TyreIcon({ size, color }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5.5 5.5A9 9 0 0 0 5.5 18.5M18.5 5.5A9 9 0 0 1 18.5 18.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M5.5 5.5C9 3.5 15 3.5 18.5 5.5M5.5 18.5C9 20.5 15 20.5 18.5 18.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M12 7.5v6" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <Circle cx={12} cy={16.3} r={1.3} fill={color} />
    </Svg>
  );
}
