import Svg, { Circle, Path } from 'react-native-svg';

type Props = { size: number; color: string };

export default function TyreIcon({ size, color }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 3.5L4.2 5.8C2.9 9.2 3 13.6 4.6 17.2L6.6 19.5H17.4L19.4 17.2C21 13.6 21.1 9.2 19.8 5.8L18 3.5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M8 22v-1.6M12 22v-1.6M16 22v-1.6" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M12 7.5v5.5" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <Circle cx={12} cy={16} r={1.3} fill={color} />
    </Svg>
  );
}
