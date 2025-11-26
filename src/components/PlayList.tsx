import { View, Text, FlatList, Image } from "react-native";

import { styles } from "../utils/Css";

function PlayList({ data })
{
	const renderHeader = () =>
	(
		<View style={styles.films_list_headerContainer}>
			<Text style={[styles.text, styles.films_list_headerText, styles.films_list_colName]}>Name</Text>
			<Text style={[styles.text, styles.films_list_headerText, styles.films_list_colArtist]}>Artist</Text>
			<Text style={[styles.text, styles.films_list_headerText, styles.films_list_colImage]}>Image</Text>
		</View>
	);
	
	return (
		<View style={styles.films_listContainer}>
			<Text style={[styles.text, styles.films_list_amountText]}>Amount of songs in the list: {data.length}</Text>
			<FlatList
				style={styles.films_list_flatList}
				data={data}
				ListHeaderComponent={renderHeader}
				stickyHeaderIndices={[0]}
				keyExtractor={(_, index) => index.toString()}
				renderItem=
				{
					({ item }) =>
					(
						<View
							style=
							{
								[
									styles.films_list_itemContainer,
									data.indexOf(item) % 2 === 0 ? styles.films_list_itemContainer_evenBackgroundColor : styles.films_list_itemContainer_oddBackgroundColor,
									data.indexOf(item) === data.length - 1 ? styles.films_list_itemContainerLastItem : null,
								]
							}
						>
							<Text style={[styles.text, styles.films_list_itemText, styles.films_list_colName]}>{item.name}</Text>
							<Text style={[styles.text, styles.films_list_itemText, styles.films_list_colArtist]}>{item.artist}</Text>
							<Image style={[styles.films_list_itemImage, styles.films_list_colImage]} source={{ uri: item.image }} />
						</View>
					)
				}
			/>
		</View>
	);
}

export default PlayList;