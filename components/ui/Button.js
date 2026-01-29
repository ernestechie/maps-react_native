import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/styles';

function Button({ children, onPress, style, iconColor, icon, iconSize, showIcon = false, isLoading }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed, isLoading && style.buttonLoading, style]}
      onPress={onPress}
      disabled={isLoading}
    >
      <View style={styles.buttonContainer}> 
        {showIcon && <Ionicons name={icon} size={iconSize || 20} color={iconColor} />}
        <Text style={styles.buttonText}>{children}</Text>
      </View>
    </Pressable>
  );
}

export default Button;

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    padding: 14,
    backgroundColor: Colors.primary500,
    elevation: 1,
    shadowColor: Colors.gray700,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonLoading: {
    backgroundColor: Colors.error100,
    color: '#bbb',
  }
});
