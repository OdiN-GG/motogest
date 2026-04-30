import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { theme } from '@/constants/theme'
import { Header } from '@/components/ui/Header'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { IcCoin, IcGauge, IcRoute, IcTarget, IcEdit, IcPlus } from '@/components/icons'
import { Badge } from '@/components/ui/Badge'

const GOALS = [
  { id: 'earn', label: 'Ganho semanal', Icon: IcCoin, current: 1579, target: 2000, format: (v: number) => `R$ ${v.toLocaleString('pt-BR')}`, color: theme.green },
  { id: 'kml', label: 'Consumo médio', Icon: IcGauge, current: 38.4, target: 42, format: (v: number) => `${v.toFixed(1)} km/L`, color: theme.primary },
  { id: 'runs', label: 'Corridas / dia', Icon: IcRoute, current: 14, target: 18, format: (v: number) => String(Math.round(v)), color: theme.yellow },
  { id: 'save', label: 'Economia mensal', Icon: IcTarget, current: 380, target: 600, format: (v: number) => `R$ ${v.toLocaleString('pt-BR')}`, color: '#9B5CFF' },
]

const PRESETS = [0.8, 1, 1.2, 1.5]

export default function Metas() {
  const [editing, setEditing] = useState<string | null>(null)

  return (
    <View style={styles.flex}>
      <Header title="Minhas metas" back={false} action={<IcPlus size={18} color={theme.text2} />} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Hero motivacional */}
        <Card style={styles.heroCard}>
          <View style={styles.heroGlow} />
          <View style={{ position: 'relative' }}>
            <Text style={styles.heroKicker}>Esta semana</Text>
            <Text style={styles.heroTitle}>Você está a R$ 421 da meta.</Text>
            <Text style={styles.heroBody}>Faltam 2 dias úteis. Em média você ganha R$ 220/dia.</Text>
          </View>
        </Card>

        {/* Goals */}
        {GOALS.map((g) => {
          const pct = Math.min(100, (g.current / g.target) * 100)
          const open = editing === g.id
          const remaining = g.target - g.current
          const done = pct >= 100

          return (
            <Card key={g.id} style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <View style={[styles.goalIcon, { backgroundColor: g.color + '22' }]}>
                  <g.Icon size={18} color={g.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.goalLabel}>{g.label}</Text>
                  <View style={styles.goalValueRow}>
                    <Text style={styles.goalCurrent}>{g.format(g.current)}</Text>
                    <Text style={styles.goalOf}>de {g.format(g.target)}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(open ? null : g.id)}>
                  <IcEdit size={14} color={theme.text3} />
                </TouchableOpacity>
              </View>

              <View style={styles.progressArea}>
                <View style={styles.progressMeta}>
                  <Text style={styles.progressPct}>{Math.round(pct)}% concluído</Text>
                  <Text style={styles.progressRemain}>
                    {done ? '🎉 Meta batida' : `${g.format(remaining)} restantes`}
                  </Text>
                </View>
                <ProgressBar value={pct} color={g.color} />
              </View>

              {open && (
                <View style={styles.editPanel}>
                  <Text style={styles.editLabel}>Ajustar meta</Text>
                  <View style={styles.presetsRow}>
                    {PRESETS.map((mult) => (
                      <TouchableOpacity key={mult} style={styles.preset}>
                        <Text style={styles.presetText}>{g.format(g.target * mult)}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}
            </Card>
          )
        })}

        {/* Streak */}
        <Card style={styles.streakCard}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.streakTitle}>12 dias seguidos rodando</Text>
            <Text style={styles.streakSub}>Maior sequência: 28 dias</Text>
          </View>
          <Badge variant="ok">+18 XP</Badge>
        </Card>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, gap: 12, paddingBottom: 40 },

  heroCard: { padding: 22, overflow: 'hidden', position: 'relative' },
  heroGlow: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: theme.primaryGlow,
    opacity: 0.4,
  },
  heroKicker: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 },
  heroTitle: { fontFamily: theme.serif, fontSize: 22, color: theme.text, lineHeight: 28, maxWidth: 240, marginBottom: 6 },
  heroBody: { fontFamily: theme.sans, fontSize: 13, color: theme.text2, lineHeight: 18 },

  goalCard: { padding: 18, gap: 14 },
  goalHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  goalIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  goalLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  goalValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 2 },
  goalCurrent: { fontFamily: theme.serif, fontSize: 22, color: theme.text },
  goalOf: { fontFamily: theme.sans, fontSize: 12, color: theme.text3 },
  editBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },

  progressArea: { gap: 6 },
  progressMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  progressPct: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
  progressRemain: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },

  editPanel: { paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.border, gap: 8 },
  editLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },
  presetsRow: { flexDirection: 'row', gap: 8 },
  preset: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center', backgroundColor: theme.card2, borderWidth: 1, borderColor: theme.border },
  presetText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.text2 },

  streakCard: { padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  streakEmoji: { fontSize: 28 },
  streakTitle: { fontFamily: theme.sansSemiBold, fontSize: 14, color: theme.text },
  streakSub: { fontFamily: theme.sans, fontSize: 12, color: theme.text3, marginTop: 2 },
})
