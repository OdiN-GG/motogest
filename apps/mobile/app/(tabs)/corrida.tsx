import { useEffect, useRef, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { theme } from '@/constants/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Header } from '@/components/ui/Header'
import { useCountUp } from '@/hooks/useCountUp'
import { IcMap, IcPause, IcPlay, IcStop, IcCheck, IcAlert, IcSpark, IcChevR } from '@/components/icons'

const PLATFORMS = [
  { id: 'ifood', name: 'iFood', color: '#EA1D2C' },
  { id: 'rappi', name: 'Rappi', color: '#FF7235' },
  { id: 'uber', name: 'Uber', color: '#E5E5E5' },
  { id: '99', name: '99', color: '#FFD500' },
  { id: 'indrive', name: 'inDrive', color: '#C1F11D' },
]

const DELIVERIES = [
  { addr: 'R. Augusta, 1240', val: 18.5, km: 2.8, done: true },
  { addr: 'Av. Paulista, 900', val: 24.0, km: 3.2, done: true },
  { addr: 'R. Oscar Freire, 521', val: 22.0, km: 2.4, done: true },
]

const OFFER = { val: 6.5, km: 4.2, plat: 'iFood', platColor: '#EA1D2C' }

function fmt(s: number) {
  const h = Math.floor(s / 3600).toString().padStart(2, '0')
  const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${h}:${m}:${sec}`
}

export default function Corrida() {
  const [running, setRunning] = useState(true)
  const [seconds, setSeconds] = useState(847)
  const [platform, setPlatform] = useState('ifood')
  const [showOverlay, setShowOverlay] = useState(false)

  const interval = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (running) {
      interval.current = setInterval(() => setSeconds((s) => s + 1), 1000)
    } else {
      if (interval.current) clearInterval(interval.current)
    }
    return () => { if (interval.current) clearInterval(interval.current) }
  }, [running])

  const dist = useCountUp(8.4, { duration: 900, decimals: 1 })
  const earned = useCountUp(64.5, { duration: 900, decimals: 2 })
  const rkm = (64.5 / 8.4).toFixed(2)
  const avg = 1.92
  const offerRkm = OFFER.val / OFFER.km
  const offerOk = offerRkm >= avg

  return (
    <View style={styles.flex}>
      <Header title="Corrida ativa" back={false} action={<IcMap size={18} color={theme.text2} />} />

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Timer card */}
        <Card style={styles.timerCard}>
          <View style={styles.liveRow}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>AO VIVO</Text>
          </View>
          <Text style={styles.timerLabel}>Tempo decorrido</Text>
          <Text style={styles.timer}>{fmt(seconds)}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Distância</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{dist}</Text>
                <Text style={styles.statUnit}>km</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Ganho</Text>
              <Text style={[styles.statValue, { color: theme.green }]}>R$ {earned}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statLabel}>R$/km</Text>
              <Text style={[styles.statValue, { color: theme.primary }]}>{rkm}</Text>
            </View>
          </View>
        </Card>

        {/* Platform picker */}
        <View>
          <Text style={styles.sectionLabel}>Plataforma</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
            {PLATFORMS.map((p) => {
              const active = p.id === platform
              return (
                <TouchableOpacity
                  key={p.id}
                  onPress={() => setPlatform(p.id)}
                  style={[
                    styles.platChip,
                    active && { backgroundColor: p.color + '22', borderColor: p.color },
                  ]}
                >
                  <View style={[styles.platDot, { backgroundColor: p.color }]} />
                  <Text style={[styles.platName, active && { color: p.color }]}>{p.name}</Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </View>

        {/* Deliveries */}
        <View>
          <View style={styles.deliveriesHeader}>
            <Text style={styles.sectionLabel}>Entregas desta corrida · {DELIVERIES.length}</Text>
            <TouchableOpacity style={styles.analyzeChip} onPress={() => setShowOverlay(true)}>
              <IcSpark size={12} color={theme.primary} />
              <Text style={styles.analyzeText}>Analisar próxima</Text>
            </TouchableOpacity>
          </View>
          <Card>
            {DELIVERIES.map((d, i) => (
              <View key={i} style={[styles.deliveryRow, i < DELIVERIES.length - 1 && styles.deliveryBorder]}>
                <View style={styles.deliveryIcon}>
                  <IcCheck size={14} color={theme.green} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.deliveryAddr}>{d.addr}</Text>
                  <Text style={styles.deliveryKm}>{d.km} km</Text>
                </View>
                <Text style={styles.deliveryVal}>R$ {d.val.toFixed(2)}</Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.pauseBtn}
          onPress={() => setRunning((r) => !r)}
          activeOpacity={0.8}
        >
          {running
            ? <IcPause size={18} color={theme.text} />
            : <IcPlay size={18} color={theme.text} />}
          <Text style={styles.pauseText}>{running ? 'Pausar' : 'Retomar'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.stopBtn}
          onPress={() => { setRunning(false); setSeconds(0) }}
          activeOpacity={0.8}
        >
          <IcStop size={18} color="#fff" />
          <Text style={styles.stopText}>Encerrar</Text>
        </TouchableOpacity>
      </View>

      {/* Trip analysis overlay */}
      {showOverlay && (
        <TouchableOpacity style={styles.overlayBg} activeOpacity={1} onPress={() => setShowOverlay(false)}>
          <TouchableOpacity style={styles.sheet} activeOpacity={1} onPress={() => {}}>
            <View style={styles.sheetHandle} />

            <Text style={styles.sheetTitle}>Nova oferta</Text>
            <View style={styles.offerPlatRow}>
              <View style={[styles.offerDot, { backgroundColor: OFFER.platColor }]} />
              <Text style={styles.offerPlat}>{OFFER.plat}</Text>
              <Text style={styles.offerAddr}>R. Cardeal Arcoverde, 2300</Text>
            </View>

            <View style={styles.offerGrid}>
              <Card style={styles.offerCell}>
                <Text style={styles.offerCellLabel}>Pagamento</Text>
                <Text style={styles.offerCellValue}>R$ {OFFER.val.toFixed(2)}</Text>
              </Card>
              <Card style={styles.offerCell}>
                <Text style={styles.offerCellLabel}>Distância</Text>
                <Text style={styles.offerCellValue}>{OFFER.km} <Text style={styles.offerCellUnit}>km</Text></Text>
              </Card>
            </View>

            <Card style={[styles.verdictCard, { borderColor: offerOk ? theme.green : theme.red, backgroundColor: offerOk ? theme.greenSoft : theme.redSoft }]}>
              <View style={[styles.verdictIcon, { backgroundColor: offerOk ? theme.green : theme.red }]}>
                {offerOk ? <IcCheck size={22} color="#0F0F0F" /> : <IcAlert size={22} color="#0F0F0F" />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.verdictTitle, { color: offerOk ? theme.green : theme.red }]}>
                  {offerOk ? 'Vale a pena' : 'Abaixo da sua média'}
                </Text>
                <Text style={styles.verdictSub}>
                  R$ {offerRkm.toFixed(2)}/km · sua média é R$ {avg.toFixed(2)}/km
                </Text>
              </View>
            </Card>

            {/* Progress bar */}
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${Math.min(100, (offerRkm / avg) * 50)}%` as any, backgroundColor: offerOk ? theme.green : theme.red }]} />
              <View style={styles.barMid} />
            </View>

            <View style={styles.sheetActions}>
              <Button variant="ghost" style={{ flex: 1 }} onPress={() => setShowOverlay(false)}>Recusar</Button>
              <Button style={{ flex: 1.4 }} onPress={() => setShowOverlay(false)}>Aceitar oferta</Button>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, paddingTop: 8, gap: 16, paddingBottom: 16 },

  timerCard: { padding: 22, position: 'relative' },
  liveRow: { position: 'absolute', top: 22, right: 22, flexDirection: 'row', alignItems: 'center', gap: 6 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.red },
  liveText: { fontFamily: theme.sansSemiBold, fontSize: 11, color: theme.red, letterSpacing: 0.8 },
  timerLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8 },
  timer: { fontFamily: theme.serif, fontSize: 52, color: theme.text, marginTop: 6 },

  statsRow: { flexDirection: 'row', marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: theme.border },
  stat: { flex: 1 },
  statDivider: { width: 1, backgroundColor: theme.border, marginHorizontal: 16 },
  statLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 3, marginTop: 4 },
  statValue: { fontFamily: theme.serif, fontSize: 22, color: theme.text },
  statUnit: { fontFamily: theme.sans, fontSize: 12, color: theme.text3 },

  sectionLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 },
  chipsRow: { gap: 8, paddingBottom: 2 },
  platChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 14, borderRadius: 100, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  platDot: { width: 8, height: 8, borderRadius: 4 },
  platName: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text2 },

  deliveriesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  analyzeChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 100, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  analyzeText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.primary },
  deliveryRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  deliveryBorder: { borderBottomWidth: 1, borderBottomColor: theme.border },
  deliveryIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: theme.greenSoft, alignItems: 'center', justifyContent: 'center' },
  deliveryAddr: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text },
  deliveryKm: { fontFamily: theme.sans, fontSize: 11, color: theme.text3, marginTop: 2 },
  deliveryVal: { fontFamily: theme.sansSemiBold, fontSize: 16, color: theme.green },

  bottomBar: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  pauseBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  pauseText: { fontFamily: theme.sansSemiBold, fontSize: 15, color: theme.text },
  stopBtn: { flex: 1.4, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, backgroundColor: theme.red },
  stopText: { fontFamily: theme.sansSemiBold, fontSize: 15, color: '#fff' },

  overlayBg: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end', zIndex: 10 },
  sheet: { backgroundColor: theme.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: theme.border, borderBottomWidth: 0, padding: 20, paddingBottom: 32, gap: 14 },
  sheetHandle: { width: 38, height: 4, borderRadius: 2, backgroundColor: theme.border2, alignSelf: 'center', marginBottom: 4 },
  sheetTitle: { fontFamily: theme.sansSemiBold, fontSize: 15, color: theme.text3 },
  offerPlatRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  offerDot: { width: 8, height: 8, borderRadius: 4 },
  offerPlat: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text },
  offerAddr: { fontFamily: theme.sans, fontSize: 12, color: theme.text3, marginLeft: 'auto' },

  offerGrid: { flexDirection: 'row', gap: 12 },
  offerCell: { flex: 1, padding: 16, alignItems: 'center', gap: 6 },
  offerCellLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  offerCellValue: { fontFamily: theme.serif, fontSize: 28, color: theme.text },
  offerCellUnit: { fontFamily: theme.sans, fontSize: 13, color: theme.text3 },

  verdictCard: { padding: 20, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 20, borderWidth: 1 },
  verdictIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  verdictTitle: { fontFamily: theme.sansSemiBold, fontSize: 16 },
  verdictSub: { fontFamily: theme.sans, fontSize: 12, color: theme.text2, marginTop: 2 },

  barTrack: { height: 6, backgroundColor: theme.border2, borderRadius: 100, overflow: 'hidden', position: 'relative' },
  barFill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 100 },
  barMid: { position: 'absolute', left: '50%', top: -2, bottom: -2, width: 2, backgroundColor: theme.text2 },

  sheetActions: { flexDirection: 'row', gap: 10 },
})
