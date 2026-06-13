import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../Constants/Color'
import { iconSize, spacing } from '../Constants/Dimension'
import Header from '../Components/Header'
import { fontFamilies } from '../Constants/font'
import SongCard from '../Components/SongCard'
import SongCardWithCat from '../Components/SongCardWithCat'
import FloatingPlayer from '../Components/FloatingPlayer'
import {songsWithCategory} from '../Data/SongsWithCategory'

// Icons-Import
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Feather from 'react-native-vector-icons/Feather'

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.outermost}>
      <Header />
      <FlatList
        data={songsWithCategory}
        renderItem={({ item }) => <SongCardWithCat item={item} />}
        keyExtractor={(item, index) => index.toString()}
      />
      <FloatingPlayer />
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  outermost: {
    flex: 1,
    backgroundColor: colors.background
  },
})