import { useEffect, useRef } from 'react'
import { Animated } from 'react-native'

function StaggerItem({ children, delay }: { children: React.ReactNode; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 400, delay, useNativeDriver: true }).start()
  }, [])

  return (
    <Animated.View
      style={{
        opacity: anim,
        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }],
      }}
    >
      {children}
    </Animated.View>
  )
}

interface StaggerProps {
  children: React.ReactNode | React.ReactNode[]
  delay?: number
}

export function Stagger({ children, delay = 60 }: StaggerProps) {
  const items = Array.isArray(children) ? children : [children]
  return (
    <>
      {items.map((child, i) => (
        <StaggerItem key={i} delay={i * delay}>
          {child}
        </StaggerItem>
      ))}
    </>
  )
}
