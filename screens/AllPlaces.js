import { useNavigation } from '@react-navigation/native'
import React, { useMemo } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import PlacesList from '../components/Places/PlacesList'
import Place from '../models/place'

export default function AllPlaces() {

  const places = useMemo(() => {
    return [
    new Place("Lakehouse", null, "Oxbow lake, Bayelsa State", {
        lng: 6.9443,
        lat: 4.0210
      }),
    new Place("Aridolf", null, "Ekeki, Yenagoa, Bayelsa State", {
        lng: 6.9443,
        lat: 4.3452
      }),
    new Place("Jerry Century", null, "Palm Road, Azikoro-Yenagoa, Bayelsa State", {
        lng: 6.9443,
        lat: 4.0210
      })
  ]
}, [])


  return (
    <View>
       <View style={styles.container}>
        <PlacesList places={places} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})
