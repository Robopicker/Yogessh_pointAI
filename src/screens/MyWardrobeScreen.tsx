import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  ToastAndroid,
  Platform,
  Alert,
} from 'react-native';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

const {height: screenHeight} = Dimensions.get('window');

const filterItems = [
  {id: 'dress', label: 'Dress', icon: require('../../assets/dress 1.png')},
  {id: 'makeup', label: 'Makeup', icon: require('../../assets/brush 1.png')},
  {id: 'goggles', label: 'Goggles', icon: require('../../assets/glasses 1.png')},
  {id: 'shoes', label: 'Shoes', icon: require('../../assets/sneakers 1.png')},
  {id: 'locations', label: 'Locations', icon: require('../../assets/pictures 1.png')},
];

interface SKUItem {
  SKUID: string;
  Gender: string;
  Cat: number;
}

const MyWardrobeScreen = () => {
  const [showDressSubFilters, setShowDressSubFilters] = useState(false);
  const [skuList, setSkuList] = useState<SKUItem[]>([]);
  const [loading, setLoading] = useState(false);
  const tabBarHeight = useBottomTabBarHeight();

  const fetchSKUDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://t03.tryndbuy.com/api/GetMappedSKUDetails',
        {
          method: 'GET',
          headers: {
            authID: '3c643a25e11144ad',
          },
        },
      );
      const text = await response.text();
      console.log('API Response:', text);

      // Parse JSON - handle both string and object response
      let data;
      try {
        data = JSON.parse(text);
        // Check if data is a string (double encoded JSON)
        if (typeof data === 'string') {
          data = JSON.parse(data);
        }
      } catch (e) {
        console.error('JSON parse error:', e);
        return;
      }

      console.log('Parsed data:', data);

      if (data.MappedSkuList && data.MappedSkuList.length > 0) {
        console.log('SKU List count:', data.MappedSkuList.length);
        setSkuList(data.MappedSkuList);
      }
    } catch (error) {
      console.error('Error fetching SKU details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterPress = (filterId: string) => {
    if (filterId === 'dress') {
      setShowDressSubFilters(true);
      fetchSKUDetails();
    }
  };

  const handleSKUPress = (skuId: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(`SKUID: ${skuId}`, ToastAndroid.SHORT);
    } else {
      Alert.alert('SKUID', skuId);
    }
  };

  const handleBackToFilters = () => {
    setShowDressSubFilters(false);
  };

  return (
    <ImageBackground
      source={require('../../assets/bacground.png')}
      style={styles.container}
      resizeMode="cover">
      <View style={styles.gridContainer}>
        {/* Model Section */}
        <View style={styles.modelSection}>
          <Image
            source={require('../../assets/Model 1.png')}
            style={styles.modelImage}
            resizeMode="contain"
          />
        </View>

        {/* Filters Section - 40% */}
        <View style={styles.filtersSection}>
          {showDressSubFilters ? (
            // SKU Items (White Background, 2 columns)
            <View style={styles.subFiltersWrapper}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={handleBackToFilters}>
                <Text style={styles.backButtonText}>Back</Text>
              </TouchableOpacity>
              <Text style={styles.subFiltersTitle}>Types</Text>
              {loading ? (
                <View style={styles.loaderContainer}>
                  <ActivityIndicator size="large" color="#000000" />
                </View>
              ) : skuList.length === 0 ? (
                <View style={styles.loaderContainer}>
                  <Text>No items found</Text>
                </View>
              ) : (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.subFiltersContent}>
                  <View style={styles.subFiltersGrid}>
                    {skuList.map(item => (
                      <TouchableOpacity
                        key={item.SKUID}
                        style={styles.subFilterItem}
                        onPress={() => handleSKUPress(item.SKUID)}>
                        <Image
                          source={{
                            uri: `https://demo03.tryndbuy.com/images/Th${item.SKUID}.jpg`,
                          }}
                          style={styles.subFilterIcon}
                          resizeMode="cover"
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              )}
            </View>
          ) : (
            // Main Filters (Transparent Background)
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.filtersContent}>
              {filterItems.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.filterItem}
                  onPress={() => handleFilterPress(item.id)}>
                  <View style={styles.filterIconContainer}>
                    <Image
                      source={item.icon}
                      style={styles.filterIcon}
                      resizeMode="contain"
                    />
                  </View>
                 <View style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: 4, borderRadius: 2}}> <Text style={styles.filterLabel}>{item.label}</Text> </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gridContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  modelSection: {
    width: '60%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  modelImage: {
    width: '100%',
    height: screenHeight * 0.75,
  },
  filtersSection: {
    width: '40%',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    justifyContent: 'center',
  },
  subFiltersWrapper: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: 50,
  },
  filtersContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  filterItem: {
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  filterIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  filterIcon: {
    width: 28,
    height: 28,
  },
  filterLabel: {
    fontSize: 11,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '500',
  },
  backButton: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 10,
  },
  backButtonText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  subFiltersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 15,
  },
  subFiltersContent: {
    paddingHorizontal: 5,
    paddingBottom: 20,
  },
  subFiltersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  subFilterItem: {
    width: '50%',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  subFilterIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#000000',
    backgroundColor: '#f0f0f0',
    marginBottom: 8,
  },
  subFilterLabel: {
    fontSize: 11,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '500',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MyWardrobeScreen;
