import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { iconSize, spacing } from '../Constants/Dimension'
import { colors } from '../Constants/Color'
import { fontFamilies } from '../Constants/font'

 const SongCard = ({item, containerStyle, imageStyle}) => {

  const imageURI = "https://ncsmusic.s3.eu-west-1.amazonaws.com/tracks/000/001/952/325x325/fearless-funk-1755597662-0NgGoJeJ8j.png"

  return (
    <TouchableOpacity style={[styles.container, containerStyle]} >
      <Image source={{uri: item.artwork}} style={[styles.coverImage, imageStyle]} />
      <View style={styles.titleContainer}>
      <Text style={styles.title} numberOfLines={1}>{item?.title || "xyz"}Home</Text>
      <Text style={[styles.title, styles.artist]}>{item?.artist || "xyz"}</Text>
      </View>
    </TouchableOpacity>
  )
}
  
export default SongCard;

const styles = StyleSheet.create({
  container: {
    // height: 310,
    // marginVertical: spacing.md,
  },
  coverImage: {
    width: 250,
    height: 250,
    borderRadius: 10,
  },
  titleContainer: {
    // width: 250,
  },
  title: {
    color: colors.iconPrimary,
    fontFamily: fontFamilies.semiBold,
    fontSize: iconSize.sm, 
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  artist: {
    fontFamily: fontFamilies.regular,
    fontSize: iconSize.xm,
    color: colors.iconSecondary,
  }
})