import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';
import { useApp } from './contexts/AppContext';

export default function SettingsPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { userProfile } = useApp();

  const settingsSections = [
    {
      title: 'الحساب',
      items: [
        {
          icon: 'account-circle',
          iconLib: 'MaterialCommunityIcons',
          label: 'الحساب والملف الشخصي',
          route: '/settings/profile',
          color: '#42A5F5',
        },
        {
          icon: 'bell',
          iconLib: 'MaterialCommunityIcons',
          label: 'الإشعارات',
          route: '/settings/notifications',
          color: '#FFA726',
        },
      ],
    },
    {
      title: 'المظهر والعرض',
      items: [
        {
          icon: 'palette',
          iconLib: 'MaterialIcons',
          label: 'المظهر والثيم',
          route: '/settings/appearance',
          color: '#AB47BC',
        },
        {
          icon: 'translate',
          iconLib: 'MaterialIcons',
          label: 'اللغة والمنطقة',
          route: '/settings/language',
          color: '#26A69A',
        },
      ],
    },
    {
      title: 'التطبيق',
      items: [
        {
          icon: 'settings-applications',
          iconLib: 'MaterialIcons',
          label: 'إعدادات التطبيق',
          route: '/settings/app-settings',
          color: '#66BB6A',
        },
        {
          icon: 'shield-check',
          iconLib: 'MaterialCommunityIcons',
          label: 'الخصوصية والأمان',
          route: '/settings/privacy',
          color: '#EF5350',
        },
      ],
    },
    {
      title: 'المساعدة',
      items: [
        {
          icon: 'help-circle',
          iconLib: 'MaterialCommunityIcons',
          label: 'المساعدة والدعم',
          route: '/settings/support',
          color: '#5C6BC0',
        },
        {
          icon: 'star',
          iconLib: 'MaterialIcons',
          label: 'التقييم والمشاركة',
          route: '/settings/rate',
          color: '#FFD54F',
        },
        {
          icon: 'info',
          iconLib: 'MaterialIcons',
          label: 'حول التطبيق',
          route: '/settings/about',
          color: '#78909C',
        },
      ],
    },
  ];

  const handleWhatsAppContact = () => {
    Linking.openURL('https://wa.me/201008072230').catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح الواتساب');
    });
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الإعدادات</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Profile Card */}
        <TouchableOpacity style={styles.profileCard} onPress={() => router.push('/settings/profile')}>
          <View style={styles.avatarContainer}>
            <MaterialIcons name="account-circle" size={60} color={colors.primary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userProfile.name}</Text>
            <Text style={styles.profileLevel}>{userProfile.membershipLevel}</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: userProfile.isActive ? '#66BB6A' : '#EF5350' }]} />
              <Text style={styles.statusText}>{userProfile.isActive ? 'نشط' : 'غير نشط'}</Text>
            </View>
          </View>
          <MaterialIcons name="edit" size={24} color={colors.textSecondary} />
        </TouchableOpacity>

        {/* WhatsApp Contact Button */}
        <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppContact}>
          <MaterialCommunityIcons name="whatsapp" size={24} color="#FFF" />
          <Text style={styles.whatsappText}>تواصل وتساب مع الوكيل</Text>
        </TouchableOpacity>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={styles.settingItem}
                onPress={() => router.push(item.route)}
              >
                <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                  {item.iconLib === 'MaterialIcons' ? (
                    <MaterialIcons name={item.icon as any} size={24} color={item.color} />
                  ) : (
                    <MaterialCommunityIcons name={item.icon as any} size={24} color={item.color} />
                  )}
                </View>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>تطبيق وكالة عزت</Text>
          <Text style={styles.versionText}>الإصدار 1.0.0</Text>
          <Text style={styles.copyrightText}>وكالة عزّت التركي © 2025</Text>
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
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    marginRight: 36,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  profileCard: {
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'right',
  },
  profileLevel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'right',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 6,
  },
  statusText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  whatsappText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginBottom: 12,
    textAlign: 'right',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    textAlign: 'right',
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  versionText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 8,
  },
});