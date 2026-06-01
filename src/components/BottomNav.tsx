import {
  View,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

import {
  router,
  usePathname,
} from "expo-router";

export default function BottomNav() {

  const pathname =
    usePathname();

  return (
    <View style={styles.container}>

      <TouchableOpacity
        onPress={() =>
          router.replace(
            "/dashboard"
          )
        }
      >
        <Ionicons
          name="home"
          size={28}
          color={
            pathname ===
            "/dashboard"
              ? "#2563EB"
              : "#64748B"
          }
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          router.replace(
            "/tasks"
          )
        }
      >
        <Ionicons
          name="checkbox"
          size={28}
          color={
            pathname ===
            "/tasks"
              ? "#2563EB"
              : "#64748B"
          }
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          router.replace(
            "/profile"
          )
        }
      >
        <Ionicons
          name="person"
          size={28}
          color={
            pathname ===
            "/profile"
              ? "#2563EB"
              : "#64748B"
          }
        />
      </TouchableOpacity>

    </View>
  );
}

const styles =
StyleSheet.create({
  container:{
    position:"absolute",
    bottom:0,
    left:0,
    right:0,

    flexDirection:"row",

    justifyContent:
      "space-around",

    paddingVertical:15,

    backgroundColor:"#fff",

    borderTopWidth:1,

    borderTopColor:"#E2E8F0",
  }
});