import { useEffect, useRef } from 'react'
import { Animated, StyleSheet, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import { theme } from '@/constants/theme'
import { IcBike } from '@/components/icons'

export default function Splash() {
  const router = useRouter()
  const opacity = useRef(new Animated.Value(0)).current
  const scale = useRef(new Animated.Value(0.85)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
    ]).start()

    const t = setTimeout(() => router.replace('/login'), 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity, transform: [{ scale }] }]}>
        <View style={styles.logoBox}>
          <IcBike size={52} color="#0F0F0F" />
        </View>
        <Text style={styles.brand}>MotoGest</Text>
        <Text style={styles.tagline}>Sua moto, sob controle</Text>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { alignItems: 'center', gap: 20 },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.primaryGlow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 40,
    elevation: 16,
  },
  brand: {
    fontFamily: theme.serif,
    fontSize: 38,
    color: theme.text,
    letterSpacing: -0.5,
  },
  tagline: {
    fontFamily: theme.sans,
    fontSize: 14,
    color: theme.text3,
    marginTop: -8,
  },
})
