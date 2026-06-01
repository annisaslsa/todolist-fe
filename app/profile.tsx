import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

import BottomNav from "../src/components/BottomNav";

export default function Profile() {

  const [user, setUser] =
    useState<any>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser =
    async () => {

      const data =
        await AsyncStorage.getItem(
          "user"
        );

      if (data) {
        setUser(
          JSON.parse(data)
        );
      }

    };

  const logout =
    async () => {

      await AsyncStorage.removeItem(
        "token"
      );

      await AsyncStorage.removeItem(
        "user"
      );

      router.replace(
        "/login"
      );

    };

  return (
    <View style={styles.container}>

      <Image
        source={{
          uri:
            "https://i.pravatar.cc/300",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        {user?.name}
      </Text>

      <Text style={styles.email}>
        {user?.email}
      </Text>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
      >
        <Text
          style={
            styles.logoutText
          }
        >
          Logout
        </Text>
      </TouchableOpacity>

      <BottomNav />

    </View>
  );
}

const styles =
  StyleSheet.create({

    container:{
      flex:1,
      backgroundColor:"#F5F7FB",
      alignItems:"center",
      paddingTop:80,
    },

    avatar:{
      width:120,
      height:120,
      borderRadius:60,
    },

    name:{
      fontSize:28,
      fontWeight:"bold",
      marginTop:20,
    },

    email:{
      color:"#64748B",
      marginTop:10,
    },

    logoutBtn:{
      backgroundColor:"#EF4444",
      width:"80%",
      padding:15,
      borderRadius:15,
      alignItems:"center",
      marginTop:40,
    },

    logoutText:{
      color:"#fff",
      fontWeight:"bold",
    },

  });