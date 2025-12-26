import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function ContactScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const openWhatsApp = () => {
    // Replace with actual WhatsApp number
    Linking.openURL('https://wa.me/1234567890');
  };

  const openKwaiProfile = () => {
    // Replace with actual Kwai profile link
    Linking.openURL('https://www.kwai.com/@ezzat_agency');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-forward" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تواصل معنا</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Main Title */}
        <View style={styles.titleSection}>
          <MaterialIcons name="headset-mic" size={60} color="#2196F3" />
          <Text style={styles.mainTitle}>نحن هنا لمساعدتك</Text>
          <Text style={styles.subtitle}>تواصل معنا في أي وقت</Text>
        </View>

        {/* WhatsApp Contact */}
        <TouchableOpacity style={styles.contactCard} onPress={openWhatsApp}>
          <View style={[styles.iconContainer, { backgroundColor: '#25D366' }]}>
            <FontAwesome5 name="whatsapp" size={30} color="#FFF" />
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>واتساب</Text>
            <Text style={styles.contactDescription}>تواصل معنا مباشرة عبر الواتساب</Text>
          </View>
          <MaterialIcons name="chevron-left" size={24} color="#666" />
        </TouchableOpacity>

        {/* Kwai Profile */}
        <TouchableOpacity style={styles.contactCard} onPress={openKwaiProfile}>
          <View style={[styles.iconContainer, { backgroundColor: '#FF6B35' }]}>
            <Text style={styles.kwaiIcon}>K</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>حساب كواي</Text>
            <Text style={styles.contactDescription}>تابعنا على كواي للمزيد من المحتوى</Text>
          </View>
          <MaterialIcons name="chevron-left" size={24} color="#666" />
        </TouchableOpacity>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>ساعات العمل</Text>
          <Text style={styles.infoText}>نحن متاحون على مدار الساعة</Text>
          <Text style={styles.infoText}>سيتم الرد على استفساراتكم في أقرب وقت</Text>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>الأسئلة الشائعة</Text>
          
          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>كيف أنضم للوكالة؟</Text>
            <Text style={styles.faqAnswer}>
              اختر نوع البث (صوتي أو مرئي) من الصفحة الرئيسية واتبع التعليمات
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>كم يستغرق قبول الطلب؟</Text>
            <Text style={styles.faqAnswer}>
              عادة يتم الرد خلال 48 ساعة من تقديم الطلب
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>هل البث الصوتي يحتاج فيديو تعريفي؟</Text>
            <Text style={styles.faqAnswer}>
              لا، البث الصوتي لا يحتاج فيديو تعريفي
            </Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  header: {
    backgroundColor: '#2196F3',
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
  titleSection: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#AAA',
    textAlign: 'center',
    marginTop: 8,
  },
  contactCard: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kwaiIcon: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  contactInfo: {
    flex: 1,
    marginHorizontal: 16,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'right',
  },
  contactDescription: {
    fontSize: 14,
    color: '#AAA',
    textAlign: 'right',
    marginTop: 4,
  },
  infoSection: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFA500',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  faqSection: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'center',
    marginBottom: 16,
  },
  faqItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'right',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#AAA',
    textAlign: 'right',
    lineHeight: 22,
  },
});
