import React, { Component ,useLayoutEffect} from 'react'
import { Text, View, StyleSheet, FlatList } from 'react-native'
import { MEALS , CATEGORIES} from '../data/dummy-data';

import MealItem from '../components/MealItem';

export default function MealsOverviewScreen ({route,navigation}) {
  const catId = route.params.categoryId;

  
  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0;
  });
  useLayoutEffect(()=>{
    const categoryTitle=CATEGORIES.find((category)=>category.id===catId).title;
    navigation.setOptions({
      title: categoryTitle
    });
  },[catId,navigation]);
 

  function renderMealItem(itemData){
    return(
     <MealItem id={itemData.item.id} title={itemData.item.title} imageUrl={itemData.item.imageUrl} duration={itemData.item.duration} affordability={itemData.item.affordability} complexity={itemData.item.complexity} />
    )
  }
    return (
      <View style={styles.container}>
        <FlatList 
        data={displayedMeals} 
        keyExtractor={(item)=>item.id}
        renderItem={renderMealItem}
        />
      </View>
    )
  
}

const styles = StyleSheet.create({
    
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
})
