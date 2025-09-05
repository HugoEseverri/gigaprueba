import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const Screen2 = () => {
  const navigation = useNavigation();
  // Content is always shown now
  const [showContent] = useState(true);

  const navigateToNext = () => {
    navigation.navigate('Screen3');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/screen1/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Image
          source={require('../../assets/images/screen1/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.bubble}>
          <ScrollView style={styles.scrollView}>

            <Text style={styles.title}>
              <Text style={{ fontWeight: 'bold' }}>Bienvenido a GIGA INVESTOR</Text>
            </Text>

            <Text style={styles.content}>
              🎯 Has sido elegido para embarcarte en una misión que sólo los más valientes y astutos pueden completar.
              {"\n\n"}
              💼 Dominar el arte de la inversión y convertirte en un verdadero GIGA Investor.
              {"\n\n"}
              El mundo financiero está en constante movimiento y solo aquellos que saben cómo analizar oportunidades, tomar decisiones inteligentes y manejar sus recursos con estrategia logran alcanzar el éxito.
              {"\n\n"}
              👾 Pero no estarás solo. A lo largo del camino, contarás con aliados, herramientas y conocimientos que te ayudarán a construir tu propio imperio financiero.
              {"\n\n"}
              <Text style={styles.boldChallenge}>¿Estás listo para asumir el reto?</Text>
            </Text>
          </ScrollView>
        </View>

        {/* Botón con estilo similar a ScreenDesafio1_3 */}
        <View style={styles.buttonContainer}>
          {/* Sombra */}
          <View style={styles.buttonShadow}></View>
          
          {/* Botón real */}
          <TouchableOpacity 
            style={styles.buttonWrapper}
            onPress={navigateToNext}
          >
            <LinearGradient
              colors={['#F77062', '#FE5196']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>¡Adelante!</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width,
    height,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 114,
    height: 60,
    position: 'absolute',
    top: 40,
    left: 20,
  },
  bubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#9EDCFF',
    padding: 20,
    width: width * 0.9,
    maxHeight: height * 0.65,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  scrollView: {
    maxHeight: height * 0.55,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    textAlign: 'left',
    marginBottom: 15,
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    textAlign: 'left',
    paddingHorizontal: 4,
  },
  boldChallenge: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000',
    marginTop: 10,
  },
  buttonContainer: {
    width: '100%',
    position: 'relative',
    marginTop: 24,
    alignSelf: 'center',
  },
  buttonShadow: {
    position: 'absolute',
    top: 4,
    left: 0,
    width: '100%',
    height: 50,
    backgroundColor: '#000000',
    borderRadius: 10,
    opacity: 0.5,
    zIndex: 1,
  },
  buttonWrapper: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000000',
    position: 'relative',
    zIndex: 2,
  },
  gradientButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Screen2;