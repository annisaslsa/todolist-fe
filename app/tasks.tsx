import React, {
  useEffect,
  useState,
} from "react";

import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

import BottomNav from "../src/components/BottomNav";

export default function Tasks() {

const [tasks, setTasks] =
useState<any[]>([]);

const [search, setSearch] =
useState("");

useEffect(() => {
loadTasks();
}, []);

const loadTasks = async () => {


try {

  const token =
    await AsyncStorage.getItem(
      "token"
    );

  const response =
    await fetch(
      "http://172.20.10.7:3000/api/tasks",
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  const data =
    await response.json();

  setTasks(data);

} catch (error) {

  console.log(error);

}

};

const completeTask =
async (id: number) => {

  alert(
    "Complete "
  );


  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    await fetch(
      `http://172.20.10.7:3000/api/tasks/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          completed: true,
        }),
      }
    );

    loadTasks();
    

  } catch (error) {

    console.log(error);

  }

};


const deleteTask =
async (id: number) => {


  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    await fetch(
      `http://172.20.10.7:3000/api/tasks/${id}`,
      {
        method: "DELETE",

        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

    loadTasks();

  } catch (error) {

    console.log(error);

  }

};


const filteredTasks =
tasks.filter(
(task) =>
task.title
?.toLowerCase()
.includes(
search.toLowerCase()
)
);

return (


<View style={styles.container}>

  <Text style={styles.title}>
    My Tasks
  </Text>

  <TextInput
    placeholder="Search task..."
    value={search}
    onChangeText={setSearch}
    style={styles.search}
  />

  <FlatList
    data={filteredTasks}
    keyExtractor={(item) =>
      item.id.toString()
    }
    contentContainerStyle={{
      paddingBottom: 120,
    }}
    renderItem={({ item }) => (

      <View style={styles.card}>

        <View
          style={styles.cardHeader}
        >

          <Text
            style={
              styles.taskTitle
            }
          >
            {item.title}
          </Text>

          <Text
            style={{
              color:
                item.priority ===
                "High"
                  ? "#EF4444"
                  : item.priority ===
                    "Medium"
                  ? "#F59E0B"
                  : "#22C55E",

              fontWeight:
                "bold",
            }}
          >
            {item.priority}
          </Text>

        </View>

        <Text
          style={
            styles.description
          }
        >
          {item.description}
        </Text>

        


        <Text
          style={
            styles.status
          }
        >
          Status :
          {" "}
          {item.completed
            ? "✅ Completed"
            : "⏳ Pending"}
        </Text>

        <View
          style={
            styles.actionRow
          }
        >
          <TouchableOpacity
  onPress={() =>
    router.push({
      pathname: "/task-form",
      params: {
        id: item.id,
        title: item.title,
        description:
          item.description || "",
        priority:
          item.priority || "Medium",
        dueDate:
          item.dueDate || "",
      },
    })
  }
>
  <Text
    style={{
      color: "#2563EB",
      fontWeight: "600",
    }}
  >
    Edit
  </Text>
</TouchableOpacity>

          {!item.completed && (
            <TouchableOpacity
              onPress={() =>
                completeTask(
                  item.id
                )
              }
            >
              <Text
                style={{
                  color:
                    "#22C55E",
                }}
              >
                Complete
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={() =>
              deleteTask(
                item.id
              )
            }
          >
            <Text
              style={{
                color:
                  "#EF4444",
              }}
            >
              Delete
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    )}
  />

  <TouchableOpacity
    style={styles.fab}
    onPress={() =>
      router.push(
        "/task-form"
      )
    }
  >
    <Text
      style={styles.fabText}
    >
      +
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
padding:20,
},

title:{
fontSize:28,
fontWeight:"bold",
marginTop:20,
marginBottom:20,
},

search:{
backgroundColor:"#fff",
padding:15,
borderRadius:15,
marginBottom:20,
},

card:{
backgroundColor:"#fff",
padding:15,
borderRadius:20,
marginBottom:15,
},

cardHeader:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

taskTitle:{
fontSize:18,
fontWeight:"bold",
},

description:{
color:"#64748B",
marginTop:8,
},

priority:{
marginTop:10,
color:"#2563EB",
},

status:{
marginTop:10,
fontWeight:"600",
},

actionRow:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:15,
},

fab:{
position:"absolute",
right:20,
bottom:90,

width:60,
height:60,

borderRadius:30,

backgroundColor:"#4d7ada",

justifyContent:"center",
alignItems:"center",


},

fabText:{
color:"#fff",
fontSize:40,
width:60,
height:60,
left:16,
},

});
