import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert} from 'react-native';
import {Picker} from "@react-native-picker/picker";
import {datasource} from "./Data";

const Edit = ({navigation, route}) => {
    // which section the Pokemon is in now (old type)
    let indexnum = 0;
    if (route.params.type === "Fire") {
        indexnum = 1;
    } else if (route.params.type === "Air") {
        indexnum = 2;
    }

    const [name, setName] = useState(route.params.key);
    const [card, setCard] = useState(String(datasource[indexnum].data[route.params.index].card));
    const [type, setType] = useState(route.params.type);

    return (
        <View style={{marginTop: 40}}>
            <Text>Pokemon Name: </Text>
            <TextInput
                value={name}
                style={{borderWidth: 1}}
                onChangeText={(text) => setName(text)}
            />

            <Text>Card Number: </Text>
            <TextInput
                value={card}
                style={{borderWidth: 1}}
                keyboardType="numeric"
                onChangeText={(text) => setCard(text)}
            />

            <Text>Type: </Text>
            <Picker selectedValue={type} onValueChange={setType}>
                <Picker.Item label="Water" value="Water" />
                <Picker.Item label="Fire" value="Fire" />
                <Picker.Item label="Air" value="Air" />
            </Picker>

            <Button title='Save' onPress={() => {
                let item = {key: name, card: card};

                // which section the user picked (new type)
                let newIndex = 0;
                if (type === "Fire") {
                    newIndex = 1;
                } else if (type === "Air") {
                    newIndex = 2;
                }

                if (newIndex === indexnum) {
                    // same type: just update it in place
                    datasource[indexnum].data[route.params.index] = item;
                } else {
                    // type changed: remove from old section, add to new section
                    datasource[indexnum].data.splice(route.params.index, 1);
                    datasource[newIndex].data.push(item);
                }
                navigation.navigate('Home');
            }}/>

            <Button title='Delete' onPress={() => {
                Alert.alert('Confirm Delete', 'Are you sure?', [
                    {
                        text: 'Yes', onPress: () => {
                            datasource[indexnum].data.splice(route.params.index, 1);
                            navigation.navigate('Home');
                        }
                    },
                    {text: 'No'}
                ]);
            }}/>
        </View>
    );
};

export default Edit;