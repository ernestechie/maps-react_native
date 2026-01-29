import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

export default function PlaceItem({ place, onSelect }) {
  return (
    <Pressable style={({ pressed }) => [styles.container]} onPress={onSelect}>
      <Image source={{
        uri: place.imageUri
      }} />
      <View>
        <Text>{place.title}</Text>
        <Text>{place.address}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#eee'
  }
})
