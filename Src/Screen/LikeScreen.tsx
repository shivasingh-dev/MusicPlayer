import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

// constants
import { colors } from '../Constants/Color'
import { iconSize } from '../Constants/Dimension'
import { fontFamilies } from '../Constants/font'

// icons 
import Feather from 'react-native-vector-icons/Feather'
import Fontisto from 'react-native-vector-icons/Fontisto'
import { spacing } from '../Constants/Dimension'
import SongCard from '../Components/SongCard'
import FloatingPlayer from '../Components/FloatingPlayer'

const LikeScreen = () => {
  return (
    <SafeAreaView style={styles.outermost}>
      <TouchableOpacity style={styles.header} activeOpacity={0.5}>
        <Feather name={"arrow-left"} size={28} color={colors.iconPrimary} />
        <Fontisto name={'equalizer'} size={23} color={colors.iconPrimary} />
      </TouchableOpacity>  
      <FlatList ListHeaderComponent={<Text style={styles.HeaderText}>Liked Songs</Text>} data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} numColumns={2} columnWrapperStyle={{justifyContent: 'space-between', marginVertical: spacing.md}} contentContainerStyle={{paddingBottom: 300, paddingHorizontal: spacing.sm,}} renderItem={() => <SongCard containerStyle={{width: "47%"}} imageStyle={{height: 160, width: 160}} />} />
      <FloatingPlayer />
    </SafeAreaView>
  )  
}

export default LikeScreen

const styles = StyleSheet.create({
  outermost: {
    backgroundColor: colors.background,
    flex: 1
  },
  header: {
    flexDirection: 'row',
    justifyContent: "space-between",
    marginHorizontal: spacing.sm,
    marginVertical: spacing.sm,
  },
  HeaderText: {
      fontSize: 26,
      color: colors.iconPrimary,
      fontFamily: fontFamilies.bold,
      marginVertical: spacing.sm,
    }
})