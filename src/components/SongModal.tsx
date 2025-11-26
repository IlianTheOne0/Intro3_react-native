import { Modal, View, Text, Image, Pressable } from "react-native";

import { styles } from "../utils/Css";

interface Song
{
	name: string;
	artist: string;
	image: string;
};

interface SongModlaProps
{
	data: Song | null,
	isVisible: boolean,

	onClose: () => void
}

function SongModal({ data, isVisible, onClose }: SongModlaProps) 
{
	if (!data) { return null; }

	return (
		<Modal animationType="slide" transparent={true} visible={isVisible} onRequestClose={onClose}>
			<View style={styles.modal_container}>
				<View style={styles.modal_content}>
					<Text style={[styles.text, styles.modal_title]}>{data.name}</Text>
					<Text style={styles.text}>{data.artist}</Text>
					<Image style={styles.modal_image} source={{ uri: data.image }}/>

					<Pressable style={styles.modal_closeButton} onPress={onClose}>
						<Text>Close</Text>
					</Pressable>
				</View>
			</View>
		</Modal>
	);
}

export default SongModal;