import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
  const router = useRouter();

  const menuItems = [
    {
      title: 'قوانين الوكالة الصارمة',
      icon: 'gavel',
      iconLibrary: 'MaterialIcons',
      color: '#EF5350',
      route: '/agency-rules'
    },
    {
      title: 'دستور وقوانين العائلة',
      icon: 'account-group',
      iconLibrary: 'MaterialCommunityIcons',
      color: '#42A5F5',
      route: '/family-rules'
    },
    {
      title: 'معرض فيديوهات 3D',
      icon: 'movie-creation',
      iconLibrary: 'MaterialIcons',
      color: '#AB47BC',
      route: '/videos'
    }
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>وكالة عزت</Text>
        <TouchableOpacity onPress={() => router.push('/settings')} style={styles.infoButton}>
          <MaterialIcons name="info-outline" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Welcome Banner */}
        <View style={styles.banner}>
          <MaterialCommunityIcons name="party-popper" size={20} color="#000" style={styles.bannerIcon} />
          <Text style={styles.bannerText}>
            مبروك دخول الأعضاء الجدد إلى وكالة عزت.. أهلاً بكم في العائلة!
          </Text>
        </View>

        {/* Menu Cards */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuCard}
              onPress={() => router.push(item.route)}
              activeOpacity={0.7}
            >
              <View style={styles.menuCardContent}>
                {item.iconLibrary === 'MaterialIcons' ? (
                  <MaterialIcons name={item.icon as any} size={40} color={item.color} />
                ) : (
                  <MaterialCommunityIcons name={item.icon as any} size={40} color={item.color} />
                )}
                <Text style={styles.menuCardTitle}>{item.title}</Text>
                <MaterialIcons name="arrow-forward-ios" size={18} color="#BDBDBD" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Logo */}
        <View style={styles.footer}>
          <MaterialIcons name="shield" size={50} color="#757575" style={styles.footerIcon} />
          <Text style={styles.footerText}>Ezzat Agency App</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    backgroundColor: '#4A148C',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  infoButton: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 60 : 40,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  banner: {
    backgroundColor: '#FFA726',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerIcon: {
    marginRight: 8,
  },
  bannerText: {
    color: '#000',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  menuContainer: {
    padding: 20,
  },
  menuCard: {
    backgroundColor: '#2C2C2C',
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  menuCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  menuCardTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginLeft: 20,
    textAlign: 'right',
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
    opacity: 0.5,
  },
  footerIcon: {
    marginBottom: 8,
  },
  footerText: {
    color: '#757575',
    fontSize: 14,
  },
});