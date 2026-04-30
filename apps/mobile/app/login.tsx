import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { IcBike } from '@/components/icons'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    router.replace('/(tabs)')
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <View style={styles.logoBox}>
            <IcBike size={36} color="#0F0F0F" />
          </View>
          <Text style={styles.title}>Bem-vindo de volta</Text>
          <Text style={styles.subtitle}>Entre para continuar gerenciando sua moto</Text>
        </View>

        <View style={styles.fields}>
          <Input
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Senha"
            placeholder="••••••••"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />
          <TouchableOpacity onPress={() => router.push('/esqueci')} style={styles.forgotWrap}>
            <Text style={styles.forgot}>Esqueci minha senha</Text>
          </TouchableOpacity>
          <Button onPress={handleLogin} loading={loading}>
            Entrar
          </Button>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>OU</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.socials}>
          <Button variant="ghost" onPress={() => {}}>
            Continuar com Google
          </Button>
          <Button variant="ghost" onPress={() => {}}>
            Continuar com Apple
          </Button>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda não tem conta? </Text>
          <TouchableOpacity onPress={() => router.push('/cadastro')}>
            <Text style={styles.footerLink}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { flexGrow: 1, padding: 24, paddingTop: 32, paddingBottom: 40, gap: 24 },

  header: { alignItems: 'center', gap: 14 },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.primaryGlow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 10,
  },
  title: { fontFamily: theme.sansBold, fontSize: 30, color: theme.text, letterSpacing: -0.5, textAlign: 'center' },
  subtitle: { fontFamily: theme.sans, fontSize: 14, color: theme.text3, textAlign: 'center' },

  fields: { gap: 12 },
  forgotWrap: { alignSelf: 'flex-end' },
  forgot: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.primary },

  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  line: { flex: 1, height: 1, backgroundColor: theme.border },
  orText: { fontFamily: theme.sans, fontSize: 11, color: theme.text3, letterSpacing: 0.8 },

  socials: { gap: 10 },

  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingTop: 4 },
  footerText: { fontFamily: theme.sans, fontSize: 13, color: theme.text3 },
  footerLink: { fontFamily: theme.sansSemiBold, fontSize: 13, color: theme.primary },
})
