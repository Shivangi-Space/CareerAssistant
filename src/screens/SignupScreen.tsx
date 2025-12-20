import React, { useState } from 'react';
// React se component banane ke liye import.
// useState hook state manage ke liye.

import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
// React Native se UI components: View (container), TextInput (inputs),
// Button (button), StyleSheet (styles define karne ke liye), Alert (popup alerts).

const BASE_URL = 'http://10.0.2.2:8080';
// Android emulator se local Ktor server ko access karne ke liye special host 10.0.2.2 use hota hai.
// 8080 Ktor ka default port hai.

const SignupScreen: React.FC = () => {
  // React.FC: TypeScript ke liye functional component type.

  const [email, setEmail] = useState<string>('');
  // email: current email value store karega.
  // setEmail: email ko update karne ka function.
  // initial value '' (empty string).

  const [password, setPassword] = useState<string>('');
  // password ke liye state.

  const [name, setName] = useState<string>('');
  // name ke liye state.

  const [loading, setLoading] = useState<boolean>(false);
  // loading: API call chal rahi hai ya nahi. Button text/disable handle karne ke liye.

  const onSignup = async () => {
    // onSignup: signup button pe click hone par call hoga.
    if (!email || !password || !name) {
      // Simple validation: koi field empty hai to error.
      Alert.alert('Error', 'Please enter name, email, and password');
      return;
    }

    try {
      setLoading(true);
      // API call start hone se pehle loading true.

      const response = await fetch(`${BASE_URL}/auth/signup`, {
        // fetch: network request.
        // URL = http://10.0.2.2:8080/auth/signup

        method: 'POST',
        // HTTP method POST.

        headers: {
          'Content-Type': 'application/json',
        },
        // Header: body JSON me bhej rahe hain.

        body: JSON.stringify({ email, password, name }),
        // body: email, password, name ko JSON string me convert karke bhej rahe hain.
      });

      if (response.ok) {
        // response.ok: status code 200-299 ke beech.
        const data = await response.json();
        // Response body ko JSON me parse kar rahe hain.

        Alert.alert('Success', data.message || 'Signup successful');
        // Server se aya message dikhate hain.

        // TODO: Optionally yahan navigate to LoginScreen
      } else {
        const errorData = await response.json();
        // Agar status ok nahi tha to error response parse karo.

        Alert.alert('Error', errorData.message || 'Signup failed');
        // Server ka error message dikhao, nahi to default.
      }
    } catch (error) {
      // Agar network error ya koi exception aaya.
      console.error(error);
      Alert.alert('Error', 'Network error');
    } finally {
      // try/catch ke baad hamesha chalega.
      setLoading(false);
      // Loading false karte hain.
    }
  };

  return (
    <View style={styles.container}>
      {/* View: Main container jisme saare inputs aur button hai */}

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      {/* TextInput:
          placeholder: grey hint text jab field empty ho.
          value: current state value.
          onChangeText: jab bhi user type kare, new text state me set ho.
          style: styling apply. */}

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        // keyboardType: email input ke liye optimized keyboard (Android/iOS)
        autoCapitalize="none"
        // Email me auto capitalization nahi chahiye.
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
        // secureTextEntry: password dots dikhe, actual characters hide ho jaye.
      />

      <Button
        title={loading ? 'Signing up...' : 'Sign Up'}
        onPress={onSignup}
        // onPress: button tap hone par onSignup function call.
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // StyleSheet.create: object ko optimized styles me convert karta hai.
  container: {
    padding: 20,
    // IAS: container ke andar 20 dp padding (sides se gap).
  },
  input: {
    borderWidth: 1,
    // 1 dp border
    marginBottom: 10,
    // Inputs ke beech me vertical gap
    padding: 8,
    // Input ke andar text ke around space
    borderRadius: 4,
    // Corners thode rounded
  },
});

export default SignupScreen;
// Component ko export kar rahe hain taaki App.tsx ya navigation me use kar sake.
