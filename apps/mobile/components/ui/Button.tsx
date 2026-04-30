import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps } from 'react-native'
import { theme } from '@/constants/theme'

interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'ghost' | 'danger'
  loading?: boolean
  children: React.ReactNode
}

export function Button({ variant = 'primary', loading, children, style, disabled, ...props }: ButtonProps) {
  const bg =
    variant === 'danger' ? theme.red
    : variant === 'ghost' ? theme.card
    : theme.primary

  const textColor =
    variant === 'ghost' ? theme.text
    : variant === 'danger' ? '#fff'
    : '#0F0F0F'

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.btn, { backgroundColor: bg }, variant === 'ghost' && styles.ghost, disabled && { opacity: 0.6 }, style]}
      disabled={disabled || loading}
      {...props}
    >
      {loading
        ? <ActivityIndicator color={textColor} />
        : <Text style={[styles.label, { color: textColor }]}>{children}</Text>
      }
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  ghost: {
    borderWidth: 1,
    borderColor: theme.border,
  },
  label: {
    fontFamily: theme.sansSemiBold,
    fontSize: 15,
    letterSpacing: -0.1,
  },
})
