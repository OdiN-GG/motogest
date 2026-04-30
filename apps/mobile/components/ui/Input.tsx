import { StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native'
import { theme } from '@/constants/theme'

interface InputProps extends TextInputProps {
  label?: string
  prefix?: string
  suffix?: string
}

export function Input({ label, prefix, suffix, style, ...props }: InputProps) {
  return (
    <View>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.row}>
        {prefix && <Text style={styles.affix}>{prefix}</Text>}
        <TextInput
          placeholderTextColor={theme.text3}
          style={[styles.input, prefix && { paddingLeft: 44 }, suffix && { paddingRight: 44 }, style]}
          {...props}
        />
        {suffix && <Text style={[styles.affix, styles.suffixPos]}>{suffix}</Text>}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    fontFamily: theme.sansMedium,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: theme.text3,
    marginBottom: 8,
  },
  row: { position: 'relative' },
  input: {
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    padding: 16,
    color: theme.text,
    fontFamily: theme.sans,
    fontSize: 16,
  },
  affix: {
    position: 'absolute',
    left: 16,
    top: 0,
    bottom: 0,
    textAlignVertical: 'center',
    color: theme.text3,
    fontSize: 16,
    zIndex: 1,
  },
  suffixPos: { left: undefined, right: 16 },
})
