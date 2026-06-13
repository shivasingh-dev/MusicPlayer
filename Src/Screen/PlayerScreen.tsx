import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import PlayerRepeatToggle from '../Components/PlayerRepeatToggle'
import PlayerShuffleToggle from '../Components/PlayerShuffleToggle'
import PlayerProgressBar from '../Components/PlayerProgressBar'
import { GoToPreviousSong, PlayPauseButton, GoToNextSong } from '../Components/PlayerControler'

// Icons Import
import Feather from 'react-native-vector-icons/Feather'
import Octicons from 'react-native-vector-icons/Octicons'

// Constants
import { colors } from '../Constants/Color'
import { fontFamilies } from '../Constants/font'
import { iconSize, spacing } from '../Constants/Dimension'

const PlayerScreen = () => {

  const uri = "https://ncsmusic.s3.eu-west-1.amazonaws.com/tracks/000/002/061/325x325/com-bota-1771513264-f9unBALkU6.jpg"

  const isMute = false

  return (
    <SafeAreaView style={styles.outermost} >
      <View style={styles.headerContainer}>
        <TouchableOpacity>
          <Feather name={'arrow-left'} color={colors.iconPrimary} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Playing Now</Text>
      </View>
      <Image source={{ uri: uri }} style={styles.songImage} />
      <View style={styles.songDetailsContainer}>
        <TouchableOpacity activeOpacity={0.3}>
          <Octicons name={!isMute ? 'mute' : 'unmute'} color={colors.iconSecondary} size={27} />
        </TouchableOpacity>
        <View>
          <Text style={styles.songName}>Beleiver</Text>
          <Text style={styles.artistName}>Alan Walker</Text>
        </View>
        <TouchableOpacity activeOpacity={0.3}>
          <Feather name={'heart'} color={colors.iconSecondary} size={25} />
        </TouchableOpacity>
      </View>
      <View style={styles.shuffleRepeat}>
        <PlayerRepeatToggle />
        <PlayerShuffleToggle />
      </View>
      <View>
        <PlayerProgressBar />
        <View style={styles.navigation}>
          <GoToPreviousSong size={iconSize.lg} />
          <PlayPauseButton size={iconSize.lg} />
          <GoToNextSong size={iconSize.lg} />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default PlayerScreen

const styles = StyleSheet.create({
  outermost: {
    backgroundColor: colors.background,
    flex: 1,
  },
  headerContainer: {
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
  },
  headerText: {
    fontSize: 21,
    color: colors.iconPrimary,
    fontFamily: fontFamilies.bold,
    textAlign: 'center',
    flex: 1
  },
  songImage: {
    height: 260,
    width: 250,
    marginVertical: spacing.lg,
    alignSelf: 'center',
    borderRadius: 15
  },
  songName: {
    color: colors.iconPrimary,
    fontSize: 21,
    textAlign: 'center',
    fontFamily: fontFamilies.bold
  },
  artistName: {
    color: colors.iconSecondary,
    fontSize: iconSize.sm,
    textAlign: 'center',
  },
  songDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  shuffleRepeat: {
    flexDirection: 'row',
    marginVertical: spacing.lg,
    marginHorizontal: spacing.lg,
    justifyContent: 'space-between'  
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.lg
  }
})