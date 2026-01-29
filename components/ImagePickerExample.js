import { launchCameraAsync, launchImageLibraryAsync, PermissionStatus, requestMediaLibraryPermissionsAsync, useCameraPermissions } from 'expo-image-picker';
import { useCallback, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import Button from '../components/ui/Button';
import { Colors } from '../constants/styles';

export default function ImagePickerExample() {
  const [image, setImage] = useState(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions()

  const imagePreview = useCallback(() => {
    if (image && typeof image === 'string') {
      return <Image source={{ uri: image }} style={styles.image} />
    } 

    return <Text style={styles.fallbackText}>No image added yet.</Text>
  },[image])

  async function verifyPermissions () {
    console.log("cameraPermission", cameraPermission)

    if (!cameraPermission || cameraPermission.status === PermissionStatus.UNDETERMINED) {
     const result = await requestCameraPermission()

     return result.granted
    }
    else if (cameraPermission.status === PermissionStatus.DENIED) {
      Alert.alert('Permission required', 'Permission to access the camera is required.');
      return false
    }
    else if (cameraPermission.status === PermissionStatus.GRANTED) {
      return true
    } else return false
  }

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library.
    // Manually request permissions for videos on iOS when `allowsEditing` is set to `false`
    // and `videoExportPreset` is `'Passthrough'` (the default), ideally before launching the picker
    // so the app users aren't surprised by a system dialog after picking a video.
    // See "Invoke permissions for videos" sub section for more details.
    const permissionResult = await requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Permission to access the media library is required.');
      return;
    }

    let result = await launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log('pickImage -> ', result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // 
  const openCamera = async () => {
    const isPermitted = await verifyPermissions()

    console.log("isPermitted", isPermitted)

    if(!isPermitted) return 

    try {
      let result = await launchCameraAsync({
        mediaTypes: ['images', 'videos'],
        allowsEditing: true,
        aspect: [16, 9],
        quality: 1,
      });
  
      console.log('openCamera -> ', result);
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
      
    } catch (error) {
      console.error('error -> ', error);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {/* <Button title="Select image" onPress={pickImage} /> */}
        {imagePreview()}
      </View>
      <View style={{
        flexDirection: 'row',
        gap: 16,
        marginTop: 10,
        marginBottom: 32,
      }}>
        <Button onPress={pickImage} showIcon icon='images' iconColor={Colors.white} style={{
          backgroundColor: Colors.accent500
        }}>
          Select image
        </Button>
        <Button onPress={openCamera} showIcon icon='camera' iconColor={Colors.white}>
          Take a picture
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: "100%",
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary50,
    marginVertical: 10,
    borderRadius: 10
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fallbackText: {
    fontSize: 16,
    padding: 20,
  }
});
