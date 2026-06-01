import React, { useState } from "react";

import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { registerUser } from "../src/services/authService";

export default function Register() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister =
  async () => {

    try {

      await registerUser(
        name,
        email,
        password
      );

      alert(
        "Register berhasil"
      );

      router.replace(
        "/login"
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error.message
      );

    }

  };
  
  return (
    <SafeAreaView
      style={styles.container}
    >

      <View style={styles.header}>
        <TouchableOpacity
        onPress={() =>
      router.replace("/login")
  }
    >
    <Text style={styles.backText}>
    ← Kembali ke Login
    </Text>
</TouchableOpacity>

        <Text style={styles.logo}>
          StudyPlan
        </Text>

        <Text
          style={styles.subtitle}
        >
          Create your account
        </Text>
      </View>

      <View style={styles.card}>

        <TextInput
          placeholder="Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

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
          onPress={
            handleRegister
          }
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Register
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.push(
              "/login"
            )
          }
        >
          <Text
            style={
              styles.loginText
            }
          >
            Sudah punya akun?
            {" "}
            Login
          </Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        "#b3cafa",
      justifyContent:
        "center",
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

    backText:{
    color:"#fff",
     fontSize:16,
    marginBottom:20,
    left: 30,
    
    },
    card: {
      backgroundColor:
        "#fff",
      padding: 25,
      borderRadius: 25,
    },

    input: {
      borderWidth: 1,
      borderColor:
        "#E2E8F0",
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
    },

    button: {
      backgroundColor:
        "#435987",
      padding: 15,
      borderRadius: 15,
      alignItems:
        "center",
    },

    buttonText: {
      color: "#fff",
      fontWeight: "bold",
    },

    loginText: {
      marginTop: 20,
      textAlign: "center",
      color: "#7291d2",
      fontWeight: "600",
    },

  });