import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Card } from '@/components/ui/Card'
import { useCountUp } from '@/hooks/useCountUp'
import { IcCal, IcDoc } from '@/components/icons'
import { Header } from '@/components/ui/Header'

type Period = 'Hoje' | 'Semana' | 'Mês'

const DATA: Record<Period, { total: number; corridas: number; pct: number; bars: { d: string; v: number }[]; platforms: { name: string; color: string; val: number; runs: number }[]; despesas: number; liquido: number }> = {
  Hoje: {
    total: 247,
    corridas: 14,
    pct: 18,
    bars: [20, 35, 28, 45, 40, 19, 247],
    platforms: [
      { name: 'iFood', color: '#EA1D2C', val: 128, runs: 7 },
      { name: 'Rappi', color: '#FF7235', val: 74, runs: 4 },
      { name: '99', color: '#FFD500', val: 45, runs: 3 },
    ],
    despesas: 38,
    liquido: 209,
  },
  Semana: {
    total: 1579,
    corridas: 79,
    pct: 18,
    bars: [142, 198, 167, 224, 289, 312, 247],
    platforms: [
      { name: 'iFood', color: '#EA1D2C', val: 712, runs: 38 },
      { name: 'Rappi', color: '#FF7235', val: 398, runs: 19 },
      { name: '99', color: '#FFD500', val: 284, runs: 14 },
      { name: 'Uber', color: '#E5E5E5', val: 185, runs: 8 },
    ],
    despesas: 284,
    liquido: 1295,
  },
  Mês: {
    total: 6320,
    corridas: 312,
    pct: 12,
    bars: [5200, 5800, 6100, 6320],
    platforms: [
      { name: 'iFood', color: '#EA1D2C', val: 2840, runs: 140 },
      { name: 'Rappi', color: '#FF7235', val: 1896, runs: 95 },
      { name: '99', color: '#FFD500', val: 948, runs: 47 },
      { name: 'Uber', color: '#E5E5E5', val: 636, runs: 30 },
    ],
    despesas: 1140,
    liquido: 5180,
  },
}

const PERIODS: Period[] = ['Hoje', 'Semana', 'Mês']

function brlShort(v: number) {
  return v >= 1000 ? `R$ ${(v / 1000).toFixed(1)}k` : `R$ ${v}`
}

export default function Ganhos() {
  const router = useRouter()
  const [period, setPeriod] = useState<Period>('Semana')
  const [picked, setPicked] = useState(5)
  const d = DATA[period]
  const totalStr = useCountUp(d.total, { duration: 800, decimals: 0, key: d.total })
  const barMax = Math.max(...d.bars.map((b) => b))
  const totalP = d.platforms.reduce((a, b) => a + b.val, 0)

  return (
    <View style={styles.flex}>
      <Header title="Ganhos" back={false} action={<IcCal size={18} color={theme.text2} />} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Segmented */}
        <View style={styles.segmented}>
          {PERIODS.map((p) => (
            <TouchableOpacity key={p} style={[styles.seg, period === p && styles.segActive]} onPress={() => setPeriod(p)}>
              <Text style={[styles.segText, period === p && styles.segTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Big total */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total no período</Text>
          <Text style={styles.totalValue}>R$ {totalStr}</Text>
          <View style={styles.badgesRow}>
            <View style={styles.badgeGreen}>
              <Text style={styles.badgeGreenText}>+{d.pct}% vs anterior</Text>
            </View>
            <View style={styles.badgePrimary}>
              <Text style={styles.badgePrimaryText}>{d.corridas} corridas</Text>
            </View>
          </View>
        </View>

        {/* Bar chart */}
        <Card style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <Text style={styles.sectionTitle}>Distribuição</Text>
            <Text style={styles.tapHint}>Toque para detalhes</Text>
          </View>
          <View style={styles.barsRow}>
            {d.bars.map((val, i) => {
              const h = (val / barMax) * 100
              const active = i === picked
              return (
                <TouchableOpacity key={i} style={styles.barCol} onPress={() => setPicked(i)} activeOpacity={0.7}>
                  <Text style={[styles.barValue, active ? styles.barValueActive : { opacity: 0 }]}>
                    {brlShort(val)}
                  </Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${h}%` as any, backgroundColor: active ? theme.primary : theme.border2 }]} />
                  </View>
                </TouchableOpacity>
              )
            })}
          </View>
        </Card>

        {/* Platform breakdown */}
        <Card style={styles.platformCard}>
          <Text style={styles.sectionTitle}>Por plataforma</Text>
          {d.platforms.map((p, i) => {
            const pct = (p.val / totalP) * 100
            return (
              <View key={p.name} style={[styles.platformRow, i < d.platforms.length - 1 && styles.platformBorder]}>
                <View style={styles.platformHeader}>
                  <View style={styles.platformLeft}>
                    <View style={[styles.platformDot, { backgroundColor: p.color }]} />
                    <Text style={styles.platformName}>{p.name}</Text>
                    <Text style={styles.platformRuns}>{p.runs} corridas</Text>
                  </View>
                  <Text style={styles.platformVal}>{brlShort(p.val)}</Text>
                </View>
                <View style={styles.barTrackH}>
                  <View style={[styles.barFillH, { width: `${pct}%` as any, backgroundColor: p.color }]} />
                </View>
              </View>
            )
          })}
        </Card>

        {/* Despesas / Líquido */}
        <View style={styles.summaryRow}>
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Despesas</Text>
            <Text style={[styles.summaryValue, { color: theme.red }]}>−{brlShort(d.despesas)}</Text>
            <Text style={styles.summarySub}>Combust. + manut.</Text>
          </Card>
          <Card style={[styles.summaryCard, styles.summaryCardGreen]}>
            <Text style={[styles.summaryLabel, { color: theme.green }]}>Líquido</Text>
            <Text style={[styles.summaryValue, { color: theme.green }]}>{brlShort(d.liquido)}</Text>
            <Text style={styles.summarySub}>{Math.round((d.liquido / d.total) * 100)}% do bruto</Text>
          </Card>
        </View>

        {/* Relatório */}
        <TouchableOpacity style={styles.reportBtn} onPress={() => router.push('/relatorio')}>
          <IcDoc size={16} color={theme.text2} />
          <Text style={styles.reportText}>Ver relatório mensal completo</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, gap: 16, paddingBottom: 40 },

  segmented: { flexDirection: 'row', backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 14, padding: 4, gap: 4 },
  seg: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segActive: { backgroundColor: theme.primary },
  segText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text3 },
  segTextActive: { color: '#0F0F0F', fontFamily: theme.sansSemiBold },

  totalSection: { alignItems: 'center', gap: 8 },
  totalLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8 },
  totalValue: { fontFamily: theme.serif, fontSize: 56, color: theme.green, lineHeight: 60 },
  badgesRow: { flexDirection: 'row', gap: 8 },
  badgeGreen: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 100, backgroundColor: theme.greenSoft },
  badgeGreenText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.green },
  badgePrimary: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 100, backgroundColor: theme.primarySoft },
  badgePrimaryText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.primary },

  chartCard: { padding: 20, gap: 16 },
  chartHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontFamily: theme.sansSemiBold, fontSize: 15, color: theme.text },
  tapHint: { fontFamily: theme.sans, fontSize: 11, color: theme.primary },
  barsRow: { flexDirection: 'row', gap: 8, height: 150, alignItems: 'flex-end' },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  barValue: { fontFamily: theme.sans, fontSize: 9, color: theme.text3 },
  barValueActive: { color: theme.primary, fontFamily: theme.sansMedium },
  barTrack: { flex: 1, width: '100%', borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 6 },

  platformCard: { padding: 16, gap: 12 },
  platformRow: { gap: 8, paddingBottom: 12 },
  platformBorder: { borderBottomWidth: 1, borderBottomColor: theme.border },
  platformHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  platformLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  platformDot: { width: 10, height: 10, borderRadius: 5 },
  platformName: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text },
  platformRuns: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
  platformVal: { fontFamily: theme.sansSemiBold, fontSize: 15, color: theme.green },
  barTrackH: { height: 4, borderRadius: 100, overflow: 'hidden', backgroundColor: theme.border },
  barFillH: { height: '100%', borderRadius: 100 },

  summaryRow: { flexDirection: 'row', gap: 12 },
  summaryCard: { flex: 1, padding: 14, gap: 4 },
  summaryCardGreen: { backgroundColor: theme.greenSoft, borderColor: theme.green },
  summaryLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  summaryValue: { fontFamily: theme.serif, fontSize: 22 },
  summarySub: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },

  reportBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 16, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  reportText: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text2 },
})
