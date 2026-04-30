import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { theme } from '@/constants/theme'
import { Header } from '@/components/ui/Header'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useCountUp } from '@/hooks/useCountUp'
import { IcDoc, IcRoute, IcGauge, IcFuel, IcCoin } from '@/components/icons'

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

const DATA = {
  bruto: 6320,
  liquido: 5180,
  combust: 480,
  manut: 220,
  outros: 440,
  corridas: 312,
  km: 2840,
  kml: 38.4,
  rkm: 2.22,
}

const EXPENSES = [
  { label: 'Combustível', value: DATA.combust, color: theme.primary },
  { label: 'Manutenção', value: DATA.manut, color: theme.yellow },
  { label: 'Outros (IPVA, seguro)', value: DATA.outros, color: theme.text2 },
]

const totalExp = EXPENSES.reduce((a, e) => a + e.value, 0)

function brlShort(v: number) {
  return v >= 1000 ? `R$ ${(v / 1000).toFixed(1)}k` : `R$ ${v}`
}

export default function Relatorio() {
  const [month, setMonth] = useState(3)
  const bruto = useCountUp(DATA.bruto, { duration: 1100, key: month })

  return (
    <View style={styles.flex}>
      <Header title="Relatório mensal" action={<IcDoc size={18} color={theme.text2} />} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Month picker */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthRow}>
          {MONTHS.map((m, i) => (
            <TouchableOpacity
              key={m}
              style={[styles.monthChip, i === month && styles.monthChipActive]}
              onPress={() => setMonth(i)}
            >
              <Text style={[styles.monthText, i === month && styles.monthTextActive]}>{m}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hero */}
        <Card style={styles.heroCard}>
          <Text style={styles.heroLabel}>Faturamento bruto · {MONTHS[month]}/26</Text>
          <Text style={styles.heroValue}>R$ {bruto}</Text>
          <View style={styles.heroBadges}>
            <View style={styles.badgeGreen}>
              <Text style={styles.badgeGreenText}>+12.4% MoM</Text>
            </View>
            <View style={styles.badgePrimary}>
              <Text style={styles.badgePrimaryText}>Melhor do trimestre</Text>
            </View>
          </View>
        </Card>

        {/* Despesas */}
        <Card style={styles.expCard}>
          <Text style={styles.sectionTitle}>Despesas</Text>
          {EXPENSES.map((e, i) => {
            const pct = (e.value / totalExp) * 100
            return (
              <View key={e.label} style={[styles.expRow, i < EXPENSES.length - 1 && styles.expBorder]}>
                <View style={styles.expHeader}>
                  <Text style={styles.expLabel}>{e.label}</Text>
                  <Text style={[styles.expValue, { color: theme.red }]}>−{brlShort(e.value)}</Text>
                </View>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: `${pct}%` as any, backgroundColor: e.color }]} />
                </View>
              </View>
            )
          })}
          <View style={styles.liquidoRow}>
            <Text style={styles.liquidoLabel}>Lucro líquido</Text>
            <Text style={styles.liquidoValue}>{brlShort(DATA.liquido)}</Text>
          </View>
        </Card>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statHeader}>
              <IcRoute size={14} color={theme.text2} />
              <Text style={styles.statLabel}>Corridas</Text>
            </View>
            <Text style={styles.statValue}>{DATA.corridas}</Text>
          </Card>
          <Card style={styles.statCard}>
            <View style={styles.statHeader}>
              <IcGauge size={14} color={theme.text2} />
              <Text style={styles.statLabel}>Km rodados</Text>
            </View>
            <Text style={styles.statValue}>{DATA.km.toLocaleString('pt-BR')}</Text>
          </Card>
          <Card style={styles.statCard}>
            <View style={styles.statHeader}>
              <IcFuel size={14} color={theme.primary} />
              <Text style={styles.statLabel}>Consumo</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.primary }]}>{DATA.kml.toFixed(1)} km/L</Text>
          </Card>
          <Card style={styles.statCard}>
            <View style={styles.statHeader}>
              <IcCoin size={14} color={theme.green} />
              <Text style={styles.statLabel}>R$/km</Text>
            </View>
            <Text style={[styles.statValue, { color: theme.green }]}>R$ {DATA.rkm.toFixed(2)}</Text>
          </Card>
        </View>

        {/* Export */}
        <Button variant="ghost">Exportar PDF</Button>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, gap: 16, paddingBottom: 40 },

  monthRow: { gap: 8, paddingBottom: 2 },
  monthChip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 100, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card, minWidth: 60, alignItems: 'center' },
  monthChipActive: { backgroundColor: theme.primarySoft, borderColor: theme.primary },
  monthText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text3 },
  monthTextActive: { color: theme.primary },

  heroCard: { padding: 24, alignItems: 'center', gap: 12 },
  heroLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8 },
  heroValue: { fontFamily: theme.serif, fontSize: 52, color: theme.text },
  heroBadges: { flexDirection: 'row', gap: 8 },
  badgeGreen: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 100, backgroundColor: theme.greenSoft },
  badgeGreenText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.green },
  badgePrimary: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 100, backgroundColor: theme.primarySoft },
  badgePrimaryText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.primary },

  expCard: { padding: 20, gap: 12 },
  sectionTitle: { fontFamily: theme.sansSemiBold, fontSize: 15, color: theme.text },
  expRow: { gap: 8, paddingBottom: 12 },
  expBorder: { borderBottomWidth: 1, borderBottomColor: theme.border },
  expHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  expLabel: { fontFamily: theme.sans, fontSize: 14, color: theme.text },
  expValue: { fontFamily: theme.sansSemiBold, fontSize: 14 },
  barTrack: { height: 4, borderRadius: 100, overflow: 'hidden', backgroundColor: theme.border },
  barFill: { height: '100%', borderRadius: 100 },
  liquidoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.border },
  liquidoLabel: { fontFamily: theme.sansBold, fontSize: 14, color: theme.text },
  liquidoValue: { fontFamily: theme.serif, fontSize: 22, color: theme.green },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { padding: 14, gap: 6, width: '47%', flexGrow: 1 },
  statHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValue: { fontFamily: theme.serif, fontSize: 20, color: theme.text },
})
