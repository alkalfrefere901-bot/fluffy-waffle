import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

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
      title: 'فيديوهات لكامل الشرح عن الوكالة',
      icon: 'movie-creation',
      iconLibrary: 'MaterialIcons',
      color: '#AB47BC',
      route: '/videos'
    },
    {
      title: 'دليل التطبيق',
      icon: 'book-open-variant',
      iconLibrary: 'MaterialCommunityIcons',
      color: '#26A69A',
      route: '/app-guide'
    }
  ];

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header with Logo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/settings')} style={styles.settingsButton}>
          <MaterialIcons name="settings" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تطبيق وكالة عزت</Text>
        {/* Agency Logo - Under Title */}
        <View style={styles.headerLogoContainer}>
          <Image
            source={{ uri: 'https://customer-assets.emergentagent.com/job_kwai-family/artifacts/53tlynet_Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A2%D9%A2%D9%A6-%D9%A1%D9%A8%D9%A2%D9%A1%D9%A4%D9%A8.png' }}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>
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
                <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Logo */}
        <View style={styles.footer}>
          <MaterialIcons name="shield" size={50} color={colors.textSecondary} style={styles.footerIcon} />
          <Text style={styles.footerText}>تطبيق وكالة عزت</Text>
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
  logoContainer: {
    alignItems: 'center',
    marginVertical: 30,
    paddingHorizontal: 20,
  },
  logoImage: {
    width: 250,
    height: 250,
    borderRadius: 125,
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