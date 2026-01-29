import { Camera, MapView, PointAnnotation, UserLocation } from '@rnmapbox/maps'
import React from 'react'
import { StyleSheet, View } from 'react-native'

export default function MapBox({ location }) {
  if (!location) return null

  return (
    <View style={styles.wrapper}>
      <MapView
        styleURL={"mapbox://styles/mapbox/streets-v11"}
        testID={'show-map'}
        style={styles.map}
    >
      <Camera followZoomLevel={6} followUserLocation zoomLevel={6} 
        centerCoordinate={[location.longitude, location.latitude]}
      
       />
      {/* <UserLocation onPress={onUserMarkerPress} /> */}
      {/* <UserLocation coordinates={[location.longitude, location.latitude]} /> */}
      <PointAnnotation 
        id="marker"
        coordinate={[location.longitude, location.latitude]}
      />
    </MapView>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
   map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
})
