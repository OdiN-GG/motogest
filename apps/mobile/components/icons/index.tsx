import { Ionicons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'

type Name = ComponentProps<typeof Ionicons>['name']

interface IconProps {
  size?: number
  color?: string
  style?: object
}

function ic(name: Name) {
  return function Icon({ size = 22, color = '#F5F5F5', style }: IconProps) {
    return <Ionicons name={name} size={size} color={color} style={style} />
  }
}

export const IcHome    = ic('home-outline')
export const IcRoute   = ic('navigate-outline')
export const IcFuel    = ic('water-outline')
export const IcChart   = ic('bar-chart-outline')
export const IcBike    = ic('bicycle-outline')
export const IcWrench  = ic('construct-outline')
export const IcTarget  = ic('radio-button-on-outline')
export const IcDoc     = ic('document-text-outline')
export const IcArrowR  = ic('arrow-forward-outline')
export const IcArrowL  = ic('arrow-back-outline')
export const IcChevR   = ic('chevron-forward-outline')
export const IcChevD   = ic('chevron-down-outline')
export const IcChevU   = ic('chevron-up-outline')
export const IcPlus    = ic('add-outline')
export const IcBell    = ic('notifications-outline')
export const IcAlert   = ic('warning-outline')
export const IcCheck   = ic('checkmark-outline')
export const IcClose   = ic('close-outline')
export const IcPlay    = ic('play')
export const IcPause   = ic('pause')
export const IcStop    = ic('stop')
export const IcUser    = ic('person-outline')
export const IcCog     = ic('settings-outline')
export const IcSpark   = ic('sparkles-outline')
export const IcCal     = ic('calendar-outline')
export const IcMap     = ic('map-outline')
export const IcShield  = ic('shield-outline')
export const IcEdit    = ic('pencil-outline')
export const IcGauge   = ic('speedometer-outline')
export const IcCoin    = ic('cash-outline')
export const IcTrend   = ic('trending-up-outline')
export const IcLock    = ic('lock-closed-outline')
export const IcInfo    = ic('information-circle-outline')
