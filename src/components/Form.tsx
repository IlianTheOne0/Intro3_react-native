import { useState } from "react";

import { View, Text, TextInput, Pressable, Alert } from "react-native";

import { styles } from "../utils/Css";

function Form({ setter })
{
	const [name, setName] = useState("");
	const [artist, setArtist] = useState("");
	const [image, setImage] = useState("");

	const submitHandler = () =>
	{
		if (name === "" || artist === "" || image === "") { Alert.alert("Error", "Please fill in all fields"); return; }
		setter({ name, artist, image });

		setName("");
		setArtist("");
		setImage("");
	}

	return (
		<View style={styles.films_formContainer}>
			<View style={styles.films_inputContainer}>
				<Text style={styles.text}>Name:</Text>
				<TextInput style={styles.films_input_input} value={name} onChangeText={setName}/>
			</View>

			<View style={styles.films_inputContainer}>
				<Text style={styles.text}>Artist:</Text>
				<TextInput style={styles.films_input_input} value={artist} onChangeText={setArtist}/>
			</View>

			<View style={styles.films_inputContainer}>
				<Text style={styles.text}>Image url:</Text>
				<TextInput style={styles.films_input_input} value={image} onChangeText={setImage}/>
			</View>

			<Pressable onPress={submitHandler} style={styles.films_form_submitButton}>
				<Text>Add Song</Text>
			</Pressable>
		</View>
	)
}

export default Form;