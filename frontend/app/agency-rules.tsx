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
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-forward" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>قوانين ومميزات الوكالة</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Security Alert Card */}
        <View style={styles.securityCard}>
          <View style={styles.securityHeader}>
            <MaterialIcons name="security" size={28} color="#F44336" />
            <Text style={styles.securityTitle}>🛑 تعميم أمني عاجل: حصّن حسابك</Text>
          </View>
          
          <Text style={styles.securityIntro}>
            حرصاً من إدارة وكالة عزت على سلامة حساباتكم، يرجى الالتزام بالبروتوكول الأمني التالي:
          </Text>

          <View style={styles.securityItem}>
            <MaterialIcons name="phone-android" size={22} color="#4CAF50" />
            <View style={styles.securityItemContent}>
              <Text style={styles.securityItemTitle}>الربط الآمن:</Text>
              <Text style={styles.securityItemText}>
                اعتمد حصراً على رقم الهاتف لتوثيق حسابك. تجنب الربط عبر الفيسبوك أو الإيميل لسهولة اختراقها.
              </Text>
            </View>
          </View>

          <View style={styles.securityItem}>
            <MaterialIcons name="vpn-key" size={22} color="#FF9800" />
            <View style={styles.securityItemContent}>
              <Text style={styles.securityItemTitle}>الخط الأحمر:</Text>
              <Text style={styles.securityItemText}>
                كود التحقق هو مفتاح خزنتك الشخصية. يُمنع منعاً باتاً مشاركته مع أي شخص، حتى لو كان مذيعاً أو مضيفاً مشهوراً.
              </Text>
            </View>
          </View>

          <View style={styles.warningBox}>
            <MaterialIcons name="warning" size={24} color="#F44336" />
            <Text style={styles.warningText}>
              تنويه هام: إدارة كواي وإدارة الوكالة لن تطلب منك الكود نهائياً تحت أي ظرف. من يطلب الكود هو محتال يحاول سرقة مجهودك.
            </Text>
          </View>

          <Text style={styles.securityFooter}>
            حمايتك مسؤوليتنا.. ووعيك هو سلاحك. 💪
          </Text>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>📌 اللائحة التنظيمية للوكالة</Text>

        {/* Rules */}
        {rules.map((rule, index) => (
          <View key={index} style={styles.ruleCard}>
            <View style={styles.ruleTitleContainer}>
              {rule.emoji && <Text style={styles.ruleEmoji}>{rule.emoji}</Text>}
              <Text style={styles.ruleTitle}>{rule.title}</Text>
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
    backgroundColor: '#1A1A1A',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
    paddingBottom: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 50 : 35,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  securityCard: {
    backgroundColor: '#2D1A1A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#F44336',
  },
  securityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  securityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F44336',
    marginRight: 10,
    textAlign: 'center',
    flex: 1,
  },
  securityIntro: {
    fontSize: 15,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 24,
    marginBottom: 16,
  },
  securityItem: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#3D2D2D',
    padding: 12,
    borderRadius: 10,
  },
  securityItemContent: {
    flex: 1,
    marginRight: 12,
  },
  securityItemTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'right',
    marginBottom: 4,
  },
  securityItemText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
  },
  warningBox: {
    backgroundColor: '#4D1A1A',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
    marginRight: 10,
  },
  securityFooter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'right',
    marginBottom: 16,
  },
  ruleCard: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  ruleTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ruleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFA500',
    flex: 1,
    textAlign: 'right',
  },
  ruleEmoji: {
    fontSize: 18,
    marginLeft: 8,
  },
  ruleContent: {
    fontSize: 14,
    color: '#FFF',
    lineHeight: 22,
    textAlign: 'right',
  },
});
