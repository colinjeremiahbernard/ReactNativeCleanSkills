import { createDrawerNavigator } from '@react-navigation/drawer';
import StackNavigator from './StackNavigator';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator id={undefined} 
    screenOptions={{headerShown: false}}
    >
      <Drawer.Screen 
        name="Main" 
        component={StackNavigator} />
    </Drawer.Navigator>
  );
}
