import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    if (token) {

      router.replace(
        "/dashboard"
      );

    } else {

      router.replace(
        "/login"
      );

    }

  };

  return null;
}