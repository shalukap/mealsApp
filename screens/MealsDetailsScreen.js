import {use, useLayoutEffect} from 'react'
import { StyleSheet, Text, View, Image,ScrollView, Button } from 'react-native'
import { MEALS } from '../data/dummy-data';
import MealsDetails from '../components/MealDetails';
import IconButton from '../components/IconButton';



export default function MealsDetailsScreen({route,navigation}) {
    const mealId = route.params.mealId;
    const selectedMeal = MEALS.find((meal) => meal.id === mealId);

    function buttonHandler(){
      console.log('button pressed!');
    }

    useLayoutEffect(() => {
    navigation.setOptions({
      headerRight:()=> {return (<IconButton icon='star' color='white' size={24} onPress={buttonHandler} />)}
    });
    }, []);
  return (
  <ScrollView>
  <View style={styles.container}>
    <Image style={styles.image} source={{uri: selectedMeal.imageUrl}}/>
    <Text style={styles.title}>{selectedMeal.title} </Text>
    <MealsDetails duration={selectedMeal.duration} affordability={selectedMeal.affordability} complexity={selectedMeal.complexity} />
    <View>
      <Text style={styles.subTitle}>Ingredients</Text>
      {selectedMeal.ingredients.map((ingredient)=>(
        <Text style={styles.detailText} key={ingredient}>{ingredient}</Text>
      ))}
    </View>
    <View>
      <Text style={styles.subTitle}>Steps</Text>
      {selectedMeal.steps.map((step)=>(
        <Text style={styles.detailText} key={step}>{step}</Text>
      ))}
    </View>
  </View>
  </ScrollView>
  )
}

const styles =StyleSheet.create ({
    
    container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    },

    image:{
      width: '100%',
      height: 350,
    },
    title:{
      fontWeight: 'bold',
      fontSize: 24,
      margin: 8,
    },
    subTitle:{
      fontSize: 18,
      fontWeight: 'bold',
      marginVertical: 4,
      textAlign: 'center',
      backgroundColor: '#ccc',
      maxWidth: '80%',
      padding: 4,
      borderRadius: 6,
      alignItems: 'center',
      marginHorizontal:8,
      marginVertical: 8,
    },
    
    detailText:{
      fontSize: 16,
      padding: 4,
      marginVertical: 8,
      backgroundColor: '#01839aff',
      color: 'white',
      marginHorizontal: 8,
      borderRadius: 6,
    }
})