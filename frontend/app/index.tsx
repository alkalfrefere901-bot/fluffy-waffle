import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';
import { useApp } from './contexts/AppContext';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { motivationalMessage } = useApp();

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
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>تطبيق وكالة عزت</Text>
        <TouchableOpacity onPress={() => router.push('/settings')} style={styles.settingsButton}>
          <MaterialIcons name="settings" size={28} color="#FFF" />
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

        {/* Daily Motivational Message */}
        {motivationalMessage && (
          <TouchableOpacity style={styles.motivationalCard}>
            <MaterialCommunityIcons name="fire" size={24} color="#FFA726" />
            <Text style={styles.motivationalText}>{motivationalMessage}</Text>
          </TouchableOpacity>
        )}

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
  motivationalCard: {
    backgroundColor: colors.warning + '20',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  motivationalText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 12,
    textAlign: 'right',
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
