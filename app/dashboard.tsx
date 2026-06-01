import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import BottomNav from "../src/components/BottomNav";

export default function Dashboard() {
  const [user, setUser] =
    useState<any>(null);

  const [tasks, setTasks] =
    useState<any[]>([]);

  useEffect(() => {
    loadUser();
    loadTasks();
  }, []);

  const loadUser = async () => {
    const data =
      await AsyncStorage.getItem(
        "user"
      );

    if (data) {
      setUser(JSON.parse(data));
    }
  };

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
              Authorization: `Bearer ${token}`,
            },
          }
        );

      const result =
        await response.json();

      setTasks(result);
    } catch (error) {
      console.log(error);
    }
  };

  const completed =
    tasks.filter(
      (t) => t.completed
    ).length;

  const pending =
    tasks.filter(
      (t) => !t.completed
    ).length;

  const high =
    tasks.filter(
      (t) => t.priority === "High"
    ).length;

  const medium =
    tasks.filter(
      (t) => t.priority === "Medium"
    ).length;

  const low =
    tasks.filter(
      (t) => t.priority === "Low"
    ).length;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
      >
        <Text
          style={styles.greeting}
        >
          Welcome Back 👋
        </Text>

        <Text style={styles.name}>
          {user?.name}
        </Text>

        {/* STATISTIC */}

        <View style={styles.row}>
          <View style={styles.card}>
            <Text
              style={styles.cardTitle}
            >
              Pending
            </Text>

            <Text
              style={styles.cardNumber}
            >
              {pending}
            </Text>
          </View>

          <View style={styles.card}>
            <Text
              style={styles.cardTitle}
            >
              Completed
            </Text>

            <Text
              style={styles.cardNumber}
            >
              {completed}
            </Text>
          </View>
        </View>

        {/* PRIORITY */}

        <Text
          style={styles.section}
        >
          Task Priority
        </Text>

        <View
          style={styles.priorityBox}
        >
          <View
            style={styles.priorityRow}
          >
            <Text>
              🔴 High
            </Text>

            <Text>
              {high}
            </Text>
          </View>

          <View
            style={styles.priorityRow}
          >
            <Text>
              🟡 Medium
            </Text>

            <Text>
              {medium}
            </Text>
          </View>

          <View
            style={styles.priorityRow}
          >
            <Text>
              🟢 Low
            </Text>

            <Text>
              {low}
            </Text>
          </View>
        </View>

        {/* URGENT TASKS */}

        <Text
          style={styles.section}
        >
          Urgent Tasks
        </Text>

        {tasks
          .filter(
            (t) => !t.completed
          )
          .slice(0, 5)
          .map((item) => (
            <View
              key={item.id}
              style={styles.taskCard}
            >
              <Text
                style={
                  styles.taskTitle
                }
              >
                {item.title}
              </Text>

              <Text
                style={
                  styles.taskPriority
                }
              >
                {item.priority}
              </Text>

              <Text
                style={
                  styles.taskDesc
                }
              >
                {item.description}
              </Text>
            </View>
          ))}
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F5F7FB",
      padding: 20,
      paddingBottom: 100,
    },

    greeting: {
      marginTop: 20,
      color: "#64748B",
      fontSize: 16,
    },

    name: {
      fontSize: 30,
      fontWeight: "bold",
      marginBottom: 25,
      color: "#0F172A",
    },

    row: {
      flexDirection: "row",
      justifyContent:
        "space-between",
    },

    card: {
      backgroundColor:
        "#2563EB",
      width: "48%",
      borderRadius: 20,
      padding: 20,
    },

    cardTitle: {
      color: "#fff",
      fontSize: 14,
    },

    cardNumber: {
      color: "#fff",
      fontSize: 32,
      fontWeight: "bold",
      marginTop: 10,
    },

    section: {
      marginTop: 25,
      marginBottom: 15,
      fontSize: 20,
      fontWeight: "bold",
      color: "#0F172A",
    },

    priorityBox: {
      backgroundColor:
        "#fff",
      padding: 20,
      borderRadius: 20,
    },

    priorityRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",
      marginBottom: 10,
    },

    taskCard: {
      backgroundColor:
        "#fff",
      padding: 15,
      borderRadius: 15,
      marginBottom: 12,
    },

    taskTitle: {
      fontSize: 16,
      fontWeight: "bold",
    },

    taskPriority: {
      color: "#2563EB",
      marginTop: 5,
    },

    taskDesc: {
      color: "#64748B",
      marginTop: 5,
    },
  });