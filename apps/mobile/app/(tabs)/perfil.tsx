import { useEffect, useRef } from 'react'
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import Svg, { Circle } from 'react-native-svg'
import { theme } from '@/constants/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useCountUp } from '@/hooks/useCountUp'
import { IcBike, IcCog, IcCheck, IcAlert, IcChevR, IcPlus } from '@/components/icons'

const HEALTH = 78
const R = 80
const CIRCUMFERENCE = 2 * Math.PI * R

const DOCS = [
  { name: 'CRLV 2026', ok: true, expiry: 'vence em 10 meses' },
  { name: 'Seguro DPVAT', ok: true, expiry: 'vence em 7 meses' },
  { name: 'IPVA 2026', ok: false, expiry: '2ª parcela em 12 dias' },
  { name: 'CNH', ok: true, expiry: 'vence em 2026 (renovar)' },
]

function HealthRing({ value }: { value: number }) {
  const anim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: 1100, useNativeDriver: false }).start()
  }, [value])

  const dashOffset = anim.interpolate({
    inputRange: [0, 100],
    outputRange: [CIRCUMFERENCE, CIRCUMFERENCE - (CIRCUMFERENCE * value) / 100],
  })

  const AnimatedCircle = Animated.createAnimatedComponent(Circle)

  return (
    <View style={styles.ringContainer}>
      <Svg width={200} height={200} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={100} cy={100} r={R} stroke={theme.border} strokeWidth={12} fill="none" />
        <AnimatedCircle
          cx={100}
          cy={100}
          r={R}
          stroke={theme.green}
          strokeWidth={12}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </Svg>
      <View style={styles.ringCenter}>
        <Text style={styles.ringValue}>{value}</Text>
        <Text style={styles.ringLabel}>de 100</Text>
      </View>
    </View>
  )
}

export default function Perfil() {
  const router = useRouter()
  const healthStr = useCountUp(HEALTH, { duration: 1100 })

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>Minha moto</Text>
        <TouchableOpacity style={styles.cogBtn}>
          <IcCog size={20} color={theme.text2} />
        </TouchableOpacity>
      </View>

      {/* Moto card */}
      <Card style={styles.motoCard}>
        <View style={styles.motoRow}>
          <View style={styles.motoIcon}>
            <IcBike size={32} color={theme.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.motoName}>Honda CG 160</Text>
            <Text style={styles.motoModel}>Fan ESDi · 2022 · Vermelha</Text>
            <View style={styles.plateBadge}>
              <Text style={styles.plateText}>MNX-2K47</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Health index */}
      <Card style={styles.healthCard}>
        <Text style={styles.sectionLabel}>Índice de saúde</Text>
        <HealthRing value={HEALTH} />
        <Text style={styles.healthSub}>
          Boa saúde geral. Atenção ao pneu traseiro e à troca de óleo.
        </Text>
        <View style={styles.miniStats}>
          <View style={styles.miniStat}>
            <Text style={styles.miniVal}>14.328 <Text style={styles.miniUnit}>km</Text></Text>
            <Text style={styles.miniLabel}>Hodômetro</Text>
          </View>
          <View style={styles.miniDivider} />
          <View style={styles.miniStat}>
            <Text style={styles.miniVal}>2024</Text>
            <Text style={styles.miniLabel}>Comprada</Text>
          </View>
          <View style={styles.miniDivider} />
          <View style={styles.miniStat}>
            <Text style={styles.miniVal}>0,18 <Text style={styles.miniUnit}>R$</Text></Text>
            <Text style={styles.miniLabel}>Custo/km</Text>
          </View>
        </View>
      </Card>

      {/* Documents */}
      <Card>
        <Text style={[styles.sectionLabel, { padding: 16, paddingBottom: 8 }]}>Documentos</Text>
        {DOCS.map((d, i) => (
          <View key={d.name} style={[styles.docRow, i < DOCS.length - 1 && styles.docBorder]}>
            <View style={[styles.docIcon, { backgroundColor: d.ok ? theme.greenSoft : theme.yellowSoft }]}>
              {d.ok
                ? <IcCheck size={16} color={theme.green} />
                : <IcAlert size={16} color={theme.yellow} />}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>{d.name}</Text>
              <Text style={styles.docExpiry}>{d.expiry}</Text>
            </View>
            <IcChevR size={14} color={theme.text3} />
          </View>
        ))}
      </Card>

      <Button variant="ghost" onPress={() => {}}>Adicionar documento</Button>

      <TouchableOpacity style={styles.mapaLink} onPress={() => router.push('/mapa')}>
        <Text style={styles.mapaText}>Ver postos e oficinas próximos →</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, paddingTop: 56, gap: 14, paddingBottom: 40 },

  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pageTitle: { fontFamily: theme.serif, fontSize: 28, color: theme.text },
  cogBtn: { padding: 8 },

  motoCard: { padding: 22 },
  motoRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  motoIcon: { width: 60, height: 60, borderRadius: 16, backgroundColor: theme.card2, alignItems: 'center', justifyContent: 'center' },
  motoName: { fontFamily: theme.serif, fontSize: 22, color: theme.text },
  motoModel: { fontFamily: theme.sans, fontSize: 13, color: theme.text2, marginTop: 4 },
  plateBadge: { marginTop: 8, alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6, backgroundColor: theme.card2 },
  plateText: { fontFamily: 'monospace', fontSize: 11, fontWeight: '700', letterSpacing: 0.8, color: theme.text },

  healthCard: { padding: 24, alignItems: 'center', gap: 12 },
  sectionLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8, alignSelf: 'flex-start' },

  ringContainer: { width: 200, height: 200, alignItems: 'center', justifyContent: 'center' },
  ringCenter: { position: 'absolute', alignItems: 'center' },
  ringValue: { fontFamily: theme.serif, fontSize: 48, color: theme.green, lineHeight: 52 },
  ringLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 4 },

  healthSub: { fontFamily: theme.sans, fontSize: 13, color: theme.text2, textAlign: 'center', lineHeight: 18, maxWidth: 260 },

  miniStats: { flexDirection: 'row', paddingTop: 18, borderTopWidth: 1, borderTopColor: theme.border, gap: 0, width: '100%' },
  miniStat: { flex: 1, alignItems: 'center', gap: 4 },
  miniDivider: { width: 1, backgroundColor: theme.border },
  miniVal: { fontFamily: theme.sansSemiBold, fontSize: 17, color: theme.text },
  miniUnit: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
  miniLabel: { fontFamily: theme.sans, fontSize: 10, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.6 },

  docRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  docBorder: { borderBottomWidth: 1, borderBottomColor: theme.border },
  docIcon: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  docName: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text },
  docExpiry: { fontFamily: theme.sans, fontSize: 11, color: theme.text3, marginTop: 2 },

  mapaLink: { alignItems: 'center', paddingVertical: 8 },
  mapaText: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.primary },
})
