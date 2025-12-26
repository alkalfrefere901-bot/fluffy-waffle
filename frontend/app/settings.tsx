import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, Linking, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from './contexts/ThemeContext';

export default function SettingsPage() {
  const router = useRouter();
  const { colors, isDark, themeMode, toggleTheme } = useTheme();

  const contacts = [
    {
      title: 'حساب الوكيل عزت',
      subtitle: 'اضغط لنسخ رابط كواي للوكيل',
      icon: 'person',
      iconLibrary: 'MaterialIcons',
      color: '#FFA726',
      link: 'https://k.kwai.com/u/@Ezzat-El-Turkey/Clu3S6se'
    },
    {
      title: 'حساب المطور (تيسلا)',
      subtitle: 'اضغط لنسخ رابط كواي للمطور',
      icon: 'code-tags',
      iconLibrary: 'MaterialCommunityIcons',
      color: '#42A5F5',
      link: 'https://k.kwai.com/u/@te7slaa/TtweF9CV'
    }
  ];

  const handleLinkPress = async (link: string, title: string) => {
    Alert.alert(
      'اختر الإجراء',
      title,
      [
        {
          text: 'نسخ الرابط',
          onPress: async () => {
            await Clipboard.setStringAsync(link);
            Alert.alert('تم النسخ!', 'تم نسخ الرابط! اذهب للصقه في المتصفح.');
          }
        },
        {
          text: 'فتح الرابط',
          onPress: () => {
            Linking.openURL(link).catch(() => {
              Alert.alert('خطأ', 'لا يمكن فتح الرابط');
            });
          }
        },
        {
          text: 'إلغاء',
          style: 'cancel'
        }
      ]
    );
  };

  const handleThemeChange = (value: boolean) => {
    toggleTheme(value ? 'dark' : 'light');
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
        {/* Theme Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المظهر</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <MaterialIcons name="brightness-6" size={24} color={colors.warning} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>الوضع الداكن</Text>
                <Text style={styles.settingSubtitle}>
                  {isDark ? 'مفعّل' : 'غير مفعّل'}
                </Text>
              </View>
              <Switch
                value={themeMode === 'dark'}
                onValueChange={handleThemeChange}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDark ? '#FFF' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        {/* Contacts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>معلومات التواصل</Text>
          {contacts.map((contact, index) => (
            <View key={index}>
              <TouchableOpacity
                style={styles.contactCard}
                onPress={() => handleLinkPress(contact.link, contact.title)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: contact.color + '20' }]}>
                  {contact.iconLibrary === 'MaterialIcons' ? (
                    <MaterialIcons name={contact.icon as any} size={40} color={contact.color} />
                  ) : (
                    <MaterialCommunityIcons name={contact.icon as any} size={40} color={contact.color} />
                  )}
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactTitle}>{contact.title}</Text>
                  <Text style={styles.contactSubtitle}>{contact.subtitle}</Text>
                </View>
                <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
              {index < contacts.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>تطبيق وكالة عزت</Text>
          <Text style={styles.appInfoText}>الإصدار 1.0.0</Text>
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
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginBottom: 12,
    textAlign: 'right',
  },
  settingCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'right',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
    textAlign: 'right',
  },
  contactSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 20,
    opacity: 0.6,
  },
  appInfoText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
});