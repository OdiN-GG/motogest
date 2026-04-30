import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { theme } from '@/constants/theme'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Header } from '@/components/ui/Header'
import { Button } from '@/components/ui/Button'
import { IcWrench, IcAlert, IcCog, IcShield, IcSpark, IcChevD, IcPlus } from '@/components/icons'

type Urgency = 'ok' | 'warn' | 'danger'

const ITEMS = [
  {
    id: 'oil', name: 'Troca de óleo', urgency: 'warn' as Urgency, Icon: IcWrench,
    remaining: 180, total: 3000, km: '11.020 km', last: '14 mar',
    detail: 'Use 10W-30 mineral. Custa em média R$ 65 com filtro.',
  },
  {
    id: 'tire', name: 'Pneu traseiro', urgency: 'danger' as Urgency, Icon: IcAlert,
    remaining: -120, total: 15000, km: '13.880 km', last: '12 nov',
    detail: 'Sulco abaixo de 1.6mm — risco em piso molhado. Trocar antes da próxima corrida.',
  },
  {
    id: 'belt', name: 'Corrente', urgency: 'ok' as Urgency, Icon: IcCog,
    remaining: 4200, total: 8000, km: '12.140 km', last: '08 fev',
    detail: 'Lubrificar a cada 500 km. Próxima troca em ~4.200 km.',
  },
  {
    id: 'brake', name: 'Pastilha de freio', urgency: 'warn' as Urgency, Icon: IcShield,
    remaining: 620, total: 5000, km: '11.860 km', last: '20 jan',
    detail: 'Espessura mínima 2mm. Inspecionar visualmente toda semana.',
  },
  {
    id: 'spark', name: 'Vela', urgency: 'ok' as Urgency, Icon: IcSpark,
    remaining: 6800, total: 10000, km: '11.500 km', last: '03 dez',
    detail: 'Substituir junto com a próxima troca de óleo se possível.',
  },
]

const URGENCY_CONFIG = {
  danger: { color: theme.red, soft: theme.redSoft, label: 'Trocar já' },
  warn: { color: theme.yellow, soft: theme.yellowSoft, label: 'Em breve' },
  ok: { color: theme.green, soft: theme.greenSoft, label: 'Em dia' },
}

const urgent = ITEMS.filter((i) => i.urgency === 'danger').length
const soon = ITEMS.filter((i) => i.urgency === 'warn').length
const ok = ITEMS.filter((i) => i.urgency === 'ok').length

export default function Manutencao() {
  const [openId, setOpenId] = useState<string | null>('oil')

  return (
    <View style={styles.flex}>
      <Header title="Manutenção" back={false} action={<IcPlus size={18} color={theme.text2} />} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Summary */}
        <View style={styles.summaryRow}>
          <Card style={styles.summaryCard}>
            <Text style={[styles.summaryNum, { color: theme.red }]}>{urgent}</Text>
            <Text style={styles.summaryLabel}>Urgentes</Text>
          </Card>
          <Card style={styles.summaryCard}>
            <Text style={[styles.summaryNum, { color: theme.yellow }]}>{soon}</Text>
            <Text style={styles.summaryLabel}>Em breve</Text>
          </Card>
          <Card style={styles.summaryCard}>
            <Text style={[styles.summaryNum, { color: theme.green }]}>{ok}</Text>
            <Text style={styles.summaryLabel}>Em dia</Text>
          </Card>
        </View>

        <Text style={styles.listLabel}>Itens monitorados · {ITEMS.length}</Text>

        {ITEMS.map((item) => {
          const open = item.id === openId
          const u = URGENCY_CONFIG[item.urgency]
          const pct = Math.max(0, Math.min(100, (item.remaining / item.total) * 100))

          return (
            <Card key={item.id} style={[styles.itemCard, open && { borderColor: u.color }]}>
              <TouchableOpacity
                style={styles.itemRow}
                onPress={() => setOpenId(open ? null : item.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconBox, { backgroundColor: u.soft }]}>
                  <item.Icon size={18} color={u.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.itemTitleRow}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <View style={[styles.urgencyBadge, { backgroundColor: u.soft }]}>
                      <Text style={[styles.urgencyText, { color: u.color }]}>{u.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.itemSub}>
                    {item.remaining < 0
                      ? `${Math.abs(item.remaining)} km vencido`
                      : `${item.remaining.toLocaleString('pt-BR')} km restantes`}
                  </Text>
                </View>
                <IcChevD size={16} color={theme.text3} />
              </TouchableOpacity>

              {open && (
                <View style={styles.detail}>
                  <View style={styles.detailMeta}>
                    <Text style={styles.detailMetaText}>{item.km} última</Text>
                    <Text style={styles.detailMetaText}>Próx. em {item.total.toLocaleString('pt-BR')} km</Text>
                  </View>
                  <ProgressBar value={pct} color={u.color} />
                  <Text style={styles.detailText}>{item.detail}</Text>
                  <View style={styles.detailActions}>
                    <Button variant="ghost" style={{ flex: 1 }}>Editar</Button>
                    <Button style={{ flex: 1 }}>Marcar feito</Button>
                  </View>
                </View>
              )}
            </Card>
          )
        })}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, gap: 10, paddingBottom: 40 },

  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryCard: { flex: 1, padding: 14, alignItems: 'center', gap: 6 },
  summaryNum: { fontFamily: theme.serif, fontSize: 28, lineHeight: 32 },
  summaryLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3 },

  listLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5 },

  itemCard: { overflow: 'hidden' },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  itemTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  itemName: { fontFamily: theme.sansSemiBold, fontSize: 14, color: theme.text },
  itemSub: { fontFamily: theme.sans, fontSize: 12, color: theme.text3, marginTop: 4 },
  urgencyBadge: { paddingVertical: 3, paddingHorizontal: 8, borderRadius: 100 },
  urgencyText: { fontFamily: theme.sansSemiBold, fontSize: 11 },

  detail: { padding: 16, paddingTop: 0, gap: 10 },
  detailMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  detailMetaText: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
  detailText: { fontFamily: theme.sans, fontSize: 13, color: theme.text2, lineHeight: 20 },
  detailActions: { flexDirection: 'row', gap: 8 },
})
