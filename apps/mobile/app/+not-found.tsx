import { Link, Stack } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import { theme } from '@/constants/theme'

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.title}>Página não encontrada</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Voltar ao início</Text>
        </Link>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontFamily: 'DMSans_700Bold', fontSize: 18, color: theme.text },
  link: { marginTop: 20 },
  linkText: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: theme.primary },
})
