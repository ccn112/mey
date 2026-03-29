import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductTableScreen from '../screens/ProductTableScreen';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ label }: { label: string }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{label}</Text>
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          height: 70,
          position: 'absolute',
          backgroundColor: '#fff',
          elevation: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home-outline';
          if (route.name === 'ProductTable') iconName = focused ? 'grid' : 'grid-outline';
          if (route.name === 'Booking') iconName = focused ? 'calendar' : 'calendar-outline';
          if (route.name === 'Personal') iconName = focused ? 'person' : 'person-outline';
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          return <Icon name={iconName} size={28} color={focused ? '#0057ff' : '#bbb'} />;
        },
      })}
    >
      <Tab.Screen name="Home" children={() => <PlaceholderScreen label="Home" />} />
      <Tab.Screen name="ProductTable" component={ProductTableScreen} />
      <Tab.Screen name="Booking" children={() => <PlaceholderScreen label="Booking" />} />
      <Tab.Screen name="Personal" children={() => <PlaceholderScreen label="Cá nhân" />} />
    </Tab.Navigator>
  );
}
