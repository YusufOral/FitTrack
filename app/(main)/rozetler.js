import { useState } from 'react';
import { Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Sayfa, Baslik, Yazi, Kart, Buton } from '../../components/UI';
import VeriDurumu from '../../components/VeriDurumu';
import { BADGES } from '../../constants/badges';
import { COLORS } from '../../constants/theme';
import { useBadges } from '../../hooks/useFitTrack';
import { useAuth } from '../../context/AuthContext';
import { basarilariKontrolEt } from '../../services/achievementService';
export default function Rozetler(){const live=useBadges();const {user}=useAuth();const [busy,setBusy]=useState(false);return <Sayfa><Baslik>Küçük adımlar, büyük başarılar</Baslik><Yazi>{live.data.length} / {BADGES.length} rozet kazanıldı</Yazi><VeriDurumu {...live}/>{BADGES.map(b=>{const won=live.data.find(x=>x.id===b.id);return <Kart key={b.id} style={{backgroundColor:won?COLORS.peach:COLORS.lavender}}><Ionicons name={b.icon} size={32} color={won?COLORS.accent:COLORS.muted}/><Yazi bold>{b.name} · {won?'Kazanıldı':'Kilitli'}</Yazi><Yazi>{b.description}</Yazi>{won?.earnedAt?.toDate&&<Yazi>{won.earnedAt.toDate().toLocaleDateString('tr-TR')}</Yazi>}</Kart>;})}<Buton baslik="Başarıları kontrol et" disabled={busy} onPress={async()=>{setBusy(true);try{await basarilariKontrolEt(user.uid);}catch{Alert.alert('Kontrol tamamlanamadı','Bağlantınızı kontrol edin.');}finally{setBusy(false);}}}/></Sayfa>;}
