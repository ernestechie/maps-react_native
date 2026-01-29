import { getCurrentPositionAsync, LocationAccuracy, PermissionStatus, useForegroundPermissions } from 'expo-location'
import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/styles'
import Button from '../ui/Button'

import { useNavigation } from '@react-navigation/native'
import Mapbox, { PointAnnotation } from '@rnmapbox/maps'

const publicToken = "pk.eyJ1IjoiZXJuZXN0ZWNoaWUiLCJhIjoiY21reHA3bnphMDNvbTNqcTE3YzA0NTR5biJ9.BKQEuAA5sLDDnVAY7e2VNw"

export default function LocationPicker() {

  const { navigate } = useNavigation()

  const [isRequestingLocation, setIsRequestingLocation] = useState(false)
  const [locationPermission, requestLocationPermission] = useForegroundPermissions()
  const [location, setLocation] = useState({
    lat: 4.9663,
    lng: 6.3702,
  })

  // 
  useEffect(() => {
    Mapbox.setAccessToken(publicToken)
  }, [])
  
  async function verifyPermissions () {
    console.log("locationPermission", locationPermission)

    if (!locationPermission || locationPermission.status === PermissionStatus.UNDETERMINED) {
     const result = await requestLocationPermission()

     return result.granted
    }
    else if (locationPermission.status === PermissionStatus.DENIED) {
      Alert.alert('Permission required', 'Permission to access your location is required.');
      return false
    }
    else if (locationPermission.status === PermissionStatus.GRANTED) {
      return true
    } else return false
  }

  console.log("isRequestingLocation", isRequestingLocation)

  // Get user geolocation using device latitude and longitude
  const getUserLocationHandler = async () => {
    const isPermitted  = await verifyPermissions()
    if(!isPermitted) return 

    console.log('isPermitted', isPermitted)

    try {
      setIsRequestingLocation(true)
      const result = await getCurrentPositionAsync({
        accuracy: LocationAccuracy.Highest
      })
      console.log('result', result)

      setLocation({
        lat: result.coords.latitude,
        lng: result.coords.longitude,
      })
    } catch (error) {
      console.error('error', error)
    } finally {
      setIsRequestingLocation(false)
    }
  }

  // Pick location from map (Google maps or Mapbox)
  const pickLocationOnMapHandler = async () => {
    navigate('MapScreen')
  }

   const onUserMarkerPress = (args) => {
    console.log("args", args)
    Alert.alert('You pressed on the user location annotation');
  };

  return (
    <View>
      <View style={styles.mapPreview}>
        <Mapbox.MapView
          styleURL={"mapbox://styles/mapbox/streets-v11"}
          testID={'show-map'}
          style={styles.map}
      >
        <Mapbox.Camera followZoomLevel={8} followUserLocation centerCoordinate={[location.lng, location.lat]} />
        <Mapbox.UserLocation onPress={onUserMarkerPress} />
        <PointAnnotation
          id="marker"
          coordinate={[location.lng, location.lat]}
        />
      </Mapbox.MapView>
      </View>

      <View style={styles.actions}>
        <Button isLoading={isRequestingLocation} showIcon icon='location' iconColor={Colors.white} style={{
          flex: 1,
          backgroundColor: Colors.error500,
        }} onPress={getUserLocationHandler}>Locate me</Button>
        <Button showIcon icon='map' iconColor={Colors.white} style={{
          flex: 1,
          backgroundColor: Colors.primary700
        }} onPress={pickLocationOnMapHandler}>Pick on map</Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  mapPreview: {
    width: '100%',
    height: 200,
    marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.error100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.error500,
    overflow: 'hidden'
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  }
})

/* end-example-doc */
const metadata = {
  title: 'Show Map',
  tags: ['Camera#followZoomLevel', 'UserLocation#onPress'],
  docs: `Shows a map with the user location annotation enabled, and on press of the user location annotation, an alert is shown.
`,
};

LocationPicker.metadata = metadata;