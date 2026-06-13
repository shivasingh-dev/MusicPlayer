import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Screen/HomeScreen';
import LikeScreen from '../Screen/LikeScreen';
import PlayerScreen from '../Screen/PlayerScreen';

const StackNavigation = () => {

  const Stack = createNativeStackNavigator()

  return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='Home_Screen' component={HomeScreen} />
        <Stack.Screen name='Like_Screen' component={LikeScreen} />
        <Stack.Screen name='Player_Screen' component={PlayerScreen} />
      </Stack.Navigator>
  )
}
 
export default StackNavigation

const styles = StyleSheet.create({})