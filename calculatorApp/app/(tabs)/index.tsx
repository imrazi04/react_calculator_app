import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [value, setValue] = useState("");

  const handlePress = (val: string) => {
    if (val === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Error");
      }
    } else if (val === "C") {
      setValue("");
    } else {
      setValue(value + val);
    }
  };

  const Button: React.FC<{ title: string }> = ({ title }) => (
    <TouchableOpacity style={styles.button} onPress={() => handlePress(title)}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{value}</Text>

      <View style={styles.row}>
        <Button title="7" />
        <Button title="8" />
        <Button title="9" />
        <Button title="/" />
      </View>

      <View style={styles.row}>
        <Button title="4" />
        <Button title="5" />
        <Button title="6" />
        <Button title="*" />
      </View>

      <View style={styles.row}>
        <Button title="1" />
        <Button title="2" />
        <Button title="3" />
        <Button title="-" />
      </View>

      <View style={styles.row}>
        <Button title="0" />
        <Button title="C" />
        <Button title="=" />
        <Button title="+" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    justifyContent: "center",
  },
  display: {
    color: "white",
    fontSize: 40,
    textAlign: "right",
    margin: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  button: {
    backgroundColor: "#333",
    padding: 20,
    margin: 10,
    width: 70,
    alignItems: "center",
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
  },
});
