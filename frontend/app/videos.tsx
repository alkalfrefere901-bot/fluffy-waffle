import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking, Alert, Image } from 'react-native';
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
      image: 'https://customer-assets.emergentagent.com/job_agency-reborn-1/artifacts/zdmr2u4g_Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A2%D9%A2%D9%A6-%D9%A2%D9%A0%D9%A0%D9%A2%D9%A1%D9%A4.jpg',
      color: '#EF5350',
      duration: 'الجزء الأول 1️⃣',
    },
    {
      id: 2,
      title: 'فيديو شرح البث الصوتي - الجزء الثاني',
      description: 'تكملة شرح طريقة العمل بالتفصيل',
      url: 'https://k.kwai.com/p/R3Cr6dKG',
      image: 'https://customer-assets.emergentagent.com/job_agency-reborn-1/artifacts/42n7cnq0_Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A2%D9%A2%D9%A6-%D9%A2%D9%A0%D9%A0%D9%A2%D9%A2%D9%A3.jpg',
      color: '#AB47BC',
      duration: 'الجزء الثاني 2️⃣',
    },
  ];

  const handleVideoPress = (video: any) => {
    Linking.openURL(video.url).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح الرابط');
    });
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-forward" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>فيديوهات لكامل الشرح عن الوكالة</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        
        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📌 فيديو شرح البث الصوتي وطريقة العمل كاملة صوت وصورة</Text>
        </View>

        {/* Videos List */}
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.videoCard}
            onPress={() => handleVideoPress(video)}
            activeOpacity={0.8}
          >
            {/* Video Thumbnail */}
            <View style={styles.thumbnailContainer}>
              <Image 
                source={{ uri: video.image }} 
                style={styles.thumbnail}
                resizeMode="cover"
              />
              <View style={styles.playOverlay}>
                <MaterialIcons name="play-circle-filled" size={50} color="#FFF" />
              </View>
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{video.duration}</Text>
              </View>
            </View>
            
            {/* Video Info */}
            <View style={styles.videoInfo}>
              <Text style={styles.videoTitle}>{video.title}</Text>
              <Text style={styles.videoDescription}>{video.description}</Text>
              
              <View style={styles.watchButton}>
                <MaterialIcons name="play-arrow" size={20} color="#FFF" />
                <Text style={styles.watchButtonText}>مشاهدة على كواي</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>👇👇👇👇👇👇👇👇</Text>
          <Text style={styles.instructionsText}>
            اضغط على الفيديو للمشاهدة مباشرة على كواي
          </Text>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <MaterialCommunityIcons name="lightbulb-on" size={24} color="#FFA500" />
            <Text style={styles.tipsTitle}>نصيحة مهمة</Text>
          </View>
          <Text style={styles.tipsText}>
            ننصحك بمشاهدة الفيديوهين بالترتيب لفهم شامل لطريقة العمل في الوكالة
          </Text>
        </View>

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
    backgroundColor: '#9C27B0',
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
    fontSize: 18,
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
  sectionHeader: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'right',
    lineHeight: 24,
  },
  videoCard: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  durationText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
    textAlign: 'right',
  },
  videoDescription: {
    fontSize: 14,
    color: '#AAA',
    marginBottom: 12,
    textAlign: 'right',
  },
  watchButton: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  watchButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  instructionsCard: {
    backgroundColor: '#2D2D2D',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  instructionsTitle: {
    fontSize: 18,
    color: '#FFF',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#FFF',
    textAlign: 'center',
  },
  tipsCard: {
    backgroundColor: '#3D3D1A',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFA500',
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
  tipsText: {
    fontSize: 14,
    color: '#FFF',
    lineHeight: 22,
    textAlign: 'right',
  },
});
