import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

// icons
import Feather from 'react-native-vector-icons/Feather'

// constants
import {colors} from '../Constants/Color'

const PlayerRepeatToggle = () => {
  return (
    <TouchableOpacity>
      <Feather name={'repeat'} color={colors.iconSecondary} size={26} />
    </TouchableOpacity>
  )
}

export default PlayerRepeatToggle

const styles = StyleSheet.create({})