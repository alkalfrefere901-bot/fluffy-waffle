import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function ContactScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/201008072230');
  };

  const openKwai = () => {
    Linking.openURL('https://k.kwai.com/u/@Ezzat-El-Turkey/1C13tdZQ');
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
        
        {/* Title Section */}
        <View style={styles.titleSection}>
          <MaterialIcons name="headset-mic" size={70} color="#2196F3" />
          <Text style={styles.mainTitle}>نحن هنا لمساعدتك</Text>
          <Text style={styles.subtitle}>تواصل معنا في أي وقت</Text>
        </View>

        {/* Contact Buttons */}
        <View style={styles.buttonsContainer}>
          
          {/* WhatsApp Button */}
          <TouchableOpacity 
            style={styles.whatsappButton}
            onPress={openWhatsApp}
            activeOpacity={0.8}
          >
            <View style={styles.buttonIconContainer}>
              <FontAwesome5 name="whatsapp" size={32} color="#FFF" />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>التواصل على الواتس</Text>
              <Text style={styles.buttonSubtitle}>رد سريع ومباشر</Text>
            </View>
            <MaterialIcons name="chevron-left" size={28} color="#FFF" />
          </TouchableOpacity>

          {/* Kwai Button */}
          <TouchableOpacity 
            style={styles.kwaiButton}
            onPress={openKwai}
            activeOpacity={0.8}
          >
            <View style={styles.buttonIconContainer}>
              <MaterialCommunityIcons name="star-circle" size={32} color="#FFF" />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>التواصل على كواي</Text>
              <Text style={styles.buttonSubtitle}>تابعنا على كواي</Text>
            </View>
            <MaterialIcons name="chevron-left" size={28} color="#FFF" />
          </TouchableOpacity>

        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <MaterialIcons name="info-outline" size={24} color="#FFA500" />
          <Text style={styles.infoText}>
            سيتم الرد على استفساراتكم في أقرب وقت ممكن
          </Text>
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
    marginVertical: 30,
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
  buttonsContainer: {
    marginTop: 20,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  kwaiButton: {
    backgroundColor: '#FF5722',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
  },
  buttonIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonTextContainer: {
    flex: 1,
    marginHorizontal: 16,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'right',
  },
  buttonSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'right',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: '#2D2D2D',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#FFF',
    textAlign: 'right',
    marginRight: 12,
    lineHeight: 22,
  },
});
