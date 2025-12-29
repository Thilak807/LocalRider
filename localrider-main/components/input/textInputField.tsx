
import React from 'react';
import { View, TextInput, StyleSheet, TextInput as RNTextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  icon?: string;
  placeholder: string;
  value: string;
  onChange: (t: string) => void;
  secure?: boolean;
  disabled?: boolean;
}

const TextInputField = React.forwardRef<RNTextInput, Props>(
  ({ icon, placeholder, value, onChange, secure, disabled }, ref) => {
    return (
      <View style={styles.container}>
        {icon && (
          <View style={styles.iconContainer}>
            <Ionicons name={icon as any} size={20} color="#666" />
          </View>
        )}

        <TextInput
          ref={ref}
          style={[styles.input, disabled && { backgroundColor: '#eee' }]}
          placeholder={placeholder}
          placeholderTextColor="#ccc"
          value={value}
          secureTextEntry={secure}
          onChangeText={onChange}
          editable={!disabled}
        />
      </View>
    );
  }
);

export default TextInputField;

const styles = StyleSheet.create({
  container: { marginVertical: 10, justifyContent: "center", alignContent: "center" },
  icon: { position: 'absolute', top: 18, left: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingLeft: 40,
    paddingVertical: 12,
    borderRadius: 10
  },
  iconContainer: {
    position: 'absolute',
    left: 10,
    height: '100%',
    justifyContent: 'center',
  }
});
