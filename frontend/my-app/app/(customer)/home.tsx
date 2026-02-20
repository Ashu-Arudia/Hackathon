import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";

interface Shop {
  id: string;
  name: string;
  image: string;
  distance: string;
  rating: number;
  isOpen: boolean;
}

export default function NearbyShopsScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  const [shops] = useState<Shop[]>([
    {
      id: "1",
      name: "Sharma Chaat",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
      distance: "200m",
      rating: 4.5,
      isOpen: true,
    },
    {
      id: "2",
      name: "Raju Momos",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
      distance: "350m",
      rating: 4.2,
      isOpen: true,
    },
    {
      id: "3",
      name: "Anita Kirana Store",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
      distance: "500m",
      rating: 4.8,
      isOpen: false,
    },
  ]);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    let userLocation = await Location.getCurrentPositionAsync({});
    setLocation(userLocation);
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white px-2 pt-6">
      <Text className="text-2xl font-bold mb-4">Nearby Shops Around You</Text>

      <FlatList
        data={shops}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row bg-white rounded-2xl mb-4 shadow-sm overflow-hidden">
            <Image
              source={{ uri: item.image }}
              className="w-28 h-28"
              resizeMode="cover"
            />

            <View className="flex-1 p-3 justify-center">
              <Text className="text-lg font-semibold">{item.name}</Text>

              <Text className="text-gray-500 mt-1">📍 {item.distance}</Text>

              <Text className="mt-1">⭐ {item.rating}</Text>

              <Text
                className={`mt-1 font-medium ${
                  item.isOpen ? "text-green-600" : "text-red-500"
                }`}
              >
                {item.isOpen ? "Open Now" : "Closed"}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
