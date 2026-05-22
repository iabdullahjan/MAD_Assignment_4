import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';

export default function App() {

  const [location, setLocation] = useState(null);

  useEffect(() => {

    (async () => {

      let { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        alert('Permission Denied');
        return;
      }

      let currentLocation =
        await Location.getCurrentPositionAsync({});

      setLocation(currentLocation);

    })();

  }, []);

  if (!location) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Getting Location...</Text>
      </View>
    );
  }

  const latitude = location.coords.latitude;
  const longitude = location.coords.longitude;

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        My Current Location
      </Text>

      <Text>
        Latitude: {latitude}
      </Text>

      <Text>
        Longitude: {longitude}
      </Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >

        <Marker
          coordinate={{
            latitude: latitude,
            longitude: longitude,
          }}
          title="I am here"
        />

      </MapView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  map: {
    width: '90%',
    height: '70%',
    marginTop: 20,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

});