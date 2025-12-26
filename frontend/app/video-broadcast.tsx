import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function VideoBroadcastScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const openKwaiVideo = () => {
    Linking.openURL('https://k.kwai.com/p/CLwZEv5T');
  };

  const openIntroVideo = () => {
    Linking.openURL('https://k.kwai.com/p/uCvKHZZI');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-forward" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>مذيعين البث المرئي</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Main Title */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>البث المرئي</Text>
        </View>

        {/* Application Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 طريقة التقدم</Text>
          
          <Text style={styles.paragraph}>
            البث المرئي يحتاج إلى فيديو تعريفي للبنات والشباب وتقوم بنشره بصفحتك سواء مخفي أو ظاهر
          </Text>

          <View style={styles.highlightBox}>
            <Text style={styles.highlightText}>
              (شاهد الفيديو لمعرفة ماذا تقول بالفيديو التعريفي)
            </Text>
          </View>

          {/* Intro Video Link */}
          <TouchableOpacity style={styles.introVideoButton} onPress={openIntroVideo}>
            <MaterialIcons name="play-circle-filled" size={24} color="#FFF" />
            <Text style={styles.videoButtonText}>طريقة تقديم فيديو تعريفي</Text>
          </TouchableOpacity>
          
          <Text style={styles.paragraph}>
            تواصل معنا وسنقوم برفع طلبك بالسيستم المرئي
          </Text>
          
          <Text style={styles.paragraph}>
            بعد ذلك ستصلك رسالة من إدارة كواي بعد مرور 48 ساعة
          </Text>
          
          <Text style={styles.paragraph}>
            ستجد الرسالة داخل أمن الرسائل الواردة من كواي
          </Text>
          
          <Text style={styles.paragraph}>
            بمجرد قبولك الرسالة مثل الفيديو الموضح لطريقة القبول ستكون قد انضممت إلى الوكالة
          </Text>

          {/* Video Link */}
          <TouchableOpacity style={styles.videoButton} onPress={openKwaiVideo}>
            <MaterialIcons name="play-circle-filled" size={24} color="#FFF" />
            <Text style={styles.videoButtonText}>فيديو طريقة قبول رسالة التفويض الجديدة للبث المرئي</Text>
          </TouchableOpacity>
        </View>

        {/* Important Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 ملاحظات مهمة</Text>
          
          <View style={styles.noteItem}>
            <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
            <Text style={styles.noteText}>
              الفيديو التعريفي يجب أن يكون واضح الصوت والصورة
            </Text>
          </View>

          <View style={styles.noteItem}>
            <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
            <Text style={styles.noteText}>
              يجب أن تعرف نفسك باسمك الحقيقي أو اسم الصفحة
            </Text>
          </View>

          <View style={styles.noteItem}>
            <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
            <Text style={styles.noteText}>
              اذكر أنك تريد الانضمام لوكالة عزت
            </Text>
          </View>

          <View style={styles.noteItem}>
            <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
            <Text style={styles.noteText}>
              مدة الفيديو من 15 ثانية إلى دقيقة
            </Text>
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 للتواصل والتقديم</Text>
          
          <Text style={styles.contactText}>
            تواصل معنا عبر الواتساب أو من خلال قسم "تواصل معنا" في التطبيق
          </Text>

          <TouchableOpacity 
            style={styles.contactButton} 
            onPress={() => router.push('/contact')}
          >
            <MaterialIcons name="headset-mic" size={24} color="#FFF" />
            <Text style={styles.contactButtonText}>تواصل معنا</Text>
          </TouchableOpacity>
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
    backgroundColor: '#E91E63',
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
    marginBottom: 20,
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E91E63',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'right',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 15,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 24,
    marginBottom: 10,
  },
  highlightBox: {
    backgroundColor: '#3D3D1A',
    borderRadius: 8,
    padding: 12,
    marginVertical: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  highlightText: {
    fontSize: 14,
    color: '#FFA500',
    textAlign: 'right',
    fontWeight: 'bold',
  },
  videoButton: {
    backgroundColor: '#E91E63',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  introVideoButton: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 16,
  },
  videoButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
    textAlign: 'center',
    flex: 1,
  },
  noteItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  noteText: {
    flex: 1,
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
    marginRight: 10,
  },
  contactText: {
    fontSize: 15,
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  contactButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
  },
  contactButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
