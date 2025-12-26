import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function AudioBroadcastScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const openKwaiVideo = () => {
    Linking.openURL('https://k.kwai.com/p/CLwZEv5T');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-forward" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>مذيعين البث الصوتي</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Main Title */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>بخصوص البث الصوتي</Text>
        </View>

        {/* Application Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 طريقة التقدم</Text>
          
          <Text style={styles.paragraph}>
            البث الصوتي لا يحتاج فيديو تعريفي نهائي
          </Text>
          
          <Text style={styles.paragraph}>
            فقط تواصل معنا وسنقوم برفع طلبك بالسيستم الصوتي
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
            <Text style={styles.videoButtonText}>شاهد فيديو طريقة القبول</Text>
          </TouchableOpacity>
        </View>

        {/* Work Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 طريقة العمل</Text>
          <Text style={styles.subTitle}>✅✅ طريقة العمل ✅✅</Text>
          
          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>1/</Text>
            <Text style={styles.ruleText}>
              افتح الايف بتاعك يومياً ساعة ونص متواصلين{'\n'}
              (تقدر تكمل ساعتين أو ثلاثة طول ما في عندك ناس بالايف)
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>2/</Text>
            <Text style={styles.ruleText}>
              لازم تلف على الناس بكواي تتعرف عليهم وتابعهم وترد المتابعات وتطلع تتكلم بأسلوب محترم عشان نجاحك من محبة الناس ليك
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>3/</Text>
            <Text style={styles.ruleText}>
              لو معاك تليفون تاني وبتعرف تلعب بتشحن عليه وتلعب وترمي المكسب على نفسك (مهم جداً تكون بتعرف تلعب لو مش بتعرف متشحنش خالص)
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>4/</Text>
            <Text style={styles.ruleText}>
              لو مش معاك تليفون تاني وعايز تلعب بحساب اللي بالوكالة يبقى الحل تتعرف على ناس ثقة وتلعب وترمي عليهم بشرط يردوا ليك الدعم بنفس قيمته (تبادل) ممكن كمان لضمان رجوع الدعم كامل (تتواصل معايا وتقولي عايز أعمل تبادل)
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>5/</Text>
            <Text style={styles.ruleText}>
              أي مذيع عايز يكسب فلوس ممنوع تفك الكوينات أو الدولارات ماسات لأن في حالة فكهم ماسات مش هتستلمهم فلوس
            </Text>
          </View>

          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>6/</Text>
            <Text style={styles.ruleText}>
              المذيع الذكي يقدر يحول جزء ماسات حتى يهادي إخواته اللي بيدخلوا ليه بماسات بسيطة كنوع من أنواع التهادي والود بينكم
            </Text>
          </View>

          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⛔ الوكالة غير مسئولة عن أي تبادل يتم بينك وبين المذيعين ده بيرجع ليك وحريتك وضمانك للشخص
            </Text>
          </View>
        </View>

        {/* Example Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>توضيح مختصر للي بيسأل اشتغل صوتي Kwai وكسب ازاي</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.exampleTitle}>🩸 مثال مختصر 🤩</Text>
          <Text style={styles.exampleText}>
            "مذيع نزل ليه 1000 ماسة" في غرفته على الكرسي بتاعه مش على المذيعين اللي عنده
          </Text>
          <Text style={styles.exampleText}>
            وقت يخرج من الايف بيوصل بمحفظته كوين بقيمة 4.5$
          </Text>
          <Text style={styles.exampleText}>
            ولما بيقفل 10 أيام وعشرين ساعة بيظهر بمهمتي كلمة استلام 1.5$
          </Text>

          <View style={styles.divider} />

          <Text style={styles.infoItem}>
            🩸 طيب لو حول الكوين أو الدولارات ماسات مش بترجع فلوس والصح تسحب فلوس وبراحتك طبعاً
          </Text>

          <View style={styles.divider} />

          <Text style={styles.infoItem}>
            🩸 في حالة حصلت على أقل من 1000 بتحصل على راتب أقل من دولار وكوين أقل
          </Text>

          <View style={styles.divider} />

          <Text style={styles.infoItem}>
            🩸 في حالة حصلت على أقل من 500 ماسة فمش هتاخد أي شيء غير كوينات مردود فقط
          </Text>

          <View style={styles.divider} />

          <View style={styles.noteBox}>
            <Text style={styles.noteTitle}>🩸 ملحوظة 🩸</Text>
            <Text style={styles.noteText}>
              لازم تحقق 10 أيام صحيحة و20 ساعة تحسب يطبقوا قرار الأيام والساعات لو حققت ماسات ومحققت الساعات والأيام مش هتاخد راتب
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.successText}>
            كل ما تحصل على ماسات أكتر كل ما تحصل على راتب أعلى تقدر تحقق 400 دولار وأكتر كمان
          </Text>

          <View style={styles.divider} />

          <Text style={styles.footerText}>أي استفسار تحت أمركم</Text>
          
          <Text style={styles.footerTextHighlight}>
            لمزيد من التوضيح تقدر تدخل إلى قسم الفيديوهات وتشاهد الشرح صوت وصورة
          </Text>

          {/* Videos Button */}
          <TouchableOpacity 
            style={styles.videosButton} 
            onPress={() => router.push('/videos')}
          >
            <MaterialIcons name="video-library" size={24} color="#FFF" />
            <Text style={styles.videosButtonText}>قسم الفيديوهات</Text>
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
    backgroundColor: '#FF6B35',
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
    color: '#FF6B35',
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
  subTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 15,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 24,
    marginBottom: 10,
  },
  videoButton: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  videoButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  ruleItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  ruleNumber: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginLeft: 8,
  },
  ruleText: {
    flex: 1,
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
  },
  warningBox: {
    backgroundColor: '#3D1A1A',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  warningText: {
    fontSize: 14,
    color: '#F44336',
    textAlign: 'right',
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#444',
    marginVertical: 12,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
    textAlign: 'center',
    marginBottom: 12,
  },
  exampleText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
    marginBottom: 8,
  },
  infoItem: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
  },
  noteBox: {
    backgroundColor: '#1A3D1A',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    lineHeight: 22,
  },
  successText: {
    fontSize: 14,
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: 'bold',
    lineHeight: 22,
  },
  footerText: {
    fontSize: 14,
    color: '#AAA',
    textAlign: 'center',
    marginTop: 12,
  },
  footerTextHighlight: {
    fontSize: 14,
    color: '#FFA500',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: 'bold',
  },
  videosButton: {
    backgroundColor: '#9C27B0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
  },
  videosButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
