import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import {colors} from '../Constants/Color.js'
import { iconSize, spacing } from '../Constants/Dimension'
import {fontFamilies} from '../Constants/font'
import SongCard from '../Components/SongCard'

export default function SongCardWithCat({item}) {
  return (
    <View>
      <Text style={styles.HeaderText}>{item.title}</Text>
      <FlatList horizontal={true} data={item.songs} renderItem={({item: song}) => <SongCard item={song} />} ItemSeparatorComponent={<View style={{marginHorizontal: spacing.sm}} />} contentContainerStyle={{marginLeft: spacing.md}} />
    </View>
  )
}

const styles = StyleSheet.create({
  HeaderText: {
    fontSize: iconSize.md,
    color: colors.iconPrimary,
    fontFamily: fontFamilies.bold,
    paddingLeft: spacing.md,
    marginVertical: spacing.md,
  }
})