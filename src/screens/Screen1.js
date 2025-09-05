import React, { useRef, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Animated,
  Dimensions,
  ImageBackground,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Screen1 = () => {
  const navigation = useNavigation();
  // Animated values for each line of text
  const fadeAnim1 = useRef(new Animated.Value(0)).current;
  const fadeAnim2 = useRef(new Animated.Value(0)).current;
  const fadeAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence animation for text lines
    Animated.sequence([
      Animated.timing(fadeAnim1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim2, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim3, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Function to handle screen press
  const handlePress = () => {
    navigation.replace('Screen2');
  };
  
  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <ImageBackground
        source={require('../../assets/images/screen1/background.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.container}>
          {/* Logo in the top-left corner */}
          <Image
            source={require('../../assets/images/screen1/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          
          {/* Animated welcome text in the center */}
          <View style={styles.textContainer}>
            <Animated.Text style={[styles.welcomeText, { opacity: fadeAnim1 }]}>
              ¡Bienvenido
            </Animated.Text>
            <Animated.Text style={[styles.welcomeText, styles.gigaText, { opacity: fadeAnim2 }]}>
              GIGA
            </Animated.Text>
            <Animated.Text style={[styles.welcomeText, styles.investorText, { opacity: fadeAnim3 }]}>
              Investor!
            </Animated.Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableWithoutFeedback>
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
  logo: {
    width: 114,
    height: 60,
    position: 'absolute',
    top: 40,
    left: 20,
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.9,
  },
  welcomeText: {
    fontSize: Math.min(width * 0.12, 48),
    fontFamily: 'Gilroy-Heavy',
    color: '#FFFFFF',
    textAlign: 'center',
    marginVertical: 0,
    alignSelf: 'center',
    width: width * 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 3 },
    textShadowRadius: 6,
  },
  gigaText: {
    fontSize: Math.min(width * 0.34, 110),
  },
  investorText: {
    fontSize: Math.min(width * 0.15, 74),
  },
});

export default Screen1;
