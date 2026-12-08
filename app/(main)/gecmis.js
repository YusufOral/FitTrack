import { useState } from 'react';
import { Alert } from 'react-native';
import { Sayfa, Baslik, Yazi, Kart, Alan, Buton } from '../../components/UI';
import VeriDurumu from '../../components/VeriDurumu';
import RotaHaritasi from '../../components/RotaHaritasi';
import { useActivities } from '../../hooks/useFitTrack';
import { useAuth } from '../../context/AuthContext';
import { aktiviteSil, aktiviteGuncelle } from '../../services/firestoreService';
import { basarilariKontrolEt } from '../../services/achievementService';
import { activityValues } from '../../utils/activity';
import { sureFormatla } from '../../utils/calculations';
import { COLORS } from '../../constants/theme';
export default function Gecmis() {
 const live=useActivities(); const {user}=useAuth(); const [filter,setFilter]=useState('Tümü'); const [date,setDate]=useState(''); const [edit,setEdit]=useState(null); const [detail,setDetail]=useState(null); const [busy,setBusy]=useState(false);
 async function save(){try{const values=activityValues(edit);setBusy(true);await aktiviteGuncelle(user.uid,edit.id,{...values,stepSource:'manual',distanceSource:'manual'});setEdit(null);try{await basarilariKontrolEt(user.uid);}catch{Alert.alert('Kayıt güncellendi','Rozetleri yenilemek için Rozetler ekranını kullanın.');}}catch(e){Alert.alert('Güncellenemedi',e.message);}finally{setBusy(false);}}
 function remove(id){Alert.alert('Aktivite silinsin mi?','Bu işlem geri alınamaz. Kazanılmış rozetler korunur.',[{text:'Vazgeç',style:'cancel'},{text:'Sil',style:'destructive',onPress:async()=>{setBusy(true);try{await aktiviteSil(user.uid,id);}catch{Alert.alert('Silinemedi','Bağlantınızı kontrol edin.');}finally{setBusy(false);}}}]);}
 const list=live.data.filter(a=>(filter==='Tümü'||a.type===filter)&&(!date||a.date===date));
 return <Sayfa><Baslik>Aktivite geçmişin</Baslik><VeriDurumu {...live}/><Kart>{['Tümü','Yürüyüş','Koşu','Bisiklet'].map(t=><Buton key={t} baslik={(filter===t?'✓ ':'')+t} onPress={()=>setFilter(t)}/>)}<Alan etiket="Tarih filtresi (YYYY-AA-GG, boşsa tümü)" value={date} onChangeText={setDate}/></Kart>
 {edit&&<Kart><Baslik>Kaydı düzenle</Baslik>{['Yürüyüş','Koşu','Bisiklet'].map(t=><Buton key={t} baslik={(edit.type===t?'✓ ':'')+t} onPress={()=>setEdit({...edit,type:t})}/>)}{[['steps','Adım'],['duration','Süre (saniye)'],['distance','Mesafe (km)'],['date','Tarih (YYYY-AA-GG)']].map(([key,label])=><Alan key={key} etiket={label} value={String(edit[key])} onChangeText={v=>setEdit({...edit,[key]:v})}/>)}<Buton baslik="Değişiklikleri kaydet" onPress={save} disabled={busy}/><Buton baslik="Vazgeç" onPress={()=>setEdit(null)} disabled={busy}/></Kart>}
 {!live.loading&&!list.length&&<Kart><Yazi>Henüz bu filtreye uygun aktivite yok. İlk aktiviteni kaydetmeye ne dersin?</Yazi></Kart>}
 {list.map(a=><Kart key={a.id}><Yazi bold>{a.type} · {a.date}</Yazi><Yazi>{a.steps} adım · {a.distance.toFixed(2)} km · {sureFormatla(a.duration)}</Yazi><Yazi>{a.calories} kcal · {a.speed.toFixed(1)} km/sa</Yazi><Buton baslik={detail===a.id?'Rotayı gizle':'Rotayı görüntüle'} onPress={()=>setDetail(detail===a.id?null:a.id)}/>{detail===a.id&&<RotaHaritasi route={a.route}/>}<Buton baslik="Düzenle" disabled={busy} onPress={()=>setEdit({...a})}/><Buton baslik="Sil" renk={COLORS.danger} disabled={busy} onPress={()=>remove(a.id)}/></Kart>)}</Sayfa>;
}