import { View, Text, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import IconButton from '../components/IconButton';
const DESPESAS_RECENTES = [
  { id: '1', descricao: 'Cafe da manha', valor: 15.5, data: '2025-04-01' },
  { id: '2', descricao: 'Uber', valor: 32.0, data: '2025-04-02' },
  { id: '3', descricao: 'Supermercado', valor: 210.75, data: '2025-04-03' },
  { id: '4', descricao: 'Cinema', valor: 48.0, data: '2025-04-04' },
  { id: '5', descricao: 'Farmacia', valor: 67.3, data: '2025-04-05' },
];
export default function DespesasRecentes() {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, backgroundColor: '#0f0a1e', padding: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ color: '#e2d9f3', fontSize: 20, fontWeight: 'bold' }}>Despesas Recentes</Text>
        <IconButton icon="add-circle" size={28} color="#a78bfa" onPress={() => navigation.navigate('GerenciarDespesa')} />
      </View>
      <FlatList data={DESPESAS_RECENTES} keyExtractor={(item) => item.id} renderItem={({ item }) => (
        <View style={{ backgroundColor: '#1e1b4b', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#7c3aed', marginBottom: 10 }}>
          <View>
            <Text style={{ color: '#e2d9f3', fontSize: 16, fontWeight: '600' }}>{item.descricao}</Text>
            <Text style={{ color: '#9ca3af', fontSize: 12, marginTop: 4 }}>{item.data}</Text>
          </View>
          <Text style={{ color: '#a78bfa', fontSize: 16, fontWeight: 'bold' }}>R$ {item.valor.toFixed(2)}</Text>
        </View>
      )} />
    </View>
  );
}
