import React, { useState } from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";


import {
  router,
  useLocalSearchParams
} from "expo-router";

export default function TaskForm() {

  const params =
    useLocalSearchParams();

  const taskId =
  params.id
    ? String(params.id)
    : null;

  const [title, setTitle] =
  useState(
    (params.title as string) || ""
  );

const [description, setDescription] =
  useState(
    (params.description as string) || ""
  );

const [priority, setPriority] =
  useState(
    (params.priority as string) ||
      "Medium"
  );

const [dueDate, setDueDate] =
  useState(
    (params.dueDate as string) || ""
  );
  
  const saveTask = async () => {
  try {

    if (!title.trim()) {
      alert("Title wajib diisi");
      return;
    }

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    const url =
      taskId
        ? `http://172.20.10.7:3000/api/tasks/${taskId}`
        : "http://172.20.10.7:3000/api/tasks";

    const method =
      taskId
        ? "PUT"
        : "POST";

    const response =
      await fetch(
        url,
        {
          method,

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            title,
            description,
            priority,
            dueDate,
            completed: false,
          }),
        }
      );

    if (!response.ok) {
      throw new Error(
        "Gagal menyimpan task"
      );
    }

    alert(
      taskId
        ? "Task berhasil diupdate"
        : "Task berhasil ditambahkan"
    );

    router.replace(
      "/tasks"
    );

  } catch (error) {

    console.log(error);

    alert(
      "Terjadi kesalahan"
    );

  }
};
    
  

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

        <TouchableOpacity
 onPress={() =>
  router.replace("/tasks")
 }
>
 <Text style={styles.backBtn}>
  ← Kembali
 </Text>
</TouchableOpacity>
      <Text style={styles.heading}>
      {taskId
      ? "Edit Task"
      : "Add New Task"}
      </Text>

      <Text style={styles.label}>
        Title
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan judul task"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>
        Description
      </Text>

      <TextInput
        style={[
          styles.input,
          styles.textArea,
        ]}
        multiline
        placeholder="Masukkan deskripsi"
        value={description}
        onChangeText={
          setDescription
        }
      />

      <Text style={styles.label}>
        Priority
      </Text>

      <View
        style={styles.priorityContainer}
      >
        <TouchableOpacity
          style={[
            styles.priorityBtn,

            priority === "Low" &&
              styles.lowActive,
          ]}
          onPress={() =>
            setPriority("Low")
          }
        >
          <Text>
            Low
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.priorityBtn,

            priority ===
              "Medium" &&
              styles.mediumActive,
          ]}
          onPress={() =>
            setPriority(
              "Medium"
            )
          }
        >
          <Text>
            Medium
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.priorityBtn,

            priority ===
              "High" &&
              styles.highActive,
          ]}
          onPress={() =>
            setPriority("High")
          }
        >
          <Text>
            High
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>
        Due Date
      </Text>

      <TextInput
        placeholder="YYYY-MM-DD"
        style={styles.input}
        value={dueDate}
        onChangeText={setDueDate}
      />

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={saveTask}
      >
        <Text
  style={styles.saveText}
>
  {taskId
    ? "Update Task"
    : "Save Task"}
</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F5F7FB",
      padding: 20,
    },

    heading: {
      fontSize: 28,
      fontWeight: "bold",
      marginTop: 20,
      marginBottom: 30,
      color: "#0F172A",
    },

    label: {
      fontSize: 15,
      fontWeight: "600",
      marginBottom: 8,
      color: "#334155",
    },

    input: {
      backgroundColor:
        "#FFFFFF",

      padding: 15,

      borderRadius: 15,

      marginBottom: 20,
    },

    textArea: {
      height: 120,
      textAlignVertical:
        "top",
    },

    priorityContainer: {
      flexDirection: "row",

      justifyContent:
        "space-between",

      marginBottom: 20,
    },

    priorityBtn: {
      backgroundColor:
        "#FFFFFF",

      paddingVertical: 12,

      paddingHorizontal: 22,

      borderRadius: 12,
    },

    lowActive: {
      backgroundColor:
        "#DCFCE7",
    },
    backBtn:{
  color:"#2563EB",
  fontSize:16,
  fontWeight:"600",
  marginTop:15,
  marginBottom:15,
},

    mediumActive: {
      backgroundColor:
        "#FEF3C7",
    },

    highActive: {
      backgroundColor:
        "#FEE2E2",
    },

    saveBtn: {
      backgroundColor:
        "#4476e3",

      padding: 18,

      borderRadius: 15,

      alignItems: "center",

      marginTop: 10,
    },

    saveText: {
      color: "#FFFFFF",

      fontSize: 16,

      fontWeight: "bold",
    },
  });