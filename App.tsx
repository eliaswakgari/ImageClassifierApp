import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Wel com to my Image classify App</Text>
      <Text style={{ fontSize: 30,color:"blue" }}>Ella and Dibo</Text>
      <StatusBar style="auto" />
    </View>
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
