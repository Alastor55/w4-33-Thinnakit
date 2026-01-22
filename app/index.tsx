import { View, Text, TextInput, Touchable, TouchableOpacity, StyleSheet } from "react-native";
import AsynStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function Home() {
    const [text, setText] = useState("")
    const [fruit, setFruit] = useState("")

    useEffect(() => {
        loadFruit()
    }, [])

    async function saveFruit() {
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    async function loadFruit() {
        const data = await AsyncStorage.getItem("fruit")
        if (data != "") {
            setFruit(data!.toString())
        }
    }

    async function removeFruit() {
        await AsyncStorage.removeItem("furit")
        setFruit("")
    }
    return (
        <View style={myStyles.container}>
            <View style={myStyles.card}>
                <Text style={myStyles.title}>
                    Fruit : {fruit || ""}
                </Text>

                <TextInput
                    style={myStyles.input}
                    value={text}
                    onChangeText={setText}
                    placeholder="กรอกชื่อผลไม้"
                />

                <View style={myStyles.buttonRow}>
                    <TouchableOpacity style={myStyles.saveButton} onPress={saveFruit}>
                        <Text style={myStyles.buttonText}>บันทึก</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={myStyles.deleteButton} onPress={removeFruit}>
                        <Text style={myStyles.buttonText}>ลบ</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )

}

const myStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "skyblue",
  },

  card: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,

    // Shadow (Android)
    elevation: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#F5F5F5",
    marginBottom: 10,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  saveButton: {
    backgroundColor: "#07D932",
    paddingVertical: 10,
    flex: 1,
    borderRadius: 8,
    marginRight: 5,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    flex: 1,
    borderRadius: 8,
    marginLeft: 5,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
