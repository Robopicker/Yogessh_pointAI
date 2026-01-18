import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Intro'>;

function IntroScreen({navigation}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../../assets/profile_image.png')}
          style={styles.profileImage}
          resizeMode='contain'
        />
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>
            Hi. I am your fashion advisor. Let's get you started with creating
            your mix & match fashion avatar.
          </Text>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => navigation.navigate('FaceAttributed')}>
            <Image
              source={require('../../assets/Arrow right-circle.png')}
              style={styles.arrowIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
  },
  profileImage: {
    width: 400,
    height: 400,
    marginBottom: 30,
  },
  messageContainer: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 12,
    padding: 40,
    maxWidth: 300,
  },
  messageText: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
    textAlign: 'center',
  },
  arrowButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  arrowIcon: {
    width: 40,
    height: 40,
  },
});

export default IntroScreen;
