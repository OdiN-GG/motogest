import { StyleSheet, Text, View } from 'react-native'
import { theme } from '@/constants/theme'

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Modal</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg, alignItems: 'center', justifyContent: 'center' },
  text: { fontFamily: 'DMSans_400Regular', fontSize: 16, color: theme.text },
})
