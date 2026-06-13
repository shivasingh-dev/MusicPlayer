import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer'

// Icons 
import AntDesign from 'react-native-vector-icons/AntDesign'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Entypo from 'react-native-vector-icons/Entypo'
import Fontisto from 'react-native-vector-icons/Fontisto'

// constants 
import { colors } from '../Constants/Color'
import { iconSize, spacing } from '../Constants/Dimension'
import { fontFamilies } from '../Constants/font'
import { useNavigation } from '@react-navigation/native'


const CustomDrawerContent = (props) => {
 
  const isDarkMode = false;

  const toggleDrawer = () => {
    props.navigation.toggleDrawer()
  }

  return (
    <DrawerContentScrollView style={styles.outermost}>

      // Header Container
      <View style={styles.headerIconContainer}>
        <TouchableOpacity activeOpacity={0.25} onPress={toggleDrawer} >
          <AntDesign name={'close'} size={30} color={colors.iconPrimary} /></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.25}>
          <FontAwesome name={isDarkMode ? 'sun' : 'moon-o'} size={30} color={colors.iconPrimary} /></TouchableOpacity>
      </View>

      // Menu list container
      <View style={styles.drawerItemList}>
        <DrawerItem label={"Profile"} icon={() => (<Entypo name={'user'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
        <DrawerItem label={"Liked Songs"} icon={() => (<FontAwesome name={'heart-o'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
        <DrawerItem label={"Language"} icon={() => (<Entypo name={'language'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
        <DrawerItem label={"Contact Us"} icon={() => (<FontAwesome name={'phone'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
        <DrawerItem label={"FAQs"} icon={() => (<FontAwesome name={'question-circle'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
        <DrawerItem label={"Settings"} icon={() => (<Fontisto name={'player-settings'} size={30} color={colors.iconPrimary} />)} labelStyle={styles.labelName} style={styles.drawerItem} />
      </View>
    </DrawerContentScrollView>
  )
}

export default CustomDrawerContent

const styles = StyleSheet.create({
  outermost: {
    backgroundColor: colors.background,
  },
  headerIconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  drawerItemList: {
    marginVertical: spacing.md,
  },
  drawerItem: {
    marginVertical: spacing.xm,
  },
  labelName: {
    color: colors.textPrimary,
    fontFamily: fontFamilies.regular,
    fontSize: 20,
    marginLeft: 10,
  }
})