import "./utils/TriggerStyles";

import { View } from "react-native";

import Player from "./components/Player";

import { styles } from "./utils/Css";

function App()
{
  return (
    <View style={styles.container}>
		  <Player/>
    </View>
  );
}

export default App;