import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';

export default function SettingsPage() {
  const router = useRouter();

  const contacts = [
    {
      title: 'حساب الوكيل عزت',
      subtitle: 'اضغط لنسخ رابط كواي للوكيل',
      icon: 'person',
      iconLibrary: 'MaterialIcons',
      color: '#FFA726',
      link: 'https://k.kwai.com/u/@Ezzat-El-Turkey/Clu3S6se'
    },
    {
      title: 'حساب المطور (تيسلا)',
      subtitle: 'اضغط لنسخ رابط كواي للمطور',
      icon: 'code-tags',
      iconLibrary: 'MaterialCommunityIcons',
      color: '#42A5F5',
      link: 'https://k.kwai.com/u/@te7slaa/TtweF9CV'
    }
  ];

  const handleLinkPress = async (link: string, title: string) => {
    Alert.alert(
      'اختر الإجراء',
      title,
      [
        {
          text: 'نسخ الرابط',
          onPress: async () => {
            await Clipboard.setStringAsync(link);
            Alert.alert('تم النسخ!', 'تم نسخ الرابط! اذهب للصقه في المتصفح.');
          }
        },
        {
          text: 'فتح الرابط',
          onPress: () => {
            Linking.openURL(link).catch(() => {
              Alert.alert('خطأ', 'لا يمكن فتح الرابط');
            });
          }
        },
        {
          text: 'إلغاء',
          style: 'cancel'
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>معلومات التواصل</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {contacts.map((contact, index) => (
          <View key={index}>
            <TouchableOpacity
              style={styles.contactCard}
              onPress={() => handleLinkPress(contact.link, contact.title)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: contact.color + '20' }]}>
                {contact.iconLibrary === 'MaterialIcons' ? (
                  <MaterialIcons name={contact.icon as any} size={40} color={contact.color} />
                ) : (
                  <MaterialCommunityIcons name={contact.icon as any} size={40} color={contact.color} />
                )}
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactTitle}>{contact.title}</Text>
                <Text style={styles.contactSubtitle}>{contact.subtitle}</Text>
              </View>
              <MaterialIcons name="arrow-forward-ios" size={18} color="#BDBDBD" />
            </TouchableOpacity>
            {index < contacts.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    backgroundColor: '#4A148C',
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
    padding: 20,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
    textAlign: 'right',
  },
  contactSubtitle: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#424242',
    marginVertical: 8,
  },
});