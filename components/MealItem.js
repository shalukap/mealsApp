import { useNavigation } from '@react-navigation/native';
import React, { Component } from 'react'
import { Text, View ,Image,StyleSheet, Pressable} from 'react-native'
import MealDetails from './MealDetails';

export default function MealItem ({id,title, imageUrl,duration,affordability, complexity}) {
    const navigation=useNavigation();
    function onPressHandler(){    
      
      navigation.navigate('MealsDetails',{mealId: id});

    }
    return (
      <View style={styles.mealItem}>
        <Pressable 
        android_ripple={{color:'#ddd',borderless:false}}
        style={({pressed})=> pressed ? styles.buttonPressed : null}
        onPress={onPressHandler}
        >
            <View>
                 <Image source={{uri: imageUrl}} style={styles.image}/>
                <Text style={styles.text}> {title} </Text>
            </View>
            <MealDetails duration={duration} affordability={affordability} complexity={complexity} />
        </Pressable>       
      </View>
    )
  
}

const styles = StyleSheet.create({
    mealItem:{
        margin: 16,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: 'white',
        elevation: 4,
    },
    image: {
        width: '100%',
        height: 200,
  },
    text: {
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: 'center',
        margin: 8,
        padding:8,
// Add a new style for the button
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    margin: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  },
  
  buttonPressed:{
    opacity: 0.5,
    backgroundColor: '#ddd',
  }

}
  
);