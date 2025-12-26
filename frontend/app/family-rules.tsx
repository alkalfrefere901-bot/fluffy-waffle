import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from './contexts/ThemeContext';

export default function FamilyRulesPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const rules = [
    '1. روح الأخوة والتعاون هي الأساس.',
    '2. (هام للبنات) ممنوع الرد على الخاص، ولا علاقة لنا بالمشاكل الشخصية.',
    '3. الشير مسموح مرة كل ساعتين فقط. ممنوع التكرار المبالغ فيه.',
    '4. التفاعل مع الفيديوهات حرية شخصية وليست إجبارية.',
    '5. للمذيع الحرية الكاملة في إدارته بثه (طرد، صعود جست، دعم).',
    '6. ممنوع تغيير شعار العائلة، وممنوع نشر بث لأي شخص خارج العائلة.',
    '7. يمنع منعاً باتاً أي فيديوهات إهانة داخل العائلة.'
  ];

  const profileTexts = [
    '🏃ج ـيشـ التركي🏆',
    '🎤Chat-Ezzat El-Turkey🏆'
  ];

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('تم النسخ', `تم نسخ النص: ${text}`);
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
        <Text style={styles.headerTitle}>دستور العائلة</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Motto */}
        <Text style={styles.motto}>شعارنا: كلنا إخوة ويد واحدة 🌷</Text>
        <View style={styles.divider} />

        {/* Rules List */}
        {rules.map((rule, index) => (
          <View key={index} style={styles.ruleItem}>
            <MaterialIcons name="circle" size={10} color={colors.warning} style={styles.bullet} />
            <Text style={styles.ruleText}>{rule}</Text>
          </View>
        ))}

        {/* Profile Text Section */}
        <View style={styles.profileSection}>
          <Text style={styles.profileTitle}>🔴 شروط الملف الشخصي (اضغط للنسخ):</Text>
          
          {profileTexts.map((text, index) => (
            <TouchableOpacity
              key={index}
              style={styles.copyableCard}
              onPress={() => copyToClipboard(text)}
              activeOpacity={0.7}
            >
              <MaterialIcons name="content-copy" size={15} color={colors.success} style={styles.copyIcon} />
              <Text style={styles.copyableText}>{text}</Text>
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
    padding: 15,
  },
  motto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.warning,
    textAlign: 'center',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 20,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    marginTop: 6,
    marginRight: 10,
  },
  ruleText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    textAlign: 'right',
  },
  profileSection: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.warning,
    borderRadius: 10,
    padding: 15,
  },
  profileTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 15,
  },
  copyableCard: {
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  copyIcon: {
    marginRight: 10,
  },
  copyableText: {
    fontSize: 16,
    color: colors.success,
    textAlign: 'center',
  },
});