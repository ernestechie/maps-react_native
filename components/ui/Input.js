import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors } from '../../constants/styles';

function Input({
  label,
  keyboardType,
  secure,
  onUpdateValue,
  value,
  isInvalid,
  ...rest
}) {

  return (
    <View style={styles.inputContainer}>
      <Text style={[styles.label, isInvalid && styles.labelInvalid]}>
        {label}
      </Text>
      <TextInput
        style={[styles.input, isInvalid && styles.inputInvalid]}
        autoCapitalize="none"
        keyboardType={keyboardType}
        secureTextEntry={secure}
        onChangeText={onUpdateValue}
        value={value}
        {...rest}
      />
    </View>
  );
}

export default Input;

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 8,
  },
  label: {
    color: Colors.gray700,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  labelInvalid: {
    color: Colors.error500,
  },
  input: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    backgroundColor: Colors.primary50,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 2,
    borderColor: Colors.primary100,
  },
  inputInvalid: {
    borderWidth: 2,
    borderColor: Colors.error500,
    backgroundColor: Colors.error100,
  },
});
