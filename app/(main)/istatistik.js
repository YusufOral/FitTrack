import { useState } from 'react';
import { View } from 'react-native';
import { Sayfa, Baslik, Kart, Yazi, Buton } from '../../components/UI';
import VeriDurumu from '../../components/VeriDurumu';
import { useActivities } from '../../hooks/useFitTrack';
import { yerelTarih, toplamHesapla, sureFormatla } from '../../utils/calculations';
import { COLORS } from '../../constants/theme';
export default function Istatistik(){const live=useActivities();const [period,setPeriod]=useState(7);const dates=Array.from({length:period},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(period-1-i));return yerelTarih(d);});const groups=dates.map(date=>({date,...toplamHesapla(live.data.filter(a=>a.date===date))}));const total=toplamHesapla(live.data.filter(a=>dates.includes(a.date)));const max=Math.max(1,...groups.map(a=>a.steps));return <Sayfa><Baslik>Ritmini keşfet</Baslik>{[[1,'Bugün'],[7,'Son 7 gün'],[30,'Son 30 gün']].map(([n,label])=><Buton key={n} baslik={(period===n?'✓ ':'')+label} onPress={()=>setPeriod(n)}/>)}<VeriDurumu {...live}/><Kart><Yazi bold>{total.steps} adım · {total.distance.toFixed(2)} km</Yazi><Yazi>{sureFormatla(total.duration)} · {total.calories} kcal</Yazi></Kart><Kart><Yazi bold>Günlük adımlar</Yazi>{groups.map(g=><View key={g.date} accessible accessibilityLabel={g.date+': '+g.steps+' adım'} style={{gap:4}}><Yazi>{g.date} · {g.steps} adım</Yazi><View style={{height:12,backgroundColor:COLORS.lavender,borderRadius:6}}><View style={{height:12,width:(g.steps/max*100)+'%',backgroundColor:COLORS.secondary,borderRadius:6}}/></View></View>)}</Kart></Sayfa>;}
