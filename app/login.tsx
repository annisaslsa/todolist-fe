import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { loginUser } from "../src/services/authService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const result = await loginUser(email, password);

      if (result.token) {
        await AsyncStorage.setItem(
          "token",
          result.token
        );

        await AsyncStorage.setItem(
          "user",
          JSON.stringify(result.user)
        );

        router.replace("/dashboard");
      } else {
        alert("Login gagal");
      }
    } catch (error) {
      alert("Login gagal");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>
          StudyPlan
        </Text>

        <Text style={styles.subtitle}>
          Organize your study schedule
        </Text>
      </View>

      <View style={styles.card}>
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            Login
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.push("/register")
          }
        >
          <Text style={styles.register}>
            Belum punya akun? Register
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b3cafa",
    justifyContent: "center",
    padding: 20,
  },

  header: {
    marginBottom: 30,
  },

  logo: {
    fontSize: 40,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#fff",
    textAlign: "center",
    marginTop: 10,
  },

  card: {
    backgroundColor: "#ede7e7",
    padding: 25,
    borderRadius: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: "#6d7072",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#435987",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  register: {
    marginTop: 20,
    textAlign: "center",
    color: "#7291d2",
  },
});