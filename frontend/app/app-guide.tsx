import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../contexts/ThemeContext';
import { useApp } from '../contexts/AppContext';

export default function AppGuidePage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { motivationalMessage } = useApp();

  const sections = [
    {
      icon: 'book-open-variant',
      iconLib: 'MaterialCommunityIcons',
      title: 'دليل شامل خطوة بخطوة',
      content: 'هذا التطبيق وُجد ليساعدك من أول دخولك إلى الوكالة وحتى بناء اسمك بقوة على منصة كواي.\nشرح واضح، منظّم، وسهل التطبيق، لتعرف ما عليك فعله في كل مرحلة بدون تشتّت.',
      emoji: '📘',
    },
    {
      icon: 'diamond',
      iconLib: 'MaterialCommunityIcons',
      title: 'ميزات الوكالة بشرح مبسّط',
      content: 'ستتعرّف هنا على ميزات وكالة عزّت التركي بطريقة بسيطة وواضحة،\nمع توضيح كيف تستفيد منها عملياً، وما هو دورك داخل الوكالة لتحقيق أفضل النتائج.',
      emoji: '💎',
    },
    {
      icon: 'trophy',
      iconLib: 'MaterialIcons',
      title: 'نظام تحفيز وتطوير',
      content: 'التطبيق يركّز على التطوير المستمر وبناء عقلية صانع محتوى ناجح.\nإرشادات ونصائح تساعدك على الاستمرار، تحسين الأداء، ورفع مستواك خطوة بخطوة.',
      emoji: '🏆',
    },
    {
      icon: 'account-group',
      iconLib: 'MaterialCommunityIcons',
      title: 'روح العائلة والدعم',
      content: 'وكالة عزّت التركي تقوم على التعاون والدعم المتبادل.\nهنا ستشعر بأنك جزء من فريق واحد، لأن النجاح الحقيقي يبدأ بروح العائلة وليس بالعمل الفردي.',
      emoji: '🤝',
    },
    {
      icon: 'star',
      iconLib: 'MaterialIcons',
      title: 'لماذا هذا التطبيق مختلف؟',
      content: 'لأنه مخصّص لأعضاء الوكالة فقط،\nيعتمد على التجربة الواقعية،\nويقدّم محتوى موجّهاً يساعدك على التقدّم بثبات ووضوح.',
      emoji: '⭐',
    },
    {
      icon: 'crown',
      iconLib: 'MaterialCommunityIcons',
      title: 'أنت هنا لأنك اخترت التميّز',
      content: 'وجودك في هذا التطبيق يعني أنك اخترت التطوّر والالتزام.\nهذا الدليل خُلق ليكون مرجعك،\nويرافقك في رحلتك نحو النجاح على منصة كواي بثقة واستمرارية 🚀',
      emoji: '👑',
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
        {/* Motivational Message */}
        <View style={styles.motivationalCard}>
          <MaterialCommunityIcons name="fire" size={32} color={colors.warning} />
          <Text style={styles.motivationalText}>{motivationalMessage}</Text>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEmoji}>🌟</Text>
          <Text style={styles.welcomeTitle}>مرحباً في دليلك الشامل</Text>
          <Text style={styles.welcomeDescription}>
            هذا الدليل يحتوي على كل ما تحتاجه للنجاح في وكالة عزّت التركي
          </Text>
        </View>

        {/* Sections */}
        {sections.map((section, index) => (
          <View key={index} style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionEmoji}>{section.emoji}</Text>
              {section.iconLib === 'MaterialIcons' ? (
                <MaterialIcons name={section.icon as any} size={28} color={colors.primary} />
              ) : (
                <MaterialCommunityIcons name={section.icon as any} size={28} color={colors.primary} />
              )}
            </View>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionContent}>{section.content}</Text>
          </View>
        ))}

        {/* Quick Tips */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <MaterialIcons name="lightbulb" size={24} color={colors.warning} />
            <Text style={styles.tipsTitle}>نصائح سريعة للبداية</Text>
          </View>
          {[
            'اقرأ جميع القوانين بعناية',
            'تواصل مع الوكيل عبر الواتساب',
            'شاهد الفيديوهات التعليمية بانتظام',
            'كن نشطاً وملتزماً بالتارجت',
            'استفد من دعم العائلة',
          ].map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <MaterialIcons name="check-circle" size={20} color={colors.success} />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        {/* Call to Action */}
        <View style={styles.ctaCard}>
          <MaterialCommunityIcons name="rocket-launch" size={48} color={colors.primary} />
          <Text style={styles.ctaTitle}>ابدأ رحلتك الآن!</Text>
          <Text style={styles.ctaDescription}>
            استخدم القائمة الرئيسية للتنقل بين الأقسام المختلفة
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
  motivationalCard: {
    backgroundColor: colors.warning + '20',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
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
  welcomeCard: {
    backgroundColor: colors.card,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  welcomeDescription: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionEmoji: {
    fontSize: 28,
    marginLeft: 12,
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
  tipsCard: {
    backgroundColor: colors.success + '20',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.success + '30',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    marginRight: 10,
    textAlign: 'right',
  },
  ctaCard: {
    backgroundColor: colors.primary + '15',
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 2,
    borderColor: colors.primary + '30',
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  ctaDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});