import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

// Icons
import Ionicons from 'react-native-vector-icons/Ionicons'

// constants
import {colors} from '../Constants/Color'

const PlayerShuffleToggle = () => {
  return (
    <TouchableOpacity>
      <Ionicons name={'shuffle'} color={colors.iconSecondary} size={30} />
    </TouchableOpacity>
  )
}

export default PlayerShuffleToggle

const styles = StyleSheet.create({})