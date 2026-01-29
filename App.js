import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IconButton from './components/ui/IconButton';

import { Colors } from './constants/styles';

import AddPlace from './screens/AddPlace';
import AllPlaces from './screens/AllPlaces';
import MapScreen from './screens/MapScreen';

const Stack = createNativeStackNavigator()

export default function App() {

  return (
    <>
      <StatusBar style='light' />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{
          headerTintColor: Colors.white,
          headerStyle: {
            backgroundColor: Colors.primary800,
            backgroundTintColor: Colors.gray700,
          }
        }}>
          <Stack.Screen name='Home' component={AllPlaces} options={({ navigation }) => ({
            title: "Your favourite places",
            headerRight: ({ tintColor }) => {
              return <IconButton 
               icon='add' 
               size={24} 
               color={tintColor} 
               onPress={() => {
                 navigation.navigate('AddPlace')
               }
             } 
            />
            }
          })} />
          <Stack.Screen name='AddPlace' component={AddPlace} options={{
            title: "Add a new place",
          }} />
          <Stack.Screen name='MapScreen' component={MapScreen} options={{
            title: "Pick a new location from map",
          }} />
        </Stack.Navigator>
      </NavigationContainer>
      </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
