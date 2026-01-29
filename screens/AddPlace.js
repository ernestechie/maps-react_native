import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import PlaceForm from '../components/Places/PlaceForm'

export default function AddPlace() {
  return (
    <View style={styles.screen}>
      <PlaceForm />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  }
})
