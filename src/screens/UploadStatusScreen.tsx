import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList, USER_ONBOARDED_KEY} from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'UploadStatus'>;

function UploadStatusScreen({navigation}: Props) {
  const progressValue = useRef(new Animated.Value(0)).current;
  const [isComplete, setIsComplete] = useState(false);
  const loopCount = useRef(0);

  useEffect(() => {
    const runAnimation = () => {
      progressValue.setValue(0);
      Animated.timing(progressValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(({finished}) => {
        if (finished) {
          loopCount.current += 1;
          if (loopCount.current < 2) {
            runAnimation();
          } else {
            setIsComplete(true);
            // Save onboarded status and navigate to MainTabs
            AsyncStorage.setItem(USER_ONBOARDED_KEY, 'true').then(() => {
              setTimeout(() => {
                navigation.reset({
                  index: 0,
                  routes: [{name: 'MainTabs'}],
                });
              }, 500);
            });
          }
        }
      });
    };

    runAnimation();

    return () => {
      progressValue.stopAnimation();
    };
  }, [progressValue, navigation]);

  const progressWidth = progressValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const handleClose = () => {
    navigation.navigate('Intro');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Image
          source={require('../../assets/success.png')}
          style={styles.successIcon}
          resizeMode="contain"
        />
        <Text style={styles.title}>Selfie captured perfectly!</Text>
        <Text style={styles.subtitle}>Let's build your own fashion avatar</Text>

        <View style={styles.loadingContainer}>
          <View style={styles.progressBarContainer}>
            {isComplete ? (
              <View style={[styles.progressBar, {width: '100%'}]} />
            ) : (
              <Animated.View
                style={[styles.progressBar, {width: progressWidth}]}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 20,
    color: '#000000',
    fontWeight: '300',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    width: 120,
    height: 120,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 40,
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  progressBarContainer: {
    width: 200,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#000000',
    borderRadius: 2,
  },
});

export default UploadStatusScreen;
