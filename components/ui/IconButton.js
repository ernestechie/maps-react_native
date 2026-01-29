import React from 'react';

import Ionicons from '@expo/vector-icons/Ionicons';

import { Platform, Pressable, StyleSheet } from 'react-native';


export default function IconButton({ onPress, icon, color }) {
  return (
    <Pressable onPress={onPress} style={({pressed}) =>  [styles.button, pressed ? styles.pressed : {}]}>
      <Ionicons name={icon} size={24} color={color} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Platform.select({
      ios: 4,
      android: 0
    }),
    marginHorizontal: Platform.select({
      ios: 2,
      android: 0
    }),
  },
  pressed: {
    opacity: 0.7
  },
})
