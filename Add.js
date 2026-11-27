import React,{useState} from 'react';
import {View, Text, TextInput,Button} from 'react-native';
import {Picker} from "@react-native-picker/picker";
import {datasource} from "./Data";

const Add=({navigation}) =>{
    const[name,setName]=useState('');
    const[card,setCard]=useState('');
    const[type,setType]=useState('Water');
    return (
        <View style={{marginTop:40}}>
        <Text>Pokemon Card Name: </Text>
            <TextInput
                style={{ borderWidth: 1 }}
                value={name}
                onChangeText={setName}
            />
            <Text>Card Number: </Text>
            <TextInput
                style={{ borderWidth: 1 }}
                value={card}
                onChangeText={setCard}
                keyboardType="numeric"
            />

            <Picker selectedValue={type} onValueChange={setType}>
                <Picker.Item label="Air" value="Air" />
                <Picker.Item label="Fire" value="Fire" />
                <Picker.Item label="Water" value="Water" />
            </Picker>
        <Button title ='Submit'
        onPress={()=> {
            let item = {key: name, card: card};
            let indexnum = 0;
            if (type === "Fire") {
                indexnum = 1;
            } else if (type === "Air") {
                indexnum = 2;
            }
            datasource[indexnum].data.push(item);
            navigation.navigate('Home')
            }
        }/>
        </View>
        )
    }
    export default Add;