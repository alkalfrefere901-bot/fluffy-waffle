import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../contexts/ThemeContext';
import { useApp } from '../contexts/AppContext';

export default function AppearancePage() {
  const router = useRouter();
  const { colors, isDark, themeMode, toggleTheme } = useTheme();
  const { appSettings, updateAppSettings } = useApp();

  const fontSizes = [
    { value: 'small', label: 'صغير' },
    { value: 'medium', label: 'متوسط' },
    { value: 'large', label: 'كبير' },
  ];

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>المظهر والثيم</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الوضع</Text>
          
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <MaterialIcons name="brightness-6" size={24} color={colors.warning} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>الوضع الداكن</Text>
                <Text style={styles.settingSubtitle}>{isDark ? 'مفعّل' : 'غير مفعّل'}</Text>
              </View>
              <Switch
                value={themeMode === 'dark'}
                onValueChange={(value) => toggleTheme(value ? 'dark' : 'light')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDark ? '#FFF' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>حجم الخط</Text>
          <View style={styles.fontSizeContainer}>
            {fontSizes.map((size) => (
              <TouchableOpacity
                key={size.value}
                style={[
                  styles.fontSizeOption,
                  appSettings.appearance.fontSize === size.value && styles.fontSizeOptionActive,
                ]}
                onPress={() => updateAppSettings({ appearance: { ...appSettings.appearance, fontSize: size.value as any } })}
              >
                <Text style={[
                  styles.fontSizeLabel,
                  appSettings.appearance.fontSize === size.value && styles.fontSizeLabelActive,
                ]}>
                  {size.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المؤثرات البصرية</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <MaterialIcons name="animation" size={24} color={colors.info} />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>الحركات الانتقالية</Text>
                <Text style={styles.settingSubtitle}>
                  {appSettings.appearance.animations ? 'مفعّلة' : 'معطّلة'}
                </Text>
              </View>
              <Switch
                value={appSettings.appearance.animations}
                onValueChange={(value) => updateAppSettings({ appearance: { ...appSettings.appearance, animations: value } })}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={appSettings.appearance.animations ? '#FFF' : '#f4f3f4'}
              />
            </View>
          </View>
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
  fontSizeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  fontSizeOption: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  fontSizeOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '20',
  },
  fontSizeLabel: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
  },
  fontSizeLabelActive: {
    fontWeight: 'bold',
    color: colors.primary,
  },
});