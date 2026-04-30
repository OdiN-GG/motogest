import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Header } from '@/components/ui/Header'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { IcFuel } from '@/components/icons'

const LAST_KM = 14000
const LAST_LITERS = 8.2
const FUELS = ['Gasolina', 'Etanol', 'Aditivada']

export default function Abastecimento() {
  const router = useRouter()
  const [litros, setLitros] = useState('')
  const [preco, setPreco] = useState('')
  const [km, setKm] = useState('')
  const [combustivel, setCombustivel] = useState('Gasolina')
  const [loading, setLoading] = useState(false)

  const distance = (parseFloat(km) || 0) - LAST_KM
  const kml = distance > 0 && LAST_LITERS > 0 ? (distance / LAST_LITERS).toFixed(1) : null
  const total = (parseFloat(litros) || 0) * (parseFloat(preco) || 0)

  async function save() {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    router.back()
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="Novo abastecimento" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* km/L preview */}
        <Card style={styles.heroCard}>
          <Text style={styles.heroLabel}>Consumo neste tanque</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroValue}>{kml ?? '—'}</Text>
            <Text style={styles.heroUnit}>km/L</Text>
          </View>
          <Text style={styles.heroSub}>
            {distance > 0 ? `${distance} km rodados desde o último` : 'Informe a quilometragem'}
          </Text>
        </Card>

        {/* Fields */}
        <View style={styles.fields}>
          <Input label="Litros" placeholder="0,00" value={litros} onChangeText={setLitros} keyboardType="decimal-pad" suffix="L" />
          <Input label="Preço por litro" placeholder="0,00" value={preco} onChangeText={setPreco} keyboardType="decimal-pad" prefix="R$" />
          <Input label="Quilometragem atual" placeholder="14328" value={km} onChangeText={setKm} keyboardType="numeric" suffix="km" />

          <View>
            <Text style={styles.fieldLabel}>Tipo de combustível</Text>
            <View style={styles.segmented}>
              {FUELS.map((f) => (
                <TouchableOpacity key={f} style={[styles.seg, combustivel === f && styles.segActive]} onPress={() => setCombustivel(f)}>
                  <Text style={[styles.segText, combustivel === f && styles.segTextActive]}>{f}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Total */}
        <Card style={styles.totalCard}>
          <View>
            <Text style={styles.totalLabel}>Total a pagar</Text>
            <Text style={styles.totalValue}>{total > 0 ? `R$ ${total.toFixed(2)}` : '—'}</Text>
          </View>
          <IcFuel size={32} color={theme.text3} />
        </Card>

        <Button onPress={save} loading={loading}>
          {loading ? 'Salvando…' : 'Registrar abastecimento'}
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },
  container: { padding: 20, gap: 16, paddingBottom: 40 },

  heroCard: { padding: 22, alignItems: 'center', gap: 6, backgroundColor: theme.primarySoft, borderColor: theme.primary },
  heroLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.primary, textTransform: 'uppercase', letterSpacing: 0.8 },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  heroValue: { fontFamily: theme.serif, fontSize: 56, color: theme.primary, lineHeight: 60 },
  heroUnit: { fontFamily: theme.sansMedium, fontSize: 16, color: theme.text2, marginBottom: 8 },
  heroSub: { fontFamily: theme.sans, fontSize: 12, color: theme.text3 },

  fields: { gap: 14 },
  fieldLabel: {
    fontFamily: theme.sansMedium,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: theme.text3,
    marginBottom: 8,
  },
  segmented: { flexDirection: 'row', backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 14, padding: 4, gap: 4 },
  seg: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  segActive: { backgroundColor: theme.primary },
  segText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text3 },
  segTextActive: { color: '#0F0F0F', fontFamily: theme.sansSemiBold },

  totalCard: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.8 },
  totalValue: { fontFamily: theme.serif, fontSize: 26, color: theme.text, marginTop: 4 },
})
