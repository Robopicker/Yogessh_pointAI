import React from 'react';
import {Image, StyleSheet, Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MyWardrobeScreen from '../screens/MyWardrobeScreen';
import MyProfilesScreen from '../screens/MyProfilesScreen';
import FriendsScreen from '../screens/FriendsScreen';

export type BottomTabParamList = {
  MyWardrobe: undefined;
  MyProfiles: undefined;
  Friends: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          ...styles.tabBar,
          paddingBottom: Platform.OS === 'ios' ? insets.bottom : 10,
          height: 60 + (Platform.OS === 'ios' ? insets.bottom : 10),
        },
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#999999',
        tabBarLabelStyle: styles.tabBarLabel,
      }}>
      <Tab.Screen
        name="MyWardrobe"
        component={MyWardrobeScreen}
        options={{
          tabBarLabel: 'My Wardrobe',
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../../assets/clothes-hanger 1.png')}
              style={[
                styles.tabIcon,
                {tintColor: focused ? '#000000' : '#999999'},
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="MyProfiles"
        component={MyProfilesScreen}
        options={{
          tabBarLabel: 'My Profiles',
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../../assets/user 1.png')}
              style={[
                styles.tabIcon,
                {tintColor: focused ? '#000000' : '#999999'},
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Friends"
        component={FriendsScreen}
        options={{
          tabBarLabel: 'Friends',
          tabBarIcon: ({focused}) => (
            <Image
              source={require('../../assets/user-friendly 1.png')}
              style={[
                styles.tabIcon,
                {tintColor: focused ? '#000000' : '#999999'},
              ]}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 10,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  tabIcon: {
    width: 24,
    height: 24,
  },
});

export default BottomTabNavigator;
