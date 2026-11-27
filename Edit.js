import React, {useState} from 'react';
import {View, Text, TextInput, Button,Alert} from 'react-native';
import {datasource} from "./Data";

const Edit = ({navigation,route}) => {
    let indexnum = 0;
    if (route.params.type === "Fire") {
        indexnum = 1;
    } else if (route.params.type === "Air") {
        indexnum = 2;
    }
    const [name, setName] = useState(route.params.key);
    const [card, setCard] = useState(String(datasource[indexnum].data[route.params.index].card));

    return (
        <View style={{marginTop: 40}}>
            <Text>Card Name: </Text>
            <TextInput
                value={name}
                style={{borderWidth: 1}}
                onChangeText={(text) => setName(text)}
            />
            <Button title='Save' onPress={() => {
                datasource[indexnum].data[route.params.index].key = name;
                datasource[indexnum].data[route.params.index].card = card;
                navigation.navigate('Home');
            }}/>
            <Button title='Delete' onPress={() => {
                Alert.alert('Confirm Delete','Are you sure?',[
                    {
                        text:'Yes', onPress:()=>{
                            datasource[indexnum].data.splice(route.params.index,1);
                            navigation.navigate('Home');

                        }
                    },
                    {text:'No'}
                ]);
            }}/>

        </View>
    )
}
export default Edit;