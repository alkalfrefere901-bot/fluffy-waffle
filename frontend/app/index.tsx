import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const menuItems = [
    {
      title: 'مذيعين البث الصوتي',
      icon: 'microphone-alt',
      iconLibrary: 'FontAwesome5',
      color: '#FF6B35',
      route: '/audio-broadcast'
    },
    {
      title: 'مذيعين البث المرئي',
      icon: 'video',
      iconLibrary: 'FontAwesome5',
      color: '#E91E63',
      route: '/video-broadcast'
    },
    {
      title: 'قوانين ومميزات الوكالة',
      icon: 'gavel',
      iconLibrary: 'MaterialIcons',
      color: '#4CAF50',
      route: '/agency-rules'
    },
    {
      title: 'فيديوهات لكامل الشرح عن الوكالة',
      icon: 'play-circle',
      iconLibrary: 'FontAwesome5',
      color: '#9C27B0',
      route: '/videos'
    },
    {
      title: 'تواصل معنا',
      icon: 'headset',
      iconLibrary: 'MaterialIcons',
      color: '#2196F3',
      route: '/contact'
    }
  ];

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header Banner with Logo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/settings')} style={styles.settingsButton}>
          <MaterialIcons name="settings" size={24} color="#000" />
        </TouchableOpacity>
        
        {/* Small Logo */}
        <Image
          source={{ uri: 'https://customer-assets.emergentagent.com/job_kwai-family/artifacts/53tlynet_Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A2%D9%A2%D9%A6-%D9%A1%D9%A8%D9%A2%D9%A1%D9%A4%D9%A8.png' }}
          style={styles.headerLogo}
          resizeMode="contain"
        />
        
        <Text style={styles.headerTitle}>اهلا بكم</Text>
        <Text style={styles.headerSubtitle}>في دليل مذيعين Kwai</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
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
                <Text style={styles.menuCardTitle}>{item.title}</Text>
                <MaterialIcons name="chevron-left" size={24} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  headerLogoContainer: {
    alignItems: 'center',
  },
  headerLogo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: '#FFF',
  },
  settingsButton: {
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
    backgroundColor: colors.card,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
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
    color: colors.text,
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
    color: colors.textSecondary,
    fontSize: 14,
  },
});