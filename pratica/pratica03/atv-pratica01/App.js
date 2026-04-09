import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DespesasRecentes from './screens/DespesasRecentes';
import TodasDespesas from './screens/TodasDespesas';
import GerenciarDespesa from './screens/GerenciarDespesa';
import IconButton from './components/IconButton';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
function BottonTabScreen() {
  return (
    <Tab.Navigator screenOptions={{ headerStyle: { backgroundColor: '#3b0764' }, headerTintColor: '#fff', tabBarStyle: { backgroundColor: '#1e1b4b' }, tabBarActiveTintColor: '#a78bfa', tabBarInactiveTintColor: '#6b7280' }}>
      <Tab.Screen name="DespesasRecentes" component={DespesasRecentes} options={{ title: 'Despesas Recentes', tabBarLabel: 'Recentes', tabBarIcon: ({ color, size }) => <Ionicons name="hourglass" size={size} color={color} /> }} />
      <Tab.Screen name="TodasDespesas" component={TodasDespesas} options={{ title: 'Todas as Despesas', tabBarLabel: 'Todas', tabBarIcon: ({ color, size }) => <Ionicons name="wallet" size={size} color={color} /> }} />
    </Tab.Navigator>
  );
}
export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#3b0764' }, headerTintColor: '#fff' }}>
          <Stack.Screen name="Despesas" component={BottonTabScreen} options={{ headerShown: false }} />
          <Stack.Screen name="GerenciarDespesa" component={GerenciarDespesa} options={{ title: 'Gerenciar Despesa', presentation: 'modal' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
