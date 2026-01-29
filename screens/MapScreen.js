import { AppleMaps, GoogleMaps } from 'expo-maps';
import React, { useCallback } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import MapBox from '../components/base/MapBox';

export default function MapScreen() {

  const handleAppleMapClick = useCallback((args) => {
    const latitude = args.coordinates.latitude
    const longitude = args.coordinates.longitude
    
    console.log("args", {
      latitude, longitude
    })
  },[])

  const content = useCallback(() => {
    const location = {
      latitude: 4.9663,
      longitude: 6.3702,
    }

    if (Platform.OS === 'ios') {
      return <AppleMaps.View style={{ flex: 1 }} onMapClick={handleAppleMapClick} cameraPosition={{
        coordinates: location,
        zoom: 8
      }} />;
    } else if (Platform.OS === 'android') {
      return <MapBox location={location} />;
    } else {
      return <Text>Maps are only available on Android and iOS</Text>;
    }
  },[])

  return (
    <View style={styles.screen}>
      {content()}
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
})
