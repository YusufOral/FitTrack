import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Sayfa, Baslik, Yazi, Kart, Buton, Alan } from '../../components/UI';
import RotaHaritasi from '../../components/RotaHaritasi';
import { useWorkout } from '../../hooks/useWorkout';
import { useProfile } from '../../hooks/useFitTrack';
import { useAuth } from '../../context/AuthContext';
import { aktiviteEkle } from '../../services/firestoreService';
import { basarilariKontrolEt } from '../../services/achievementService';
import { activityValues } from '../../utils/activity';
import { sureFormatla, adimMesafesi, hizHesapla } from '../../utils/calculations';
import { COLORS } from '../../constants/theme';
export default function Aktivite() {
 const workout = useWorkout(); const { user } = useAuth(); const profile = useProfile();
 const [type,setType]=useState('Yürüyüş'); const [steps,setSteps]=useState('0'); const [minutes,setMinutes]=useState('30'); const [distance,setDistance]=useState(''); const [busy,setBusy]=useState(false);
 useFocusEffect(useCallback(() => () => workout.pause(), [workout.pause]));
 useEffect(() => { if(workout.status === 'finished') { setSteps(String(workout.steps)); setMinutes(String(workout.seconds / 60)); setDistance(workout.hasGPS ? String(workout.distance) : ''); } },[workout.status]);
 async function save() {
  if(busy) return;
  try {
   const values=activityValues({type,steps:type==='Bisiklet'?0:steps,duration:workout.status==='manual'?Number(minutes.replace(',','.'))*60:workout.seconds,distance:distance.trim()===''?adimMesafesi(Number(steps)):distance,date:workout.date});
   setBusy(true);
   await aktiviteEkle(user.uid,{...values,stepSource:workout.hasStepSensor&&workout.status!=='manual'?'sensor':'manual',distanceSource:workout.hasGPS&&workout.status!=='manual'?'gps':distance.trim()===''?'estimated':'manual',goalAtSave:profile.data?.dailyGoal||8000,route:workout.status==='manual'?[]:workout.route});
   workout.reset(); setSteps('0'); setDistance('');
   Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(()=>{});
   try { await basarilariKontrolEt(user.uid); Alert.alert('Kaydedildi','Aktiviten geçmişine eklendi.'); }
   catch { Alert.alert('Aktivite kaydedildi','Rozet kontrolü tamamlanamadı. Rozetler ekranından tekrar deneyebilirsiniz.'); }
  } catch(error) { Alert.alert('Kaydedilemedi',error.message); } finally { setBusy(false); }
 }
 const editing=['finished','manual'].includes(workout.status);
 return <Sayfa><Baslik>Harekete geç</Baslik><Yazi>Yürüyüş, koşu ya da bisiklet. Kendi ritmini bul.</Yazi>
 {workout.status==='ready'&&<><Kart>{['Yürüyüş','Koşu','Bisiklet'].map(t=><Buton key={t} baslik={(type===t?'✓ ':'')+t} renk={type===t?COLORS.secondary:COLORS.primary} onPress={()=>setType(t)}/>)}</Kart><Buton baslik={workout.starting?'İzinler kontrol ediliyor…':'Aktiviteyi başlat'} disabled={workout.starting} onPress={()=>workout.start(type)}/><Buton baslik="Manuel aktivite ekle" disabled={workout.starting} onPress={()=>{setSteps('0');setDistance('');setMinutes('30');workout.manual();}} renk={COLORS.accent}/></>}
 {workout.status!=='ready'&&<Kart><Yazi bold>{type} · {({running:'Devam ediyor',paused:'Duraklatıldı',finished:'Tamamlandı',manual:'Manuel kayıt'})[workout.status]}</Yazi><Baslik>{sureFormatla(workout.seconds)}</Baslik><Yazi>{workout.steps} adım · {workout.distance.toFixed(2)} km</Yazi><Yazi>Ortalama hız: {hizHesapla(workout.distance,workout.seconds).toFixed(1)} km/sa</Yazi><Yazi>GPS: {workout.gpsReady?'izleniyor':'kapalı / bekleniyor'} · Adım sayar: {workout.stepSensor?'etkin':'manuel giriş kullanılabilir'}</Yazi></Kart>}
 {['running','paused'].includes(workout.status)&&<><RotaHaritasi route={workout.route}/><Buton baslik={workout.status==='running'?'Duraklat':'Devam et'} disabled={workout.starting} onPress={()=>workout.status==='running'?workout.pause():workout.start(type)}/><Buton baslik="Bitir ve gözden geçir" onPress={workout.finish} renk={COLORS.accent}/></>}
 {editing&&<Kart><Baslik>Aktiviteni kaydet</Baslik>{type!=='Bisiklet'&&<Alan etiket="Adım sayısı" keyboardType="number-pad" value={steps} editable={!workout.hasStepSensor} onChangeText={setSteps}/>}{workout.status==='manual'&&<Alan etiket="Süre (dakika)" keyboardType="decimal-pad" value={minutes} onChangeText={setMinutes}/>}<Alan etiket="Mesafe (km, boşsa adımdan tahmin edilir)" keyboardType="decimal-pad" value={distance} editable={!workout.hasGPS} onChangeText={setDistance}/><Yazi>Kalori ve adımdan mesafe hesapları yaklaşık değerlerdir.</Yazi><Buton baslik={busy?'Kaydediliyor…':'Aktiviteyi kaydet'} onPress={save} disabled={busy||profile.loading||!!profile.error}/><Buton baslik="Vazgeç" onPress={workout.reset} disabled={busy} renk={COLORS.primary}/></Kart>}
 </Sayfa>;
}