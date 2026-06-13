import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, {useState} from 'react'
import { iconSize } from '../Constants/Dimension'
import { colors } from '../Constants/Color'
import Ionicons from 'react-native-vector-icons/Ionicons'
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6'


export const GoToPreviousSong = ({ size = iconSize.md }) => {
  return (
    <TouchableOpacity activeOpacity={0.3}>
      <FontAwesome6 name={'backward-step'} size={size} color={colors.iconPrimary} />
    </TouchableOpacity>
  )
}

export const PlayPauseButton = ({size = iconSize.md}) => {
  return (
    <TouchableOpacity activeOpacity={0.3}>
      <Ionicons name={true ? "pause-outline" : "play"} size={size} color={colors.iconPrimary} />
    </TouchableOpacity>
  )
}

export const GoToNextSong = ({ size = iconSize.md }) => {
  return (
    <TouchableOpacity activeOpacity={0.3}>
      <FontAwesome6 name={'forward-step'} size={size} color={colors.iconPrimary} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({})