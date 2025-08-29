import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator id={undefined}>
      <Stack.Screen 
         name='Tabs' 
         component={TabNavigator}
         options={{ headerShown: false }}
         />
    </Stack.Navigator>
  );
}

