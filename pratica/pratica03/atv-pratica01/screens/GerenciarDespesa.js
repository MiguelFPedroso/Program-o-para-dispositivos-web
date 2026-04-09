import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
export default function GerenciarDespesa() {
  const navigation = useNavigation();
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');
  const [categoria, setCategoria] = useState('');
  const CATEGORIAS = ['Alimentacao', 'Transporte', 'Lazer', 'Saude', 'Moradia', 'Servicos'];
  function handleSalvar() {
    if (!descricao || !valor || !data) { Alert.alert('Atencao', 'Preencha todos os campos.'); return; }
    Alert.alert('Sucesso', 'Despesa salva!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  }
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0f0a1e' }} contentContainerStyle={{ padding: 20 }}>
      <Text style={{ color: '#e2d9f3', fontSize: 22, fontWeight: 'bold', marginBottom: 20 }}>Nova Despesa</Text>
      <Text style={{ color: '#c4b5fd', marginBottom: 6 }}>Descricao</Text>
      <TextInput style={{ backgroundColor: '#1e1b4b', borderRadius: 10, padding: 14, color: '#e2d9f3', marginBottom: 16 }} value={descricao} onChangeText={setDescricao} placeholder="Ex: Almoco" placeholderTextColor="#6b7280" />
      <Text style={{ color: '#c4b5fd', marginBottom: 6 }}>Valor</Text>
      <TextInput style={{ backgroundColor: '#1e1b4b', borderRadius: 10, padding: 14, color: '#e2d9f3', marginBottom: 16 }} value={valor} onChangeText={setValor} placeholder="0,00" placeholderTextColor="#6b7280" keyboardType="decimal-pad" />
      <Text style={{ color: '#c4b5fd', marginBottom: 6 }}>Data</Text>
      <TextInput style={{ backgroundColor: '#1e1b4b', borderRadius: 10, padding: 14, color: '#e2d9f3', marginBottom: 16 }} value={data} onChangeText={setData} placeholder="AAAA-MM-DD" placeholderTextColor="#6b7280" />
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
        <TouchableOpacity style={{ flex: 1, backgroundColor: '#1e1b4b', borderRadius: 12, padding: 16, alignItems: 'center' }} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#9ca3af', fontSize: 16 }}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ flex: 1, backgroundColor: '#7c3aed', borderRadius: 12, padding: 16, alignItems: 'center' }} onPress={handleSalvar}>
          <Text style={{ color: '#fff', fontSize: 16 }}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
