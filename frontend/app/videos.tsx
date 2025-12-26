import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function VideosPage() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const videos = [
    {
      id: 1,
      title: 'فيديو شرح البث الصوتي - الجزء الأول',
      description: 'شرح طريقة العمل كاملة صوت وصورة',
      url: 'https://k.kwai.com/p/HANPrCsi',
      icon: 'play-circle',
      color: '#EF5350',
      duration: 'الجزء 1️⃣',
    },
    {
      id: 2,
      title: 'فيديو شرح البث الصوتي - الجزء الثاني',
      description: 'تكملة شرح طريقة العمل بالتفصيل',
      url: 'https://k.kwai.com/p/R3Cr6dKG',
      icon: 'play-circle',
      color: '#AB47BC',
      duration: 'الجزء 2️⃣',
    },
  ];

  const handleVideoPress = (video: any) => {
    Alert.alert(
      video.title,
      'اختر الإجراء',
      [
        {
          text: 'فتح الفيديو',
          onPress: () => {
            Linking.openURL(video.url).catch(() => {
              Alert.alert('خطأ', 'لا يمكن فتح الرابط');
            });
          },
        },
        {
          text: 'نسخ الرابط',
          onPress: async () => {
            // Note: expo-clipboard is already installed
            const Clipboard = await import('expo-clipboard');
            await Clipboard.setStringAsync(video.url);
            Alert.alert('تم النسخ!', 'تم نسخ رابط الفيديو');
          },
        },
        {
          text: 'إلغاء',
          style: 'cancel',
        },
      ]
    );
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
        <Text style={styles.headerTitle}>فيديوهات لكامل الشرح عن الوكالة</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <MaterialCommunityIcons name="video-box" size={32} color={colors.primary} />
          <Text style={styles.infoBannerText}>
            شاهد الفيديوهات التعليمية لفهم طريقة العمل في الوكالة بالتفصيل
          </Text>
        </View>

        {/* Video Section Title */}
        <View style={styles.sectionHeader}>
          <MaterialIcons name="movie" size={24} color={colors.warning} />
          <Text style={styles.sectionTitle}>شرح البث الصوتي وطريقة العمل</Text>
        </View>

        {/* Videos List */}
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.videoCard}
            onPress={() => handleVideoPress(video)}
            activeOpacity={0.8}
          >
            <View style={[styles.videoIconContainer, { backgroundColor: video.color + '20' }]}>
              <MaterialIcons name={video.icon as any} size={48} color={video.color} />
            </View>
            
            <View style={styles.videoInfo}>
              <View style={styles.videoDurationBadge}>
                <Text style={styles.videoDurationText}>{video.duration}</Text>
              </View>
              <Text style={styles.videoTitle}>{video.title}</Text>
              <Text style={styles.videoDescription}>{video.description}</Text>
              
              <View style={styles.videoActions}>
                <View style={styles.playButton}>
                  <MaterialIcons name="play-arrow" size={18} color="#FFF" />
                  <Text style={styles.playButtonText}>مشاهدة الآن</Text>
                </View>
              </View>
            </View>

            <MaterialIcons name="arrow-forward-ios" size={20} color={colors.textSecondary} style={styles.arrowIcon} />
          </TouchableOpacity>
        ))}

        {/* Instructions Card */}
        <View style={styles.instructionsCard}>
          <View style={styles.instructionsHeader}>
            <MaterialIcons name="info" size={24} color={colors.info} />
            <Text style={styles.instructionsTitle}>كيفية المشاهدة</Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>1</Text>
            <Text style={styles.instructionText}>اضغط على الفيديو الذي تريد مشاهدته</Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>2</Text>
            <Text style={styles.instructionText}>اختر "فتح الفيديو" للمشاهدة مباشرة</Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>3</Text>
            <Text style={styles.instructionText}>أو اختر "نسخ الرابط" لمشاركته</Text>
          </View>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <MaterialCommunityIcons name="lightbulb-on" size={24} color={colors.warning} />
            <Text style={styles.tipsTitle}>نصيحة مهمة</Text>
          </View>
          <Text style={styles.tipsText}>
            ننصحك بمشاهدة الفيديوهين بالترتيب لفهم شامل لطريقة العمل في الوكالة
          </Text>
        </View>

        {/* Contact Card */}
        <TouchableOpacity 
          style={styles.contactCard}
          onPress={() => {
            Linking.openURL('https://wa.me/201008072230');
          }}
        >
          <MaterialCommunityIcons name="whatsapp" size={28} color="#25D366" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>هل لديك استفسار؟</Text>
            <Text style={styles.contactText}>تواصل مع الوكيل عبر الواتساب</Text>
          </View>
          <MaterialIcons name="arrow-forward-ios" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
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
    fontSize: 18,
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
  infoBanner: {
    backgroundColor: colors.primary + '20',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  infoBannerText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    marginRight: 12,
    textAlign: 'right',
    lineHeight: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  videoCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  videoIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  videoInfo: {
    flex: 1,
  },
  videoDurationBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  videoDurationText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
    textAlign: 'right',
  },
  videoDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
    textAlign: 'right',
  },
  videoActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  playButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  playButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: 'bold',
    marginRight: 4,
  },
  arrowIcon: {
    marginLeft: 8,
  },
  instructionsCard: {
    backgroundColor: colors.info + '15',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.info + '30',
  },
  instructionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  instructionNumber: {
    backgroundColor: colors.info,
    color: '#FFF',
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    lineHeight: 28,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    textAlign: 'right',
  },
  tipsCard: {
    backgroundColor: colors.warning + '15',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  tipsText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
    textAlign: 'right',
  },
  contactCard: {
    backgroundColor: '#25D366' + '20',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#25D366' + '30',
  },
  contactInfo: {
    flex: 1,
    marginRight: 12,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
    textAlign: 'right',
  },
  contactText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'right',
  },
});
