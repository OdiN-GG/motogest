import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { theme } from '@/constants/theme'
import { IcHome, IcCoin, IcRoute, IcWrench, IcBike } from '@/components/icons'

const TABS = [
  { name: 'index', label: 'Home', Icon: IcHome },
  { name: 'ganhos', label: 'Ganhos', Icon: IcCoin },
  { name: 'corrida', label: 'Corrida', Icon: IcRoute, central: true },
  { name: 'manutencao', label: 'Moto', Icon: IcWrench },
  { name: 'perfil', label: 'Perfil', Icon: IcBike },
]

export function TabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      {TABS.map((tab, i) => {
        const focused = state.index === i
        const route = state.routes[i]
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route?.key,
            canPreventDefault: true,
          })
          if (!event.defaultPrevented) navigation.navigate(tab.name)
        }

        if (tab.central) {
          return (
            <TouchableOpacity key={tab.name} style={styles.centralWrap} onPress={onPress} activeOpacity={0.85}>
              <View style={styles.central}>
                <tab.Icon size={26} color="#fff" />
              </View>
            </TouchableOpacity>
          )
        }

        return (
          <TouchableOpacity key={tab.name} style={styles.tab} onPress={onPress} activeOpacity={0.7}>
            <tab.Icon size={22} color={focused ? theme.primary : theme.text3} />
            <Text style={[styles.label, { color: focused ? theme.primary : theme.text3 }]}>{tab.label}</Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingBottom: 24,
    paddingTop: 10,
    alignItems: 'flex-end',
  },
  tab: { flex: 1, alignItems: 'center', gap: 4 },
  label: { fontFamily: theme.sansMedium, fontSize: 10, letterSpacing: 0.3 },
  centralWrap: { flex: 1, alignItems: 'center' },
  central: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    elevation: 8,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    top: -22,
  },
})
