import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '@screens/HomeScreen';
import ProfileScreen from '@screens/ProfileScreen';
import { DrawerParamList, StackParamList, TabParamList } from './types';

const Drawer = createDrawerNavigator<DrawerParamList>();
const Stack = createStackNavigator<StackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator id={undefined}>
      <Tab.Screen 
         name="Home" 
         component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
const StackNavigator: React.FC = ( ) => {
  return (
    <Stack.Navigator id={undefined}>
      <Stack.Screen 
         name="Tabs" 
         component={TabNavigator} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}


export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator id={undefined}>
        <Drawer.Screen  name="Main" 
        component={StackNavigator} 
        options={{ headerShown: false }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

