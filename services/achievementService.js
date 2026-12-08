import AsyncStorage from '@react-native-async-storage/async-storage';
import { yerelTarih, toplamHesapla } from '../utils/calculations';
import { profiliGetir } from './firestoreService';
import { aktiviteleriGetir, rozetKaydet } from './firestoreService';
import { kazanilabilirRozetler } from '../constants/badges';
import { anlikBildirim } from './notificationService';
export async function basarilariKontrolEt(uid) {
 const activities = await aktiviteleriGetir(uid);
 for (const badge of kazanilabilirRozetler(activities)) {
 if (await rozetKaydet(uid, badge)) await anlikBildirim('Yeni bir rozet kazandın!', badge.name+' başarılarına eklendi.').catch(() => {});
 }
 const today = yerelTarih();
 const profile = await profiliGetir(uid);
 const key = 'fittrack-goal-'+uid+'-'+today;
 if (toplamHesapla(activities.filter(a=>a.date===today)).steps >= (profile?.dailyGoal || 8000) && !await AsyncStorage.getItem(key)) {
   if (await anlikBildirim('Hedef tamamlandı!', 'Bugünkü adım hedefine ulaştın.').catch(()=>false)) await AsyncStorage.setItem(key,'1');
 }
}
