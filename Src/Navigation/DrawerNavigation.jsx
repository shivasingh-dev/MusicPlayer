import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import StackNavigation from '../Navigation/StackNavigation'
import CustomDrawerContent from '../Navigation/CustomDrawerContent'

const DrawerNavigation = () => {

  const Drawer = createDrawerNavigator(); 

  return (
     <Drawer.Navigator screenOptions={{headerShown: false, drawerType: "slide"}} drawerContent={(props) => <CustomDrawerContent {...props} />} >
      <Drawer.Screen name="Drawer_Home" component={StackNavigation} />
    </Drawer.Navigator>
  )
}

export default DrawerNavigation

const styles = StyleSheet.create({})