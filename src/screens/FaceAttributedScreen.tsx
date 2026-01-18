import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import Svg, {Ellipse} from 'react-native-svg';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'FaceAttributed'>;

function FaceAttributedScreen({navigation}: Props) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleGalleryPick = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 1,
    });

    if (result.assets && result.assets.length > 0) {
      const imageUri = result.assets[0].uri;
      if (imageUri) {
        setSelectedImage(imageUri);
      }
    }
  };

  const handleTakeSelfie = async () => {
    const result = await launchCamera({
      mediaType: 'photo',
      quality: 1,
      cameraType: 'front',
    });

    if (result.assets && result.assets.length > 0) {
      const imageUri = result.assets[0].uri;
      if (imageUri) {
        setSelectedImage(imageUri);
      }
    }
  };

  const handleUpload = () => {
    navigation.navigate('UploadStatus');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Face Attributed</Text>
        <Text style={styles.subtitle}>Let's add a photo</Text>
      </View>

      <View style={styles.content}>
        {selectedImage ? (
          <View style={styles.selectedImageContainer}>
            <Image
              source={{uri: selectedImage}}
              style={styles.selectedImage}
              resizeMode="cover"
            />
          </View>
        ) : (
          <View style={styles.faceOvalContainer}>
            <Svg width={180} height={240} style={styles.svgContainer}>
              <Ellipse
                cx={90}
                cy={120}
                rx={88}
                ry={118}
                fill="#f5f5f5"
                stroke="#000000"
                strokeWidth={2}
                strokeDasharray="8 6"
              />
            </Svg>
            <View style={styles.ovalContent}>
              <Text style={styles.plusSign}>+</Text>
              <Text style={styles.addImageText}>Add Image</Text>
            </View>
          </View>
        )}
      </View>

      {selectedImage ? (
        <View style={styles.uploadButtonContainer}>
          <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonWrapper} onPress={handleGalleryPick}>
            <Image
              source={require('../../assets/photo.png')}
              style={styles.buttonIcon}
              resizeMode="contain"
            />
            <Text style={styles.buttonText}>From gallery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonWrapper} onPress={handleTakeSelfie}>
            <Image
              source={require('../../assets/Camera.png')}
              style={styles.buttonIcon}
              resizeMode="contain"
            />
            <Text style={styles.buttonText}>Take a selfie</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  header: {
    alignItems: 'flex-start',
    marginTop: 20,
  },
  title: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedImageContainer: {
    width: 180,
    height: 240,
    borderRadius: 90,
    overflow: 'hidden',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  faceOvalContainer: {
    width: 180,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  svgContainer: {
    position: 'absolute',
  },
  ovalContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusSign: {
    fontSize: 48,
    color: '#000000',
    fontWeight: '300',
  },
  addImageText: {
    fontSize: 14,
    color: '#000000',
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  buttonWrapper: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  buttonIcon: {
    width: 40,
    height: 40,
    marginBottom: 10,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: '600',
  },
  uploadButtonContainer: {
    paddingBottom: 40,
  },
  uploadButton: {
    backgroundColor: '#000000',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default FaceAttributedScreen;
