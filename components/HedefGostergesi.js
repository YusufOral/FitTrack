import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Yazi } from './UI';
import { COLORS } from '../constants/theme';
export default function HedefGostergesi({ steps = 0, goal = 8000 }) {
 const ratio = Math.min(1, Math.max(0, steps / Math.max(1, goal)));
 return <View accessible accessibilityLabel={steps+' adım, hedef '+goal} style={{ alignItems: 'center', padding: 12 }}>
 <Svg width={190} height={190}><Circle cx={95} cy={95} r={80} fill="none" stroke={COLORS.lavender} strokeWidth={14}/><Circle cx={95} cy={95} r={80} fill="none" stroke={COLORS.secondary} strokeWidth={14} strokeDasharray={[ratio * 502.65, 502.65]} rotation={-90} origin="95,95" strokeLinecap="round"/></Svg>
 <View style={{ position: 'absolute', top: 72, alignItems: 'center' }}><Yazi bold style={{ fontSize: 28 }}>{steps.toLocaleString('tr-TR')}</Yazi><Yazi>/ {goal.toLocaleString('tr-TR')} adım</Yazi></View></View>;
}