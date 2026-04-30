import { StyleSheet, View, type ViewProps } from 'react-native'
import { theme } from '@/constants/theme'

interface CardProps extends ViewProps {
  highlighted?: boolean
  highlightColor?: string
}

export function Card({ style, highlighted, highlightColor, ...props }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        highlighted && { borderColor: highlightColor ?? theme.primary },
        style,
      ]}
      {...props}
    />
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 20,
  },
})
