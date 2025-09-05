import React, { useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  ImageBackground,
  Animated,
} from 'react-native';
import Constants from 'expo-constants';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const Screen3 = () => {
  const navigation = useNavigation();
  
  // Animation values
  const characterPosition = useRef(new Animated.ValueXY({ x: -100, y: -200 })).current;
  const characterScale = useRef(new Animated.Value(0.5)).current;
  const characterRotation = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    // Calcular el centro exacto de la pantalla ajustando el tamaño del personaje
    const centerX = width / 2 - 200; // Mitad del ancho de la pantalla menos mitad del ancho del personaje
    const centerY = height / 2 - 330; // Mitad del alto de la pantalla menos mitad del alto del personaje
    
    // Flying animation sequence
    Animated.sequence([
      // Start from outside the screen
      Animated.timing(characterPosition, {
        toValue: { x: width * 0.2, y: height * 0.2 },
        duration: 1500,
        useNativeDriver: true,
      }),
      // Fly around a bit
      Animated.parallel([
        Animated.timing(characterPosition, {
          toValue: { x: width * 0.7, y: height * 0.3 },
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(characterRotation, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      // Move to another position
      Animated.parallel([
        Animated.timing(characterPosition, {
          toValue: { x: width * 0.3, y: height * 0.4 },
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(characterRotation, {
          toValue: 2,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      // Land in the center
      Animated.parallel([
        Animated.timing(characterPosition, {
          toValue: { x: centerX, y: centerY }, // Posición central exacta
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(characterScale, {
          toValue: 1.5, // Tamaño moderado
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(characterRotation, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      // Navigate to login screen after a delay
      setTimeout(() => {
        navigation.replace('Screen4');
      }, 2000);
    });
  }, []);

  // Map rotation value to actual rotation degrees
  const spin = characterRotation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['0deg', '25deg', '-15deg'],
  });

  return (
    <ImageBackground
      source={require('../../assets/images/screen1/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {/* Flying character */}
        <Animated.View
          style={[
            styles.characterContainer,
            {
              transform: [
                { translateX: characterPosition.x },
                { translateY: characterPosition.y },
                { scale: characterScale },
                { rotate: spin },
              ],
            },
          ]}
        >
          <Image
            source={require('../../assets/images/personaje1.png')}
            style={styles.character}
            resizeMode="contain"
          />
        </Animated.View>
        
        {/* Version information */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>
            Versión: {Constants.manifest?.version || '1.0.0'}
          </Text>
          <Text style={styles.versionText}>
            SDK Expo: {Constants.expoVersion}
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  characterContainer: {
    position: 'absolute',
  },
  character: {
    width: 200,
    height: 200,
  },
  versionContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 8,
    borderRadius: 8,
    alignItems: 'flex-end',
  },
  versionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '300',
    textAlign: 'right',
  },
});

export default Screen3;
