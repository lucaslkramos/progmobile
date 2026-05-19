import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, SectionList } from 'react-native';

export default function App() {

  const produtos = [
    { id: '1', nome: 'Monitor' },
    { id: '2', nome: 'Teclado' },
    { id: '3', nome: 'Mouse' },
    { id: '4', nome: 'Placa mãe' },
    { id: '5', nome: 'Microfone' },
  ];

  const pratos = [
    {
      title: 'Main dishes',
      data: ['Pizza', 'Burger', 'Risotto'],
    },
    {
      title: 'Sides',
      data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
    },
    {
      title: 'Drinks',
      data: ['Water', 'Coke', 'Beer'],
    },
    {
      title: 'Desserts',
      data: ['Cheese Cake', 'Ice Cream'],
    },
  ];

  return (
    <View style={styles.container}>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.id} - {item.nome}
          </Text>
        )}
      />

      <SectionList
        sections={pratos}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View>
            <Text>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section }) => (
          <Text style={{ background: 'red', fontSize: 18 }}>
            {section.title}
          </Text>
        )}
      />

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
});