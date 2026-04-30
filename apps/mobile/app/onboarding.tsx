import { useState } from 'react'
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Button } from '@/components/ui/Button'
import { IcGauge, IcRoute, IcTarget, IcArrowR } from '@/components/icons'

const SLIDES = [
  {
    Icon: IcGauge,
    kicker: 'Bem-vindo',
    title: 'Sua moto, sob controle.',
    body: 'Acompanhe consumo, ganhos e manutenção em um só lugar — feito por entregador, para entregador.',
    hue: theme.primary,
  },
  {
    Icon: IcRoute,
    kicker: 'Cada corrida',
    title: 'Vale a pena ou não?',
    body: 'Antes de aceitar, o MotoGest analisa R$/km e te avisa se está abaixo da sua média.',
    hue: theme.green,
  },
  {
    Icon: IcTarget,
    kicker: 'Suas metas',
    title: 'Mais ganho, menos custo.',
    body: 'Defina metas semanais, monitore despesas e veja seu progresso em tempo real.',
    hue: theme.yellow,
  },
]

export default function Onboarding() {
  const router = useRouter()
  const [idx, setIdx] = useState(0)
  const s = SLIDES[idx]

  function next() {
    if (idx < SLIDES.length - 1) { setIdx(idx + 1); return }
    router.replace('/(tabs)')
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.skipText}>Pular</Text>
      </TouchableOpacity>

      <View style={styles.slide}>
        {/* layered icon treatment */}
        <View style={styles.iconContainer}>
          <View style={[styles.glow, { backgroundColor: s.hue + '33' }]} />
          <View style={[styles.ring, { borderColor: s.hue + '44' }]} />
          <View style={[styles.innerCircle, { borderColor: s.hue }]}>
            <s.Icon size={52} color={s.hue} />
          </View>
        </View>

        <Text style={[styles.kicker, { color: s.hue }]}>{s.kicker}</Text>
        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.body}>{s.body}</Text>
      </View>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === idx && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.bottom}>
        <Button onPress={next}>
          {idx < SLIDES.length - 1 ? 'Continuar' : 'Começar'}
        </Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  skip: { position: 'absolute', top: 56, right: 24, zIndex: 10 },
  skipText: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text3 },

  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 80,
    gap: 16,
  },

  iconContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  glow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  ring: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
  },
  innerCircle: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: theme.card,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  kicker: {
    fontFamily: theme.sansSemiBold,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  title: {
    fontFamily: theme.serif,
    fontSize: 36,
    color: theme.text,
    textAlign: 'center',
    lineHeight: 42,
  },
  body: {
    fontFamily: theme.sans,
    fontSize: 15,
    color: theme.text2,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },

  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, paddingBottom: 24 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.border2 },
  dotActive: { width: 26, backgroundColor: theme.primary },

  bottom: { padding: 24, paddingBottom: 40 },
})
