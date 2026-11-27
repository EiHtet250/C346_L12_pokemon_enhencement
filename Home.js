import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image, Button } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { datasource } from "./Data";

const Home = ({ navigation }) => {
    const renderItem = ({ item, index, section }) => {
        const cardUrl = `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${item.card}-2x.png`;

        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {navigation.navigate("Edit", {index:index, type:section.title, key:item.key})}}
            >
                <Text style={styles.textStyle}>{item.key}</Text>
                <Image
                    source={{ uri: cardUrl }}
                    style={styles.cardImage}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar style="auto" />
            <Button
                title="Add Pokemon"
                onPress={() => navigation.navigate('Add')}
            />
            <SectionList
                sections={datasource}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({ section }) => (
                    <View style={[styles.sectionHeader, { backgroundColor: section.bgColor }]}>
                        <Ionicons name={section.icon} size={22} color={section.textColor} />
                        <Text style={[styles.headerText, { color: section.textColor }]}>
                            {section.title}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
};


export default Home;
const styles = StyleSheet.create({
   container: {
     flex: 1,
     backgroundColor: 'khaki',
     paddingTop: 48,
     paddingHorizontal: 16,
   },
   title: {
     fontSize: 26,
     fontWeight: 'bold',
     marginBottom: 12,
   },
   listContent: {
     paddingTop: 12,
     paddingBottom: 24,
   },
   sectionHeader: {
     flexDirection: 'row',
     alignItems: 'center',
     padding: 12,
     borderRadius: 8,
     marginBottom: 8,
   },
   headerText: {
     fontSize: 20,
     fontWeight: 'bold',
     marginLeft: 8,
   },
   opacityStyle: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
     backgroundColor: 'white',
     borderRadius: 8,
     padding: 12,
     marginBottom: 8,
   },
   textStyle: {
     flex: 1,
     fontSize: 16,
     fontWeight: '600',
     marginRight: 12,
   },
   cardImage: {
     width: 180,
     height: 216,
   },
 });