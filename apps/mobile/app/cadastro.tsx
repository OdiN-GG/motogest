import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Header } from '@/components/ui/Header'
import { IcArrowR } from '@/components/icons'

const BRANDS = ['Honda', 'Yamaha', 'Shineray', 'Mottu', 'Suzuki', 'Outra']
const FUELS = ['Gasolina', 'Etanol', 'Flex']
const PURPOSES = [
  { label: 'Trabalho com entregas', sub: 'iFood, Rappi, Uber Eats…' },
  { label: 'Transporte de passageiros', sub: 'Uber, 99, inDrive' },
  { label: 'Uso pessoal', sub: 'Apenas controle de gastos' },
]

export default function Cadastro() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)

  // Step 0
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [celular, setCelular] = useState('')
  const [senha, setSenha] = useState('')

  // Step 1
  const [marca, setMarca] = useState('Honda')
  const [modelo, setModelo] = useState('')
  const [ano, setAno] = useState('')
  const [placa, setPlaca] = useState('')
  const [km, setKm] = useState('')
  const [combustivel, setCombustivel] = useState('Gasolina')

  // Step 2
  const [purpose, setPurpose] = useState(0)
  const [metaGanho, setMetaGanho] = useState('')
  const [plataformas, setPlataformas] = useState('')

  async function next() {
    if (step < 2) { setStep(step + 1); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    router.replace('/onboarding')
  }

  const TITLES = [
    { h: 'Vamos te conhecer', sub: 'Suas informações ficam seguras e privadas.' },
    { h: 'Cadastre sua moto', sub: 'Esses dados ajudam no cálculo de manutenção.' },
    { h: 'Defina suas metas', sub: 'Você pode mudar a qualquer momento.' },
  ]
  const t = TITLES[step]

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header
        title={`Passo ${step + 1} de 3`}
        onBack={() => step > 0 ? setStep(step - 1) : router.back()}
      />

      {/* progress segments */}
      <View style={styles.progress}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.segment, i <= step && styles.segmentActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{t.h}</Text>
        <Text style={styles.sub}>{t.sub}</Text>

        {step === 0 && (
          <View style={styles.fields}>
            <Input label="Nome completo" placeholder="Lucas Andrade" value={nome} onChangeText={setNome} />
            <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <Input label="Celular" placeholder="(11) 9 8765-4321" value={celular} onChangeText={setCelular} keyboardType="phone-pad" />
            <Input label="Senha" placeholder="••••••••" value={senha} onChangeText={setSenha} secureTextEntry />
          </View>
        )}

        {step === 1 && (
          <View style={styles.fields}>
            <View>
              <Text style={styles.fieldLabel}>Marca</Text>
              <View style={styles.chipsRow}>
                {BRANDS.map((b) => (
                  <Chip key={b} label={b} selected={marca === b} onPress={() => setMarca(b)} />
                ))}
              </View>
            </View>
            <Input label="Modelo" placeholder="CG 160 Fan ESDi" value={modelo} onChangeText={setModelo} />
            <View style={styles.row2}>
              <View style={styles.half}>
                <Input label="Ano" placeholder="2022" value={ano} onChangeText={setAno} keyboardType="numeric" />
              </View>
              <View style={styles.half}>
                <Input label="Placa" placeholder="MNX-2K47" value={placa} onChangeText={setPlaca} autoCapitalize="characters" />
              </View>
            </View>
            <Input label="Quilometragem atual" placeholder="14328" value={km} onChangeText={setKm} keyboardType="numeric" suffix="km" />
            <View>
              <Text style={styles.fieldLabel}>Combustível padrão</Text>
              <View style={styles.segmented}>
                {FUELS.map((f) => (
                  <TouchableOpacity key={f} style={[styles.seg, combustivel === f && styles.segActive]} onPress={() => setCombustivel(f)}>
                    <Text style={[styles.segText, combustivel === f && styles.segTextActive]}>{f}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.fields}>
            <View>
              <Text style={styles.fieldLabel}>Para que você usa a moto?</Text>
              <View style={styles.purposeList}>
                {PURPOSES.map((p, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.purposeCard, purpose === i && styles.purposeCardActive]}
                    onPress={() => setPurpose(i)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.radio, purpose === i && styles.radioActive]}>
                      {purpose === i && <View style={styles.radioDot} />}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.purposeLabel}>{p.label}</Text>
                      <Text style={styles.purposeSub}>{p.sub}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <Input label="Meta de ganho semanal" placeholder="2000" value={metaGanho} onChangeText={setMetaGanho} keyboardType="numeric" prefix="R$" />
            <Input label="Plataformas que você usa" placeholder="iFood, Rappi, 99…" value={plataformas} onChangeText={setPlataformas} />
          </View>
        )}

        <View style={styles.btnWrap}>
          <Button onPress={next} loading={loading}>
            {step < 2 ? 'Continuar' : 'Finalizar cadastro'}
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },

  progress: { flexDirection: 'row', gap: 6, paddingHorizontal: 20, paddingBottom: 8 },
  segment: { flex: 1, height: 4, borderRadius: 100, backgroundColor: theme.border2 },
  segmentActive: { backgroundColor: theme.primary },

  container: { padding: 24, paddingTop: 12, gap: 20, paddingBottom: 60 },
  title: { fontFamily: theme.sansBold, fontSize: 28, color: theme.text, letterSpacing: -0.3 },
  sub: { fontFamily: theme.sans, fontSize: 14, color: theme.text3, marginTop: -8 },
  fields: { gap: 14 },
  fieldLabel: {
    fontFamily: theme.sansMedium,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: theme.text3,
    marginBottom: 8,
  },

  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row2: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },

  segmented: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  seg: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segActive: { backgroundColor: theme.primary },
  segText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text3 },
  segTextActive: { color: '#0F0F0F', fontFamily: theme.sansSemiBold },

  purposeList: { gap: 8 },
  purposeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.card,
  },
  purposeCardActive: {
    borderColor: theme.primary,
    backgroundColor: theme.primarySoft,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: theme.border2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: theme.primary },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.primary },
  purposeLabel: { fontFamily: theme.sansMedium, fontSize: 14, color: theme.text },
  purposeSub: { fontFamily: theme.sans, fontSize: 11, color: theme.text3, marginTop: 2 },

  btnWrap: { marginTop: 8 },
})
