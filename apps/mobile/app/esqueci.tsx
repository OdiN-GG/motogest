import { useRef, useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Header } from '@/components/ui/Header'
import { IcLock, IcBell, IcShield } from '@/components/icons'

export default function Esqueci() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState(['', '', '', ''])
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [loading, setLoading] = useState(false)
  const refs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ]

  async function next() {
    if (step < 2) { setStep(step + 1); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    router.replace('/login')
  }

  function handleCode(val: string, i: number) {
    const updated = [...code]
    updated[i] = val.slice(-1)
    setCode(updated)
    if (val && i < 3) refs[i + 1].current?.focus()
  }

  const STEPS = [
    { Icon: IcLock, title: 'Esqueceu a senha?', sub: 'Digite seu e-mail e enviaremos um código de 4 dígitos.' },
    { Icon: IcBell, title: 'Verifique seu e-mail', sub: `Enviamos um código para ${email || 'seu e-mail'}.` },
    { Icon: IcShield, title: 'Nova senha', sub: 'Use ao menos 8 caracteres com letras e números.' },
  ]
  const s = STEPS[step]

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="Recuperar senha" onBack={() => step > 0 ? setStep(step - 1) : router.back()} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        <View style={styles.iconBox}>
          <s.Icon size={28} color={theme.primary} />
        </View>
        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.sub}>{s.sub}</Text>

        {step === 0 && (
          <Input
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}

        {step === 1 && (
          <>
            <View style={styles.codeRow}>
              {code.map((c, i) => (
                <TextInput
                  key={i}
                  ref={refs[i]}
                  style={styles.codeBox}
                  value={c}
                  onChangeText={(v) => handleCode(v, i)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                />
              ))}
            </View>
            <View style={styles.resendRow}>
              <Text style={styles.resendText}>Não recebeu?{' '}</Text>
              <TouchableOpacity>
                <Text style={styles.resendLink}>Reenviar em 0:42</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {step === 2 && (
          <View style={styles.fields}>
            <Input label="Nova senha" placeholder="••••••••" value={novaSenha} onChangeText={setNovaSenha} secureTextEntry />
            <Input label="Confirmar senha" placeholder="••••••••" value={confirmar} onChangeText={setConfirmar} secureTextEntry />
          </View>
        )}

        <Button onPress={next} loading={loading}>
          {step === 0 ? 'Enviar código' : step === 1 ? 'Verificar' : 'Salvar nova senha'}
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { flexGrow: 1, padding: 24, gap: 18 },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: theme.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: theme.sansBold, fontSize: 28, color: theme.text, letterSpacing: -0.3 },
  sub: { fontFamily: theme.sans, fontSize: 14, color: theme.text3, lineHeight: 20 },
  fields: { gap: 12 },
  codeRow: { flexDirection: 'row', gap: 10 },
  codeBox: {
    flex: 1,
    height: 64,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.primary,
    borderRadius: 16,
    color: theme.text,
    fontFamily: theme.sansBold,
    fontSize: 28,
  },
  resendRow: { flexDirection: 'row', alignSelf: 'center' },
  resendText: { fontFamily: theme.sans, fontSize: 12, color: theme.text3 },
  resendLink: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.primary },
})
