import { NavigationContainer } from '@react-navigation/native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import { StyleSheet, Text, View } from 'react-native';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer> 
     <Drawer.Navigator initialRouteName='Home'> 
        <Drawer.Screen name='Home' component={() => <div> Página Inicial</div>} />
        <Drawer.Screen name='Menu' component={() => <div> Configurações</div>} />
      </Drawer.Navigator> 
      
    </NavigationContainer>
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
