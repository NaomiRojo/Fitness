import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
SafeAreaView;
import { MaterialIcons } from '@expo/vector-icons';

const RestScreen = () => {
  const navigation = useNavigation();
  let timer = 0;
  const [timeLeft, setTimeLeft] = useState(2);

  const startTime = () => {
    setTimeout(() => {
      if (timeLeft <= 0) {
        navigation.goBack();
        clearTimeout(timer);
      }
      setTimeLeft(timeLeft - 1)
    }, 1000)
  }

  useEffect(() => {
    startTime();
    return() => clearTimeout(timer);
  },)

  return (
    <SafeAreaView>
      
      <Text style={{ fontSize: 30, fontWeight: "900", marginTop: 50, textAlign: "center" }}>Descanso</Text>

      <Text style={{ fontSize: 35, fontWeight: "900", marginTop: 50, textAlign: "center" }}> {timeLeft}</Text>
    </SafeAreaView>
  )
}

export default RestScreen   