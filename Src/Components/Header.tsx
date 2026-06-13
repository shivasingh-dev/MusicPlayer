import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { colors } from '../Constants/Color.js'
import { iconSize, spacing } from '../Constants/Dimension'

// Icons-Import
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'

export default function Header() {

  const navigation = useNavigation()
  const toggleDrawer = () => {
    navigation.toggleDrawer() 
  }

  return (
    <View style={styles.container} >
      <TouchableOpacity onPress={toggleDrawer}>
        <FontAwesome5 name={"grip-lines"} size={iconSize.lg} color={colors.iconPrimary} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Feather name={"search"} size={iconSize.lg} color={colors.iconPrimary} />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  outermost: {
    flex: 1,
  },
  container: {
    backgroundColor: colors.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xm,
  },
})