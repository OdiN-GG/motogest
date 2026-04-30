import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import { theme } from '@/constants/theme'

interface ChipProps {
  label: string
  selected?: boolean
  onPress?: () => void
}

export function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.card,
  },
  selected: {
    backgroundColor: theme.primarySoft,
    borderColor: theme.primary,
  },
  label: {
    fontFamily: theme.sansMedium,
    fontSize: 13,
    color: theme.text3,
  },
  labelSelected: { color: theme.primary },
})
