import { useRouter } from 'expo-router';
import { Sayfa, Baslik, Yazi, Kart, Buton } from '../../components/UI';
import HedefGostergesi from '../../components/HedefGostergesi';
import VeriDurumu from '../../components/VeriDurumu';
import { useActivities, useProfile } from '../../hooks/useFitTrack';
import { toplamHesapla, yerelTarih, sureFormatla } from '../../utils/calculations';
import { COLORS } from '../../constants/theme';
export default function Dashboard() {
 const router = useRouter(); const activity = useActivities(); const profile = useProfile();
 const total = toplamHesapla(activity.data.filter(a => a.date === yerelTarih()));
 return <Sayfa><Yazi>BUGÜN SENİN GÜNÜN</Yazi><Baslik>Merhaba, {profile.data?.name || 'sporcu'}!</Baslik><VeriDurumu loading={activity.loading || profile.loading} error={activity.error || profile.error}/>
 <Kart><Yazi bold>Günlük adım hedefin</Yazi><HedefGostergesi steps={total.steps} goal={profile.data?.dailyGoal || 8000}/><Yazi style={{ textAlign: 'center' }}>Her adım, yeni bir başlangıç.</Yazi></Kart>
 <Kart style={{ backgroundColor: COLORS.blue }}><Yazi bold>{total.distance.toFixed(2)} km mesafe</Yazi><Yazi>{sureFormatla(total.duration)} aktif süre</Yazi><Yazi>{total.calories} kcal tahmini enerji</Yazi></Kart>
 <Buton baslik="Yeni aktivite başlat" onPress={() => router.push('/aktivite')}/><Buton baslik="İstatistiklerim" onPress={() => router.push('/istatistik')} renk={COLORS.accent}/><Buton baslik="Hareket sensörleri" onPress={() => router.push('/sensorler')}/></Sayfa>;
}