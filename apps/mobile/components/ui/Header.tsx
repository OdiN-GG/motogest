import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { IcArrowL } from '@/components/icons'

interface HeaderProps {
  title?: string
  back?: boolean
  onBack?: () => void
  action?: React.ReactNode
  style?: object
}

export function Header({ title, back = true, onBack, action, style }: HeaderProps) {
  const router = useRouter()
  return (
    <View style={[styles.row, style]}>
      {back ? (
        <TouchableOpacity style={styles.btn} onPress={onBack ?? (() => router.back())}>
          <IcArrowL size={20} color={theme.text} />
        </TouchableOpacity>
      ) : (
        <View style={styles.btn} />
      )}
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.btn}>{action}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  btn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  title: {
    fontFamily: theme.sansSemiBold,
    fontSize: 16,
    color: theme.text,
    flex: 1,
    textAlign: 'center',
  },
})
