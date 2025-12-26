import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function AppGuidePage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const guideItems = [
    {
      icon: 'rocket-launch',
      iconLibrary: 'MaterialIcons',
      title: 'مرحباً بك في وكالة عزت',
      content: 'هذا التطبيق مصمم لمساعدة أعضاء الوكالة على فهم القوانين والقواعد بشكل سهل وسريع.'
    },
    {
      icon: 'book-open-variant',
      iconLibrary: 'MaterialCommunityIcons',
      title: 'كيفية استخدام التطبيق',
      content: 'تصفح الأقسام المختلفة من الشاشة الرئيسية:\n• قوانين الوكالة الصارمة\n• دستور وقوانين العائلة\n• فيديوهات الشرح\n• دليل التطبيق (هذه الصفحة)'
    },
    {
      icon: 'gavel',
      iconLibrary: 'MaterialIcons',
      title: 'قوانين الوكالة',
      content: 'اقرأ بعناية جميع قوانين الوكالة لضمان الامتثال الكامل. هذه القوانين ملزمة لجميع الأعضاء.'
    },
    {
      icon: 'account-group',
      iconLibrary: 'MaterialCommunityIcons',
      title: 'دستور العائلة',
      content: 'تعرف على القيم والمبادئ التي تحكم العائلة. يمكنك نسخ شعار العائلة مباشرة من التطبيق.'
    },
    {
      icon: 'video-outline',
      iconLibrary: 'MaterialCommunityIcons',
      title: 'الفيديوهات التعليمية',
      content: 'شاهد فيديوهات شرح مفصلة عن الوكالة وكيفية العمل فيها.'
    },
    {
      icon: 'cog',
      iconLibrary: 'MaterialCommunityIcons',
      title: 'الإعدادات',
      content: 'من أيقونة الإعدادات في الزاوية اليمنى يمكنك:\n• تغيير المظهر (داكن/فاتح)\n• الوصول لمعلومات التواصل\n• معلومات التطبيق'
    },
    {
      icon: 'content-copy',
      iconLibrary: 'MaterialIcons',
      title: 'نسخ النصوص',
      content: 'يمكنك نسخ شعارات العائلة والروابط المهمة بضغطة واحدة من داخل التطبيق.'
    },
    {
      icon: 'help-circle-outline',
      iconLibrary: 'MaterialCommunityIcons',
      title: 'هل تحتاج مساعدة؟',
      content: 'للحصول على المساعدة، تواصل مع:\n• الوكيل عزت\n• المطور تيسلا\nستجد روابطهم في الإعدادات.'
    }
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
          <MaterialCommunityIcons name="book-open-page-variant" size={50} color={colors.info} />
          <Text style={styles.welcomeTitle}>دليل الاستخدام الشامل</Text>
          <Text style={styles.welcomeText}>
            تعرف على كيفية استخدام التطبيق والاستفادة من جميع ميزاته
          </Text>
        </View>

        {guideItems.map((item, index) => (
          <View key={index} style={styles.guideCard}>
            <View style={styles.guideHeader}>
              {item.iconLibrary === 'MaterialIcons' ? (
                <MaterialIcons name={item.icon as any} size={28} color={colors.info} />
              ) : (
                <MaterialCommunityIcons name={item.icon as any} size={28} color={colors.info} />
              )}
              <Text style={styles.guideTitle}>{item.title}</Text>
            </View>
            <Text style={styles.guideContent}>{item.content}</Text>
          </View>
        ))}

        {/* Tips Section */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <MaterialIcons name="lightbulb" size={24} color={colors.warning} />
            <Text style={styles.tipsTitle}>نصائح مهمة</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>اقرأ جميع القوانين بعناية قبل البدء</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>احفظ روابط التواصل المهمة</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>شاهد الفيديوهات التعليمية بانتظام</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>استخدم الوضع الذي يناسبك (داكن/فاتح)</Text>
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
    padding: 15,
  },
  welcomeCard: {
    backgroundColor: colors.card,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 12,
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  guideCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  guideTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 12,
    flex: 1,
    textAlign: 'right',
  },
  guideContent: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    textAlign: 'right',
  },
  tipsCard: {
    backgroundColor: colors.warning + '15',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tipBullet: {
    fontSize: 16,
    color: colors.warning,
    marginRight: 8,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    lineHeight: 22,
    textAlign: 'right',
  },
});