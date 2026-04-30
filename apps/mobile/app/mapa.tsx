import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { Header } from '@/components/ui/Header'
import { Card } from '@/components/ui/Card'
import { IcFuel, IcWrench, IcShield, IcMap, IcRoute, IcSpark } from '@/components/icons'

type Cat = 'postos' | 'oficinas' | 'acessorios'

const DATA = {
  postos: [
    { id: 1, name: 'Shell Augusta', dist: 0.8, x: 32, y: 38, price: 5.49, promo: '−R$ 0,12 hoje', tag: 'Mais barato', tagColor: theme.green, sub: 'Gasolina comum · atualizado há 2h' },
    { id: 2, name: 'Posto Ipiranga 24h', dist: 1.2, x: 58, y: 28, price: 5.59, promo: 'Pague com app: −3%', tag: '24h', tagColor: theme.primary, sub: 'Gasolina comum · atualizado há 1h' },
    { id: 3, name: 'Petrobras BR', dist: 2.1, x: 70, y: 60, price: 5.62, promo: null, tag: null, tagColor: null, sub: 'Gasolina comum · atualizado há 5h' },
    { id: 4, name: 'Ale Centro', dist: 2.6, x: 22, y: 70, price: 5.55, promo: 'Combo lava+abastece', tag: null, tagColor: null, sub: 'Gasolina comum · atualizado há 3h' },
  ],
  oficinas: [
    { id: 1, name: 'MotoCenter Augusta', dist: 0.6, x: 35, y: 42, rating: 4.8, reviews: 312, promo: '20% off troca de óleo', tag: 'Recomendado', tagColor: theme.primary, sub: 'Honda · Yamaha · aberta agora' },
    { id: 2, name: 'Garagem do Tião', dist: 1.5, x: 62, y: 32, rating: 4.6, reviews: 187, promo: 'Diagnóstico grátis', tag: 'Promoção', tagColor: theme.green, sub: 'Geral · fecha às 19h' },
    { id: 3, name: 'Speed Motos', dist: 2.8, x: 70, y: 72, rating: 4.4, reviews: 98, promo: null, tag: null, tagColor: null, sub: 'Suspensão · freios · fecha às 18h' },
  ],
  acessorios: [
    { id: 1, name: 'Lojão das Motos', dist: 1.1, x: 40, y: 35, rating: 4.7, reviews: 524, promo: 'Capacete a partir de R$ 189', tag: 'Black Friday', tagColor: theme.red, sub: 'Capacetes · luvas · jaquetas' },
    { id: 2, name: 'Mototech Acessórios', dist: 1.8, x: 65, y: 50, rating: 4.5, reviews: 213, promo: '10% off em mochilas térmicas', tag: 'Entregador', tagColor: theme.primary, sub: 'Equipamento para delivery' },
    { id: 3, name: 'Capacetaria SP', dist: 3.2, x: 28, y: 65, rating: 4.9, reviews: 891, promo: null, tag: null, tagColor: null, sub: 'Capacetes premium' },
  ],
}

const CATS: { id: Cat; label: string; Icon: any }[] = [
  { id: 'postos', label: 'Postos', Icon: IcFuel },
  { id: 'oficinas', label: 'Oficinas', Icon: IcWrench },
  { id: 'acessorios', label: 'Acessórios', Icon: IcShield },
]

export default function Mapa() {
  const router = useRouter()
  const [cat, setCat] = useState<Cat>('postos')
  const [selected, setSelected] = useState<number | null>(null)
  const items = DATA[cat]

  const CatIcon = CATS.find((c) => c.id === cat)?.Icon ?? IcFuel

  return (
    <View style={styles.flex}>
      <Header title="Perto de você" action={<IcMap size={18} color={theme.text2} />} />

      {/* Category chips */}
      <View style={styles.catRow}>
        {CATS.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[styles.catChip, cat === c.id && styles.catChipActive]}
            onPress={() => { setCat(c.id); setSelected(null) }}
            activeOpacity={0.75}
          >
            <c.Icon size={14} color={cat === c.id ? theme.primary : theme.text3} />
            <Text style={[styles.catText, cat === c.id && styles.catTextActive]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Faux map */}
      <View style={styles.mapContainer}>
        <View style={styles.mapBg}>
          {/* Grid lines */}
          {[...Array(9)].map((_, i) => (
            <View key={`h${i}`} style={[styles.gridH, { top: `${(i + 1) * 10}%` as any }]} />
          ))}
          {[...Array(9)].map((_, i) => (
            <View key={`v${i}`} style={[styles.gridV, { left: `${(i + 1) * 10}%` as any }]} />
          ))}

          {/* User pin */}
          <View style={styles.userPin}>
            <View style={styles.userPinRing} />
            <View style={styles.userPinDot} />
          </View>

          {/* Place pins */}
          {items.map((p) => {
            const sel = selected === p.id
            return (
              <TouchableOpacity
                key={p.id}
                style={[styles.pinBtn, { left: `${p.x}%` as any, top: `${p.y}%` as any }]}
                onPress={() => setSelected(p.id)}
              >
                <View style={[styles.pinLabel, sel && styles.pinLabelActive]}>
                  <Text style={[styles.pinText, sel && styles.pinTextActive]}>
                    {'price' in p ? `R$ ${p.price.toFixed(2)}` : `★ ${'rating' in p ? p.rating : ''}`}
                  </Text>
                </View>
                <View style={[styles.pinArrow, { borderTopColor: sel ? theme.primary : theme.border2 }]} />
              </TouchableOpacity>
            )
          })}

          {/* Zoom controls */}
          <View style={styles.zoomControls}>
            <TouchableOpacity style={styles.zoomBtn}><Text style={styles.zoomText}>+</Text></TouchableOpacity>
            <TouchableOpacity style={styles.zoomBtn}><Text style={styles.zoomText}>−</Text></TouchableOpacity>
          </View>
        </View>
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.listLabel}>
          {items.length} {cat === 'postos' ? 'postos' : cat === 'oficinas' ? 'oficinas' : 'lojas'} num raio de 5km
        </Text>
        {items.map((p) => {
          const sel = selected === p.id
          return (
            <TouchableOpacity key={p.id} onPress={() => setSelected(p.id)} activeOpacity={0.8}>
              <Card style={[styles.itemCard, sel && { borderColor: theme.primary, backgroundColor: theme.primarySoft }]}>
                <View style={styles.itemRow}>
                  <View style={styles.itemIcon}>
                    <CatIcon size={18} color={theme.primary} />
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <View style={styles.itemTitleRow}>
                      <Text style={styles.itemName} numberOfLines={1}>{p.name}</Text>
                      {p.tag && (
                        <View style={[styles.tagBadge, { backgroundColor: (p.tagColor ?? theme.text3) + '22' }]}>
                          <Text style={[styles.tagText, { color: p.tagColor ?? theme.text3 }]}>{p.tag}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.itemSub}>{p.sub}</Text>
                    {p.promo && (
                      <View style={styles.promoRow}>
                        <IcSpark size={11} color={theme.green} />
                        <Text style={styles.promoText}>{p.promo}</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.itemRight}>
                    {'price' in p
                      ? <Text style={styles.itemPrice}>R$ {p.price.toFixed(2)}</Text>
                      : <Text style={styles.itemRating}>★ {'rating' in p ? p.rating : ''}</Text>}
                    <Text style={styles.itemDist}>{p.dist} km</Text>
                  </View>
                </View>

                {sel && (
                  <View style={styles.itemActions}>
                    <TouchableOpacity style={styles.actionBtnGhost}>
                      <Text style={styles.actionBtnGhostText}>Detalhes</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtnPrimary}>
                      <IcRoute size={14} color="#0F0F0F" />
                      <Text style={styles.actionBtnPrimaryText}>Traçar rota</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </Card>
            </TouchableOpacity>
          )
        })}

        {cat === 'postos' && (
          <TouchableOpacity style={styles.reportBtn}>
            <Text style={styles.reportBtnText}>+ Reportar preço de outro posto</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: theme.bg },

  catRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingBottom: 12 },
  catChip: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 9, borderRadius: 100, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card },
  catChipActive: { backgroundColor: theme.primarySoft, borderColor: theme.primary },
  catText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text3 },
  catTextActive: { color: theme.primary },

  mapContainer: { marginHorizontal: 16, borderRadius: 20, overflow: 'hidden', height: 240, borderWidth: 1, borderColor: theme.border },
  mapBg: { flex: 1, backgroundColor: '#0E1418', position: 'relative' },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,94,26,0.07)' },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,94,26,0.07)' },

  userPin: { position: 'absolute', left: '50%', top: '50%', alignItems: 'center', justifyContent: 'center', transform: [{ translateX: -7 }, { translateY: -7 }] },
  userPinRing: { position: 'absolute', width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: theme.primary, opacity: 0.5 },
  userPinDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: theme.primary, borderWidth: 2, borderColor: '#fff' },

  pinBtn: { position: 'absolute', transform: [{ translateX: -24 }, { translateY: -28 }], alignItems: 'center' },
  pinLabel: { paddingVertical: 5, paddingHorizontal: 9, borderRadius: 100, backgroundColor: theme.card, borderWidth: 1.5, borderColor: theme.border2 },
  pinLabelActive: { backgroundColor: theme.primary, borderColor: theme.primary },
  pinText: { fontFamily: theme.sansSemiBold, fontSize: 11, color: theme.text, whiteSpace: 'nowrap' } as any,
  pinTextActive: { color: '#0F0F0F' },
  pinArrow: { width: 0, height: 0, borderLeftWidth: 5, borderRightWidth: 5, borderTopWidth: 7, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: theme.border2 },

  zoomControls: { position: 'absolute', right: 10, top: 10, gap: 4 },
  zoomBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: 'rgba(15,15,15,0.85)', borderWidth: 1, borderColor: theme.border, alignItems: 'center', justifyContent: 'center' },
  zoomText: { color: theme.text2, fontSize: 18, lineHeight: 20 },

  list: { padding: 16, gap: 10, paddingBottom: 40 },
  listLabel: { fontFamily: theme.sansMedium, fontSize: 11, color: theme.text3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },

  itemCard: { padding: 14 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  itemIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: theme.card2, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  itemTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 2 },
  itemName: { fontFamily: theme.sansSemiBold, fontSize: 14, color: theme.text, flexShrink: 1 },
  tagBadge: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 100 },
  tagText: { fontFamily: theme.sansSemiBold, fontSize: 10 },
  itemSub: { fontFamily: theme.sans, fontSize: 11, color: theme.text3 },
  promoRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  promoText: { fontFamily: theme.sansMedium, fontSize: 12, color: theme.green },
  itemRight: { alignItems: 'flex-end', flexShrink: 0 },
  itemPrice: { fontFamily: theme.serif, fontSize: 18, color: theme.primary },
  itemRating: { fontFamily: theme.sansSemiBold, fontSize: 14, color: theme.text },
  itemDist: { fontFamily: theme.sans, fontSize: 11, color: theme.text3, marginTop: 2 },

  itemActions: { flexDirection: 'row', gap: 8, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.border },
  actionBtnGhost: { flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: theme.border, alignItems: 'center', backgroundColor: theme.card },
  actionBtnGhostText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text },
  actionBtnPrimary: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: 12, backgroundColor: theme.primary },
  actionBtnPrimaryText: { fontFamily: theme.sansSemiBold, fontSize: 13, color: '#0F0F0F' },

  reportBtn: { paddingVertical: 14, borderRadius: 16, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card, alignItems: 'center' },
  reportBtnText: { fontFamily: theme.sansMedium, fontSize: 13, color: theme.text2 },
})
