import React, { Component } from 'react'
import { Text, View, StyleSheet, Pressable } from 'react-native'

export default function CategoryGridTile ({title, color,press}) {  
    return (
      <View style={[styles.gridItem, {backgroundColor: color}]}>
        <Pressable onPress={press} android_ripple={{color: '#fff'}} style={({pressed})=>[styles.button,pressed?{opacity:1,backgroundColor:color}:null]}>
            <View style={styles.innerContainer}> 
                  <Text style={styles.title}> {title} </Text>
            </View>
        </Pressable>
      
      </View>
    )
  
}

const styles = StyleSheet.create({
  gridItem: {
    flex: 1, 
    margin: 15,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOpacity: 0.25,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
    overflow: 'hidden'
    } ,
 button:{
    flex: 1,
    
    borderRadius: 8,
 },
 innerContainer:{
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
   
   
 },
 title:{
    fontWeight: 'bold',
    fontSize: 18,
 }

});
