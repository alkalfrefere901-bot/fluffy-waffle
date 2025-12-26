import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function AppGuidePage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const sections = [
    {
      icon: 'book-open-variant',
      title: 'دليل شامل خطوة بخطوة',
      content: 'هذا التطبيق وُجد ليساعدك من أول دخولك إلى الوكالة وحتى بناء اسمك بقوة على منصة كواي.\nشرح واضح، منظّم، وسهل التطبيق، لتعرف ما عليك فعله في كل مرحلة بدون تشتّت.',
    },
    {
      icon: 'diamond',
      title: 'ميزات الوكالة بشرح مبسّط',
      content: 'ستتعرّف هنا على ميزات وكالة عزّت التركي بطريقة بسيطة وواضحة،\nمع توضيح كيف تستفيد منها عملياً، وما هو دورك داخل الوكالة لتحقيق أفضل النتائج.',
    },
    {
      icon: 'trophy',
      title: 'نظام تحفيز وتطوير',
      content: 'التطبيق يركّز على التطوير المستمر وبناء عقلية صانع محتوى ناجح.\nإرشادات ونصائح تساعدك على الاستمرار، تحسين الأداء، ورفع مستواك خطوة بخطوة.',
    },
    {
      icon: 'account-group',
      title: 'روح العائلة والدعم',
      content: 'وكالة عزّت التركي تقوم على التعاون والدعم المتبادل.\nهنا ستشعر بأنك جزء من فريق واحد، لأن النجاح الحقيقي يبدأ بروح العائلة وليس بالعمل الفردي.',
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
        <Text style={styles.headerTitle}>دليل التطبيق</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>مرحباً في دليلك الشامل</Text>
          <Text style={styles.welcomeText}>
            هذا الدليل يحتوي على كل ما تحتاجه للنجاح في وكالة عزّت التركي
          </Text>
        </View>

        {sections.map((section, index) => (
          <View key={index} style={styles.sectionCard}>
            <MaterialCommunityIcons name={section.icon as any} size={28} color={colors.primary} style={styles.sectionIcon} />
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionContent}>{section.content}</Text>
          </View>
        ))}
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
  welcomeCard: {
    backgroundColor: colors.card,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  sectionCard: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionIcon: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'right',
  },
  sectionContent: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
    textAlign: 'right',
  },
});