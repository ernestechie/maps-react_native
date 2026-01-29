import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import PlaceItem from './PlaceItem'

export default function PlacesList({ places }) {
  const handleSelect = () => {

  }

  if(!places  || places.length === 0) {
    return <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No places added yet - start adding some!</Text>
    </View>
  }

  return (
    <FlatList data={places} keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PlaceItem place={item} onSelect={handleSelect} /> } /> 
  )
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontSize: 16
  }
})
