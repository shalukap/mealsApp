import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CategoryScreen from './screens/CategoryScreen';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MealsDetailsScreen from './screens/MealsDetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
    <StatusBar style="auto" />
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerStyle:{backgroundColor: '#130209ff'},headerTintColor: '#fff',contentStyle:{backgroundColor: '#340095ff'},}}>
        <Stack.Screen 
            name="Categories" 
            component={CategoryScreen} 
            options={{title: 'All Categories'}}/>
        <Stack.Screen name="MealsOverview" component={MealsOverviewScreen} options={{contentStyle:{ backgroundColor: '#130209ff'}}}/>
        <Stack.Screen name="MealsDetails" component={MealsDetailsScreen} options={{contentStyle:{ backgroundColor: '#130209ff'}}}/>
      </Stack.Navigator>
    </NavigationContainer>
       
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
