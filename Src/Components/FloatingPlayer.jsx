import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { iconSize, spacing } from '../Constants/Dimension'
import { colors } from '../Constants/Color'
import { GoToPreviousSong, GoToNextSong, PlayPauseButton } from '../Components/PlayerControler'
import { useSharedValue } from 'react-native-reanimated';
import { Slider } from 'react-native-awesome-slider';
import MovingText from './MovingText'
import { useNavigation } from '@react-navigation/native'


const FloatingPlayer = () => {

  const uri = 'https://ncsmusic.s3.eu-west-1.amazonaws.com/tracks/000/002/061/325x325/com-bota-1771513264-f9unBALkU6.jpg'

  const progress = useSharedValue(30);
  const min = useSharedValue(0);
  const max = useSharedValue(100);

  const navigation = useNavigation()

  const handleOpenPlayerScreen = () => {
    navigation.navigate("Player_Screen")
  }
  return (
    <View>
      <View style={{zIndex: 1, width: '90%', marginHorizontal: 'auto'}}>
        <Slider
          style={styles.container}
          progress={progress}
          minimumValue={min}
          maximumValue={max}
          theme={{
            disableMinTrackTintColor: '#fff',
            maximumTrackTintColor: '#fff',
          }}
          renderBubble={() => <View />}
        />
      </View>
      <TouchableOpacity style={styles.outermost} onPress={handleOpenPlayerScreen} activeOpacity={0.5}>
        <View style={styles.imageText}>
          <Image source={{ uri: uri }} style={styles.floatingImage} />
          <View style={styles.nameContainer}>
            <MovingText style={styles.floatingSongName} animationThreshold={15} text={"shiva singh is  god developer"} />
            <Text style={styles.floatingArtistName}>Alan Walker</Text>
          </View>
        </View> 
        <View style={styles.navigation}>
          <GoToPreviousSong />
          <PlayPauseButton />
          <GoToNextSong />
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default FloatingPlayer

const styles = StyleSheet.create({
  outermost: {
    flexDirection: 'row',
    marginBottom: iconSize.xm,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    gap: '11',
  },
  imageText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    flex: 1
  },
  floatingImage: {
    height: 55,
    width: 55,
    borderRadius: 17
  },
  floatingSongName: {
    color: colors.iconPrimary,
    fontSize: iconSize.xm,
  },
  floatingArtistName: {
    color: colors.iconSecondary,
    fontSize: iconSize.xm,
  },
  navigation: {
    flexDirection: 'row',
    gap: spacing.xm,
    paddingRight: spacing.md,
  },
  nameContainer: {
    overflow: 'hidden',
    maxWidth: 360,
    flex: 1,
  }
})