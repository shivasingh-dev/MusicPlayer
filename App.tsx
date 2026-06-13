
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigaton from './Src/Navigation/StackNavigation'
import DrawerNavigation from './Src/Navigation/DrawerNavigation'
function App() {
  
   return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <NavigationContainer>
          <DrawerNavigation />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
