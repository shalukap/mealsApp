import { StyleSheet, View, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons';

export default function IconButton ({icon, color, size, onPress}) {
    return (
      <Pressable onPress={onPress} style={({pressed})=> pressed ? styles.buttonPressed : null}>
        <View style={styles.button}>
            <Ionicons name={icon} color={color} size={size} />
        </View>
      </Pressable>
    )
}
const styles = StyleSheet.create({
  button: {
    margin: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.7,
    color: '#a61515ff'

  },

  });