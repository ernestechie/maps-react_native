# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a React Native mobile app built with Expo that allows users to save and manage favorite places with photos and location data. The app uses:
- **Expo** (~54.0.32) for React Native development
- **React Navigation** for stack-based navigation
- **@rnmapbox/maps** for map functionality (requires Mapbox access token)
- **expo-location** for geolocation features
- **expo-image-picker** and **expo-camera** for photo capture

## Development Commands

### Running the App
```bash
npm start          # Start Expo development server
npm run android    # Run on Android device/emulator (requires Android setup)
npm run ios        # Run on iOS device/simulator (requires macOS)
npm run web        # Run in web browser
```

### Native Builds
The app includes native Android and iOS directories with pre-configured build files. After modifying native dependencies:
- **Android**: Run `./android/gradlew` commands from the android directory
- **iOS**: Run `pod install` in the ios directory after dependency changes

### Important Notes
- This project uses **Expo with development client** (expo-dev-client), not Expo Go
- Native builds are required due to `@rnmapbox/maps` dependency
- The app has been configured for the new React Native architecture (`"newArchEnabled": true` in app.json)

## Architecture

### Navigation Structure
The app uses a simple two-screen stack navigation:
1. **AllPlaces** (Home) - Lists all saved places with an "add" button in the header
2. **AddPlace** - Form for creating a new place with image, location, and title
3. **MapScreen** - Placeholder screen (not yet connected to navigation)

Navigation is configured in `App.js` with React Navigation's native stack navigator.

### Component Organization
```
components/
├── Places/             # Domain-specific components
│   ├── PlaceForm.js       # Main form for adding places (orchestrates Input, ImagePicker, LocationPicker)
│   ├── PlacesList.js      # FlatList wrapper for displaying places
│   ├── PlaceItem.js       # Individual place card
│   └── LocationPicker.js  # Mapbox map with geolocation features
├── ui/                 # Reusable UI components
│   ├── Button.js          # Custom pressable button with icon support
│   ├── IconButton.js      # Icon-only button (used in navigation header)
│   ├── Input.js           # Styled TextInput with label and validation states
│   └── FlatButton.js
└── ImagePickerExample.js  # Image picker with camera and gallery support
```

### Data Model
`models/place.js` defines the `Place` class:
- `id`: Random number (temporary - not persisted)
- `title`: String
- `imageUri`: Local URI from image picker
- `address`: String description
- `location`: Object with `{ lat, lng }` coordinates

**Note**: Currently, places are hardcoded in `AllPlaces.js` and not persisted. Future implementations should add database storage (SQLite or AsyncStorage).

### Styling Approach
- All colors are centralized in `constants/styles.js` as the `Colors` object
- Styles use React Native's `StyleSheet.create()`
- Common pattern: inline style overrides passed via `style` prop, merged with base styles

### Permission Handling
Both `ImagePickerExample.js` and `LocationPicker.js` implement similar permission verification patterns:
1. Check current permission status using Expo hooks (`useCameraPermissions`, `useForegroundPermissions`)
2. Request if undetermined
3. Show alert and return false if denied
4. Proceed if granted

## Key Implementation Details

### Mapbox Integration
- Access token is hardcoded in `LocationPicker.js` (line 9) - **this should be moved to environment variables**
- Token is set via `Mapbox.setAccessToken()` in a `useEffect` hook
- The map uses Mapbox Streets v11 style
- Camera is configured to follow user location with zoom level 8
- Includes `UserLocation` component for displaying user's current position
- "Pick on map" button handler is not yet implemented (`pickLocationOnMapHandler`)

### Location Features
- Uses `expo-location` with `getCurrentPositionAsync` at highest accuracy
- Location state stores `{ lat, lng }` but is not yet connected to place creation
- Map preview is always visible in `PlaceForm`, regardless of whether location has been obtained

### Image Picker
- Supports both camera capture and gallery selection
- Uses `launchCameraAsync` and `launchImageLibraryAsync` from `expo-image-picker`
- Configured with 16:9 aspect ratio for camera, 4:3 for gallery
- Image preview shows selected image or fallback text
- Captured image URI is stored in component state but not yet passed to parent form

### Permissions Configuration
Required permissions are declared in `app.json`:
- Camera access (via `expo-image-picker` plugin)
- Photo library access (via `expo-image-picker` plugin)
- Location access (via plugin configuration)
- `android.permission.RECORD_AUDIO` (Android)

## Current State & Limitations

### Not Yet Implemented
1. **Data persistence**: Places are not saved to a database or storage
2. **Form submission**: `PlaceForm` collects data but has no save handler
3. **Place details**: `PlaceDetails.js` screen exists but is not connected to navigation
4. **Map screen navigation**: `MapScreen.js` exists but is not in the navigation stack
5. **Location selection on map**: The "Pick on map" button in `LocationPicker` does nothing
6. **Image and location data flow**: Child components (`ImagePickerExample`, `LocationPicker`) manage their own state without lifting it to `PlaceForm`

### Code Quality Issues
1. Mapbox access token should be in environment variables, not hardcoded
2. Place IDs use `Math.random()` which can cause collisions - should use UUIDs or database-generated IDs
3. Multiple `console.log` statements should be removed for production
4. Location state is initialized with `{ lat: 0, lng: 9 }` which is in the Gulf of Guinea - should be null or undefined until obtained

## Development Workflow

When making changes:
1. **State management**: Child components currently manage their own state. To make the form functional, state should be lifted to `PlaceForm` or managed with Context/Redux
2. **Navigation**: Use `navigation.navigate('ScreenName', { params })` to pass data between screens
3. **Testing on devices**: Use `npm run android` or `npm run ios` since Expo Go doesn't support custom native modules like Mapbox
4. **Permissions**: Always test permission flows on physical devices as simulators behave differently
