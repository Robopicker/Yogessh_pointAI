import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Image, Animated, Easing} from 'react-native';

type Props = {
  onFinish: () => void;
};

function SplashScreen({onFinish}: Props) {
  const progressValue = useRef(new Animated.Value(0)).current;
  const fadeValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeValue, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Linear progress bar animation
    const progressAnimation = Animated.loop(
      Animated.timing(progressValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    progressAnimation.start();

    // Navigate to home after delay
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => {
      clearTimeout(timer);
      progressAnimation.stop();
    };
  }, [progressValue, fadeValue, onFinish]);

  const progressWidth = progressValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, {opacity: fadeValue}]}>
        <Image
          source={require('../../assets/splash_icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading brands...</Text>
          <View style={styles.progressBarContainer}>
            <Animated.View style={[styles.progressBar, {width: progressWidth}]} />
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 40,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  progressBarContainer: {
    width: 200,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#000000',
    borderRadius: 2,
  },
  loadingText: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
});

export default SplashScreen;
