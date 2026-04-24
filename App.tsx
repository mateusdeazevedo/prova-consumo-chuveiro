//Prova 1
//Kauan Amaral Fernandes e Mateus De Azevedo Alves
//24/04/2026

import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, Button, SafeAreaView, Alert } from 'react-native';

export default function App() {
  // Locais para o usuário digitar
  const [tempo, setTempo] = useState('');
  const [banhos, setBanhos] = useState('');
  
  // Locais para guardar os resultados
  const [resultadoCO2, setResultadoCO2] = useState(0);
  const [valorDinheiro, setValorDinheiro] = useState(0);

  function calcular() {
    // Validar campos em branco
    if (tempo === "" || banhos === "") {
        Alert.alert("Preencha os campos");
        return;
    }

    // Não permitir um tempo de banho negativo
    if (parseFloat(tempo) < 0) {
        Alert.alert("Insira um tempo de banho válido");
        return
    }

    // Transformamos o texto digitado em números
    const t = parseFloat(tempo);
    const b = parseFloat(banhos);

    // Fazemos a conta do consumo e depois do CO2 e Dinheiro
    const consumo = ((5.5 * t) / 60) * b * 30;
    
    setResultadoCO2(consumo * 0.1); // Guarda o CO2
    setValorDinheiro(consumo * 0.7); // Guarda o valor em R$

    }

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo no topo */}
      <Image source={require('./assets/saae.png')} style={styles.logo} />

      {/* Entrada dos minutos de banho */}
      <TextInput 
        placeholder="Minutos de banho" 
        onChangeText={setTempo} 
        style={styles.input}
        keyboardType="numeric"
      />

      {/* Entrada dos banhos por dia*/}
      <TextInput 
        placeholder="Banhos por dia" 
        onChangeText={setBanhos} 
        style={styles.input}
        keyboardType="numeric"
      />

      {/*Botão de calcular*/}  
      <Button title="Calcular Impacto" onPress={calcular} />

      {/* Mostra os resultados apenas se o cálculo foi feito */}
      {resultadoCO2 > 0 && (
        <View style={styles.resultados}>
          <Text>Custo Mensal: R$ {valorDinheiro.toFixed(2)}</Text>
          
          <Text style={{ color: resultadoCO2 > 5 ? 'red' : 'green', fontWeight: 'bold' }}>
            {resultadoCO2 > 5 
              ? "Pegada alta! Tente reduzir." 
              : "Pegada sustentável! Parabéns."}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
  },
  logo: {
    width: 150,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  resultados: {
    alignItems: 'center',
    marginTop: 20,
  }
});
