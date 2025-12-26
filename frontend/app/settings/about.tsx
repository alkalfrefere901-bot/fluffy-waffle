import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking, Share, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../contexts/ThemeContext';

export default function AboutPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const handleShare = async () => {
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
        // Fallback to React Native Share
        await Share.share({
          message: `📱 تطبيق وكالة عزّت التركي\n\n🔗 حمّل التطبيق الآن:\n${appUrl}\n\n🏆 وكالة عزّت التركي © 2025`,
        });
      }
    } catch (error: any) {
      // User cancelled or error - show copy fallback
      if (error.name !== 'AbortError') {
        const Clipboard = await import('expo-clipboard');
        await Clipboard.setStringAsync(appUrl);
        Alert.alert('تم النسخ!', 'تم نسخ رابط التطبيق بنجاح');
      }
    }
  };

  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/201008072230');
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>حول التطبيق</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.logoSection}>
          <MaterialIcons name="shield" size={100} color={colors.primary} />
          <Text style={styles.appTitle}>تطبيق وكالة عزت</Text>
          <Text style={styles.appVersion}>الإصدار 1.0.0</Text>
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionTitle}>نبذة عن التطبيق</Text>
          <Text style={styles.descriptionText}>
            تطبيق رسمي مخصص لأعضاء وكالة عزّت التركي على منصة كواي. يوفر لك جميع القوانين، الإرشادات، والمعلومات التي تحتاجها للنجاح وبناء اسمك بقوة.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoValue}>وكالة عزّت التركي</Text>
            <Text style={styles.infoLabel}>اسم الوكالة</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoValue}>2025</Text>
            <Text style={styles.infoLabel}>سنة التأسيس</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.actionButton} onPress={handleWhatsApp}>
          <MaterialCommunityIcons name="whatsapp" size={24} color="#25D366" />
          <Text style={styles.actionText}>تواصل مع الوكالة</Text>
          <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <MaterialIcons name="share" size={24} color={colors.info} />
          <Text style={styles.actionText}>مشاركة التطبيق</Text>
          <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        {/* App Link */}
        <View style={styles.linkCard}>
          <View style={styles.linkHeader}>
            <MaterialIcons name="link" size={24} color={colors.primary} />
            <Text style={styles.linkTitle}>رابط التطبيق</Text>
          </View>
          <TouchableOpacity 
            style={styles.linkContent}
            onPress={async () => {
              const appUrl = 'https://agency-reborn-1.preview.emergentagent.com';
              const Clipboard = await import('expo-clipboard');
              await Clipboard.setStringAsync(appUrl);
              Alert.alert('تم النسخ!', 'تم نسخ رابط التطبيق بنجاح');
            }}
          >
            <Text style={styles.linkText}>https://agency-reborn-1.preview.emergentagent.com</Text>
            <MaterialIcons name="content-copy" size={20} color={colors.primary} />
          </TouchableOpacity>
          <Text style={styles.linkHint}>اضغط لنسخ الرابط</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.copyrightText}>وكالة عزّت التركي © 2025</Text>
          <Text style={styles.rightsText}>جميع الحقوق محفوظة</Text>
          <Text style={styles.developedText}>تطوير: تيسلا 🚀</Text>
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
  logoSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 16,
  },
  appVersion: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  descriptionCard: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'right',
  },
  descriptionText: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
    textAlign: 'right',
  },
  infoCard: {
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginRight: 12,
    textAlign: 'right',
  },
  linkCard: {
    backgroundColor: colors.primary + '15',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.primary + '30',
  },
  linkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  linkContent: {
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  linkText: {
    flex: 1,
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    textAlign: 'right',
  },
  linkHint: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 20,
  },
  copyrightText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  rightsText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  developedText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});