import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useCountUp } from '@/hooks/useCountUp'
import {
  IcBell, IcGauge, IcFuel, IcCoin, IcRoute, IcWrench, IcChevR,
} from '@/components/icons'

const DAYS = [
  { d: 'S', v: 142 }, { d: 'T', v: 198 }, { d: 'Q', v: 167 },
  { d: 'Q', v: 224 }, { d: 'S', v: 289 }, { d: 'S', v: 312 }, { d: 'D', v: 247 },
]
const WEEK_NAMES = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const BAR_MAX = Math.max(...DAYS.map((d) => d.v))

function brlShort(v: number) {
  return v >= 1000 ? `R$ ${(v / 1000).toFixed(1)}k` : `R$ ${v}`
}

export default function Dashboard() {
  const router = useRouter()
  const kml = useCountUp(38.4, { duration: 1200, decimals: 1 })
  const [picked, setPicked] = useState(6)

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.dateLabel}>Quarta · 30 abr</Text>
          <Text style={styles.greeting}>Bom dia, Lucas</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <IcBell size={18} color={theme.text2} />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      {/* Hero km/L */}
      <TouchableOpacity activeOpacity={0.85} onPress={() => router.push('/abastecimento')}>
        <Card style={styles.heroCard}>
          <View style={styles.heroGlow} />
          <View style={{ position: 'relative' }}>
            <Text style={styles.heroLabel}>Consumo médio</Text>
            <View style={styles.heroRow}>
              <Text style={styles.heroValue}>{kml}</Text>
              <Text style={styles.heroUnit}>km/L</Text>
            </View>
            <View style={styles.heroBadgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>+2.1 vs mês anterior</Text>
              </View>
            </View>
            <View style={styles.heroFooter}>
              <Text style={styles.heroMoto}>Honda CG 160 · Placa MNX-2K47</Text>
              <IcChevR size={16} color={theme.text3} />
            </View>
          </View>
        </Card>
      </TouchableOpacity>

      {/* Maintenance alert */}
      <Card style={styles.alertCard} highlighted highlightColor={theme.yellow}>
        <View style={styles.alertIconWrap}>
          <IcWrench size={18} color={theme.yellow} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.alertTitle}>Troca de óleo em breve</Text>
          <Text style={styles.alertSub}>180 km restantes</Text>
        </View>
        <IcChevR size={16} color={theme.text3} />
      </Card>

      {/* Bar chart */}
      <View style={styles.chartSection}>
        <View style={styles.chartHeader}>
          <View>
            <Text style={styles.chartLabelText}>Ganhos · 7 dias</Text>
            <View style={styles.chartValueRow}>
              <Text style={styles.chartValue}>{brlShort(DAYS[picked].v)}</Text>
              <Text style={styles.chartDay}>{WEEK_NAMES[picked]}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.chip} onPress={() => router.push('/(tabs)/ganhos')}>
            <Text style={styles.chipText}>Ver tudo</Text>
          </TouchableOpacity>
        </View>
        <Card style={styles.barsCard}>
          <View style={styles.barsRow}>
            {DAYS.map((day, i) => {
              const h = (day.v / BAR_MAX) * 100
              const active = i === picked
              return (
                <TouchableOpacity key={i} style={styles.barCol} onPress={() => setPicked(i)} activeOpacity={0.7}>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${h}%` as any, backgroundColor: active ? theme.primary : theme.border2 }]} />
                  </View>
                  <Text style={[styles.barDay, active && styles.barDayActive]}>{day.d}</Text>
                </TouchableOpacity>
              )
            })}
          </View>
        </Card>
      </View>

      {/* Stats 2x2 */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <View style={styles.statHeader}>
            <IcCoin size={16} color={theme.green} />
            <Text style={styles.statLabel}>Hoje</Text>
          </View>
          <Text style={[styles.statValue, { color: theme.green }]}>R$ 247</Text>
        </Card>
        <Card style={styles.statCard}>
          <View style={styles.statHeader}>
            <IcRoute size={16} color={theme.primary} />
            <Text style={styles.statLabel}>Corridas</Text>
          </View>
          <Text style={[styles.statValue, { color: theme.primary }]}>14</Text>
        </Card>
        <Card style={styles.statCard}>
          <View style={styles.statHeader}>
            <IcFuel size={16} color={theme.text2} />
            <Text style={styles.statLabel}>Combustível</Text>
          </View>
          <Text style={styles.statValue}>R$ 38</Text>
          <Text style={styles.statSub}>3.2L hoje</Text>
        </Card>
        <Card style={styles.statCard}>
          <View style={styles.statHeader}>
            <IcGauge size={16} color={theme.text2} />
            <Text style={styles.statLabel}>Distância</Text>
          </View>
          <Text style={styles.statValue}>124 km</Text>
        </Card>
      </View>

      <Button onPress={() => router.push('/(tabs)/corrida')}>
        Iniciar corrida
      </Button>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, paddingTop: 56, gap: 14, paddingBottom: 32 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  dateLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  greeting: { fontFamily: theme.serif, fontSize: 28, color: theme.text },
  bellBtn: { position: 'relative', padding: 8 },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.red,
    borderWidth: 1.5,
    borderColor: theme.bg,
  },

  heroCard: { padding: 22, overflow: 'hidden', position: 'relative' },
  heroGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: theme.primaryGlow,
    opacity: 0.4,
  },
  heroLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8 },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginTop: 6 },
  heroValue: { fontFamily: theme.serif, fontSize: 64, color: theme.primary, lineHeight: 68 },
  heroUnit: { fontFamily: theme.sansMedium, fontSize: 18, color: theme.text2, marginBottom: 10 },
  heroBadgeRow: { marginTop: 10 },
  badge: { alignSelf: 'flex-start', backgroundColor: theme.greenSoft, borderRadius: 100, paddingVertical: 4, paddingHorizontal: 10 },
  badgeText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.green },
  heroFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  heroMoto: { fontFamily: theme.sans, fontSize: 12, color: theme.text2 },

  alertCard: { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  alertIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.yellowSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertTitle: { fontFamily: theme.sansSemiBold, fontSize: 14, color: theme.text },
  alertSub: { fontFamily: theme.sans, fontSize: 12, color: theme.text2, marginTop: 2 },

  chartSection: { gap: 12 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  chartLabelText: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  chartValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 4 },
  chartValue: { fontFamily: theme.serif, fontSize: 26, color: theme.text },
  chartDay: { fontFamily: theme.sans, fontSize: 12, color: theme.text3 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 100, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  chipText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.text2 },

  barsCard: { padding: 18 },
  barsRow: { flexDirection: 'row', gap: 10, height: 120, alignItems: 'flex-end' },
  barCol: { flex: 1, alignItems: 'center', gap: 8 },
  barTrack: { flex: 1, width: '100%', borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 6 },
  barDay: { fontFamily: theme.sans, fontSize: 10, color: theme.text3 },
  barDayActive: { color: theme.primary, fontFamily: theme.sansSemiBold },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { padding: 16, gap: 6, width: '47%', flexGrow: 1 },
  statHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValue: { fontFamily: theme.serif, fontSize: 24, color: theme.text },
  statSub: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
})
