import { useState, useCallback } from "react";

import { View } from "react-native";

import Form from "./Form";
import PlayList from "./PlayList";
import SongModal from "./SongModal";

import { styles } from "../utils/Css"

const mockedSongs = [
    { 
      name: "Symphony No. 5", 
      artist: "Beethoven", 
      image: "https://picsum.photos/seed/beethoven/300/300" 
    },
    { 
      name: "Imagine", 
      artist: "John Lennon", 
      image: "https://picsum.photos/seed/imagine/300/300" 
    },
    { 
      name: "Billie Jean", 
      artist: "Michael Jackson", 
      image: "https://picsum.photos/seed/billie/300/300" 
    },
    { 
      name: "Bohemian Rhapsody", 
      artist: "Queen", 
      image: "https://picsum.photos/seed/queen/300/300" 
    },
    { 
      name: "Hotel California", 
      artist: "Eagles", 
      image: "https://picsum.photos/seed/eagles/300/300" 
    },
    { 
      name: "Like a Rolling Stone", 
      artist: "Bob Dylan", 
      image: "https://picsum.photos/seed/dylan/300/300" 
    },
    { 
      name: "Smells Like Teen Spirit", 
      artist: "Nirvana", 
      image: "https://picsum.photos/seed/nirvana/300/300" 
    },
    { 
      name: "What's Going On", 
      artist: "Marvin Gaye", 
      image: "https://picsum.photos/seed/marvin/300/300" 
    },
    { 
      name: "Respect", 
      artist: "Aretha Franklin", 
      image: "https://picsum.photos/seed/aretha/300/300" 
    },
    { 
      name: "Good Vibrations", 
      artist: "The Beach Boys", 
      image: "https://picsum.photos/seed/beachboys/300/300" 
    },
    { 
      name: "Hey Jude", 
      artist: "The Beatles", 
      image: "https://picsum.photos/seed/beatles/300/300" 
    },
    { 
      name: "Stairway to Heaven", 
      artist: "Led Zeppelin", 
      image: "https://picsum.photos/seed/ledzep/300/300" 
    },
    { 
      name: "I Will Always Love You", 
      artist: "Whitney Houston", 
      image: "https://picsum.photos/seed/whitney/300/300" 
    },
    { 
      name: "Purple Rain", 
      artist: "Prince", 
      image: "https://picsum.photos/seed/prince/300/300" 
    },
    { 
      name: "No Woman, No Cry", 
      artist: "Bob Marley", 
      image: "https://picsum.photos/seed/marley/300/300" 
    },
    { 
      name: "Thriller", 
      artist: "Michael Jackson", 
      image: "https://picsum.photos/seed/mjthriller/300/300" 
    }
];

function Player()
{
	const [songs, setSongs] = useState(mockedSongs);
	
	const [modalVisible, setModalVisible] = useState(false);
	const [addedSong, setAddedSong] = useState(null);

	const handleAddSong = useCallback
	(
		(song) =>
		{
			setSongs(previous => [...previous, song]);
			setAddedSong(song);
			setModalVisible(true);
		},
		[]
	)

	return (
		<View style={styles.filmsContainer}>
			<Form setter={handleAddSong}/>
			<PlayList data={songs}/>

			<SongModal data={addedSong} isVisible={modalVisible} onClose={() => setModalVisible(false)}/>
		</View>
	);
}

export default Player;