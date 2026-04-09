import { View, Text, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import IconButton from '../components/IconButton';
const TODAS_DESPESAS = [
  { id: '1', descricao: 'Cafe da manha', valor: 15.5, data: '2025-03-01', categoria: 'Alimentacao' },
  { id: '2', descricao: 'Uber', valor: 32.0, data: '2025-03-05', categoria: 'Transporte' },
  { id: '3', descricao: 'Supermercado', valor: 210.75, data: '2025-03-10', categoria: 'Alimentacao' },
  { id: '4', descricao: 'Cinema', valor: 48.0, data: '2025-03-15', categoria: 'Lazer' },
  { id: '5', descricao: 'Farmacia', valor: 67.3, data: '2025-03-18', categoria: 'Saude' },
  { id: '6', descricao: 'Aluguel', valor: 1500.0, data: '2025-03-01', categoria: 'Moradia' },
];
export default function TodasDespesas() {
  const navigation = useNavigation();
  const total = TODAS_DESPESAS.reduce((acc, d) => acc + d.valor, 0);
  return (
    <View style={{ flex: 1, backgroundColor: '#0f0a1e', padding: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ color: '#e2d9f3', fontSize: 20, fontWeight: 'bold' }}>Todas as Despesas</Text>
        <IconButton icon="add-circle" size={28} color="#a78bfa" onPress={() => navigation.navigate('GerenciarDespesa')} />
      </View>
      <View style={{ backgroundColor: '#3b0764', borderRadius: 16, padding: 20, marginBottom: 16, alignItems: 'center' }}>
        <Text style={{ color: '#c4b5fd', fontSize: 14, marginBottom: 4 }}>Total Gasto</Text>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: 'bold' }}>R$ {total.toFixed(2)}</Text>
      </View>
      <FlatList data={TODAS_DESPESAS} keyExtractor={(item) => item.id} renderItem={({ item }) => (
        <View style={{ backgroundColor: '#1e1b4b', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#7c3aed', marginBottom: 10 }}>
          <View>
            <Text style={{ color: '#e2d9f3', fontSize: 15, fontWeight: '600' }}>{item.descricao}</Text>
            <Text style={{ color: '#9ca3af', fontSize: 12, marginTop: 4 }}>{item.categoria} · {item.data}</Text>
          </View>
          <Text style={{ color: '#a78bfa', fontSize: 16, fontWeight: 'bold' }}>R$ {item.valor.toFixed(2)}</Text>
        </View>
      )} />
    </View>
  );
}
