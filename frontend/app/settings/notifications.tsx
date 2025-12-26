import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../contexts/ThemeContext';
import { useApp } from '../contexts/AppContext';

export default function NotificationsPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { appSettings, updateAppSettings } = useApp();

  const handleToggle = (key: string, value: boolean) => {
    updateAppSettings({
      notifications: {
        ...appSettings.notifications,
        [key]: value,
      },
    });
  };

  const notificationSettings = [
    {
      key: 'enabled',
      label: 'تفعيل الإشعارات',
      description: 'استلام جميع الإشعارات',
      icon: 'notifications',
      color: colors.primary,
    },
    {
      key: 'updates',
      label: 'إشعارات التحديثات',
      description: 'إشعار عند توفر تحديث جديد',
      icon: 'system-update',
      color: colors.info,
    },
    {
      key: 'tips',
      label: 'التعليمات والنصائح',
      description: 'نصائح يومية لتحسين الأداء',
      icon: 'lightbulb',
      color: colors.warning,
    },
    {
      key: 'important',
      label: 'التنبيهات المهمة',
      description: 'إعلانات مهمة من الوكالة',
      icon: 'priority-high',
      color: colors.error,
    },
  ];

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الإشعارات</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.infoCard}>
          <MaterialIcons name="info" size={24} color={colors.info} />
          <Text style={styles.infoText}>
            اضبط الإشعارات لتبقى على اطلاع بآخر التحديثات والنصائح
          </Text>
        </View>

        {notificationSettings.map((setting, index) => (
          <View key={index} style={styles.settingCard}>
            <View style={[styles.iconContainer, { backgroundColor: setting.color + '20' }]}>
              <MaterialIcons name={setting.icon as any} size={24} color={setting.color} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{setting.label}</Text>
              <Text style={styles.settingDescription}>{setting.description}</Text>
            </View>
            <Switch
              value={appSettings.notifications[setting.key as keyof typeof appSettings.notifications]}
              onValueChange={(value) => handleToggle(setting.key, value)}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={appSettings.notifications[setting.key as keyof typeof appSettings.notifications] ? '#FFF' : '#f4f3f4'}
            />
          </View>
        ))}

        <View style={styles.noteCard}>
          <MaterialIcons name="notifications-active" size={20} color={colors.warning} />
          <Text style={styles.noteText}>
            ملاحظة: ستصلك الإشعارات المهمة حتى لو كانت الإشعارات معطلة
          </Text>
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
  infoCard: {
    backgroundColor: colors.info + '20',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.info + '30',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    marginRight: 12,
    textAlign: 'right',
  },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'right',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  noteCard: {
    backgroundColor: colors.warning + '15',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
    marginRight: 8,
    textAlign: 'right',
  },
});