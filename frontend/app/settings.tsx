import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function SettingsPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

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
      ],
    },
    {
      title: 'المساعدة',
      items: [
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
      console.log('Cannot open WhatsApp');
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
            <Text style={styles.profileName}>عضو جديد</Text>
            <Text style={styles.profileLevel}>عضو</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: '#66BB6A' }]} />
              <Text style={styles.statusText}>نشط</Text>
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

        {/* Support Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الدعم الفني</Text>
          <TouchableOpacity 
            style={styles.supportCard}
            onPress={() => {
              Linking.openURL('tel:+96176084582').catch(() => {
                Alert.alert('خطأ', 'لا يمكن إجراء المكالمة');
              });
            }}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#66BB6A20' }]}>
              <MaterialIcons name="phone" size={24} color="#66BB6A" />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportLabel}>للتواصل مع دعم التطبيق</Text>
              <Text style={styles.supportPhone}>+96176084582</Text>
            </View>
            <MaterialIcons name="call" size={24} color={colors.success} />
          </TouchableOpacity>
        </View>

        {/* Share App Link */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>مشاركة التطبيق</Text>
          <TouchableOpacity 
            style={styles.shareCard}
            onPress={async () => {
              const appUrl = 'https://agency-reborn-1.preview.emergentagent.com';
              const shareData = {
                title: 'تطبيق وكالة عزّت التركي',
                text: '📱 تطبيق وكالة عزّت التركي\n\n🔗 حمّل التطبيق الآن:\n',
                url: appUrl,
              };

              try {
                // Try to use native Web Share API
                if (typeof navigator !== 'undefined' && navigator.share) {
                  await navigator.share(shareData);
                } else {
                  // Fallback to clipboard copy
                  const Clipboard = await import('expo-clipboard');
                  await Clipboard.setStringAsync(appUrl);
                  Alert.alert('تم النسخ!', 'تم نسخ رابط التطبيق. يمكنك الآن مشاركته عبر واتساب أو أي تطبيق آخر.');
                }
              } catch (error: any) {
                // User cancelled share or error occurred
                if (error.name !== 'AbortError') {
                  // If share was cancelled, don't show error
                  // Otherwise, fallback to copy
                  const Clipboard = await import('expo-clipboard');
                  await Clipboard.setStringAsync(appUrl);
                  Alert.alert('تم النسخ!', 'تم نسخ رابط التطبيق بنجاح');
                }
              }
            }}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.info + '20' }]}>
              <MaterialIcons name="share" size={24} color={colors.info} />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportLabel}>شارك التطبيق مع الأعضاء</Text>
              <Text style={styles.appLink} numberOfLines={1}>kwai-family.preview.emergentagent.com</Text>
            </View>
            <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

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
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.success + '40',
  },
  supportInfo: {
    flex: 1,
  },
  supportLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'right',
    marginBottom: 6,
  },
  supportPhone: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'right',
  },
  shareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.info + '40',
  },
  appLink: {
    fontSize: 13,
    color: colors.info,
    textAlign: 'right',
    fontWeight: '600',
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
