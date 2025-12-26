import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function AgencyRulesPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const rules = [
    {
      title: '1. شروط التوثيق',
      content: 'التوثيق للمجتهدين فقط. يجب العمل لمدة 3 شهور متواصلة (أيام وساعات) وتحقيق التارجت بجدية.'
    },
    {
      title: '2. التوثيق السريع (VIP)',
      content: 'أي عضو يدخل حسابه 30,000 جوهرة، تتواصل الوكالة مع شركة كواي لتوثيق حسابه فوراً.',
      emoji: '🔥'
    },
    {
      title: '3. سياسة الحظر (Bans)',
      content: 'قرارات الحظر نهائية. لا يتم فك الحظر عن أي شخص نهائياً مهما كانت الأسباب.',
      emoji: '⛔'
    },
    {
      title: '4. خلفيات الروم',
      content: 'خلفيات الغرف تنزل للمذيع المجتهد فقط كهدية وتقدير لجهوده.',
      emoji: '🎁'
    },
    {
      title: '5. حماية الحساب',
      content: 'الوكالة غير مسؤولة عن سرقة الحسابات. إذا سُرق حسابك فهذه غلطتك. تذكر: "النصاب لا يجري إلا وراء الطماع".',
      emoji: '🛡️'
    },
    {
      title: '6. نطاق العمل',
      content: 'نحن وكالة بث صوتي ومرئي فقط. لسنا مسؤولين عن دعم الفيديوهات أو المشاهدات.'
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
        <Text style={styles.headerTitle}>اللائحة التنظيمية للوكالة</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {rules.map((rule, index) => (
          <View key={index} style={styles.ruleCard}>
            <View style={styles.ruleTitleContainer}>
              <Text style={styles.ruleTitle}>{rule.title}</Text>
              {rule.emoji && <Text style={styles.ruleEmoji}>{rule.emoji}</Text>}
            </View>
            <Text style={styles.ruleContent}>{rule.content}</Text>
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
    padding: 15,
  },
  ruleCard: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  ruleTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ruleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.warning,
    flex: 1,
    textAlign: 'right',
  },
  ruleEmoji: {
    fontSize: 18,
    marginLeft: 8,
  },
  ruleContent: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
    textAlign: 'right',
  },
});