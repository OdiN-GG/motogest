import { StyleSheet, Text, View } from 'react-native'
import { theme } from '@/constants/theme'

type Variant = 'ok' | 'warn' | 'danger' | 'primary'

interface BadgeProps {
  variant?: Variant
  children: React.ReactNode
}

const COLORS: Record<Variant, { bg: string; text: string }> = {
  ok:      { bg: theme.greenSoft,   text: theme.green },
  warn:    { bg: theme.yellowSoft,  text: theme.yellow },
  danger:  { bg: theme.redSoft,     text: theme.red },
  primary: { bg: theme.primarySoft, text: theme.primary },
}

export function Badge({ variant = 'ok', children }: BadgeProps) {
  const c = COLORS[variant]
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.label, { color: c.text }]}>{children}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  label: {
    fontFamily: theme.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.2,
  },
})
