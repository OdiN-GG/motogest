import { useEffect, useRef, useState } from 'react'
import { Animated } from 'react-native'

interface Options {
  duration?: number
  decimals?: number
  key?: number | string
}

export function useCountUp(
  target: number,
  { duration = 900, decimals = 0, key = 0 }: Options = {},
) {
  const anim = useRef(new Animated.Value(0)).current
  const [display, setDisplay] = useState(decimals > 0 ? (0).toFixed(decimals) : '0')

  useEffect(() => {
    anim.setValue(0)
    const listener = anim.addListener(({ value }) => {
      setDisplay(
        decimals > 0
          ? value.toFixed(decimals)
          : Math.round(value).toLocaleString('pt-BR'),
      )
    })
    Animated.timing(anim, {
      toValue: target,
      duration,
      useNativeDriver: false,
    }).start()
    return () => anim.removeListener(listener)
  }, [target, key, duration])

  return display
}
