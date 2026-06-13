import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSharedValue } from 'react-native-reanimated';
import { Slider } from 'react-native-awesome-slider';
import { colors } from '../Constants/Color';
import { iconSize, spacing } from '../Constants/Dimension';

const PlayerProgressBar = () => {

  const progress = useSharedValue(30);
  const min = useSharedValue(0);
  const max = useSharedValue(100);

  return (
    <View>
      <View style={styles.timeContainer}>
        <Text style={styles.timeColor}>00:00</Text>
        <Text style={styles.timeColor}>04:52</Text>
      </View>
      <Slider
      style={styles.slider}
        progress={progress}
        minimumValue={min}
        maximumValue={max}
        renderBubble={() => null}
        containerStyle={{borderRadius: spacing.sm }}
        theme={{
          maximumTrackTintColor: '#979797',
          minimumTrackTintColor: '#fff',
        }}
      />
    </View>
  )
}

export default PlayerProgressBar

const styles = StyleSheet.create({
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: spacing.sm,
    marginHorizontal: spacing.lg,
  },
  timeColor: {
    fontSize: 20,
    color: colors.iconSecondary
  },
  slider: {
    marginVertical: spacing.md,
    marginHorizontal: spacing.lg,
  }
})