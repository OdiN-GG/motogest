import { useEffect, useRef } from 'react'
import { Animated, StyleSheet, View } from 'react-native'
import { theme } from '@/constants/theme'

interface ProgressBarProps {
  value: number
  color?: string
  height?: number
  style?: object
}

export function ProgressBar({ value, color = theme.primary, height = 6, style }: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: 800, useNativeDriver: false }).start()
  }, [value])

  const width = anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] })

  return (
    <View style={[styles.track, { height }, style]}>
      <Animated.View style={[styles.fill, { width, backgroundColor: color, height }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: theme.border,
    borderRadius: 100,
    overflow: 'hidden',
    width: '100%',
  },
  fill: { borderRadius: 100 },
})
