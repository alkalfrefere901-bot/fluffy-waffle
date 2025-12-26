import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Image, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const menuItems = [
    {
      title: 'مذيعين البث الصوتي',
      icon: 'microphone',
      iconLibrary: 'FontAwesome5',
      color: '#FF6B35',
      route: '/audio-broadcast'
    },
    {
      title: 'مذيعين البث المرئي',
      icon: 'videocam',
      iconLibrary: 'Ionicons',
      color: '#E91E63',
      route: '/video-broadcast'
    },
    {
      title: 'قوانين ومميزات الوكالة',
      icon: 'gavel',
      iconLibrary: 'MaterialIcons',
      color: '#4CAF50',
      route: '/agency-rules'
    },
    {
      title: 'فيديوهات لكامل الشرح عن الوكالة',
      icon: 'play-circle',
      iconLibrary: 'FontAwesome5',
      color: '#9C27B0',
      route: '/videos'
    }
  ];

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/201008072230');
  };

  const openKwai = () => {
    Linking.openURL('https://k.kwai.com/u/@Ezzat-El-Turkey/1C13tdZQ');
  };

  const renderIcon = (item: any) => {
    const iconSize = 28;
    switch (item.iconLibrary) {
      case 'FontAwesome5':
        return <FontAwesome5 name={item.icon} size={iconSize} color={item.color} />;
      case 'Ionicons':
        return <Ionicons name={item.icon} size={iconSize} color={item.color} />;
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcons name={item.icon} size={iconSize} color={item.color} />;
      default:
        return <MaterialIcons name={item.icon} size={iconSize} color={item.color} />;
    }
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header Banner with Logo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/settings')} style={styles.settingsButton}>
          <MaterialIcons name="settings" size={24} color="#000" />
        </TouchableOpacity>
        
        {/* Small Logo */}
        <Image
          source={{ uri: 'https://customer-assets.emergentagent.com/job_kwai-family/artifacts/53tlynet_Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A2%D9%A2%D9%A6-%D9%A1%D9%A8%D9%A2%D9%A1%D9%A4%D9%A8.png' }}
          style={styles.headerLogo}
          resizeMode="contain"
        />
        
        <Text style={styles.headerTitle}>اهلا بكم</Text>
        <Text style={styles.headerSubtitle}>في دليل مذيعين Kwai</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Menu Cards */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuCard}
              onPress={() => router.push(item.route)}
              activeOpacity={0.7}
            >
              <View style={styles.menuCardContent}>
                <View style={styles.iconContainer}>
                  {renderIcon(item)}
                </View>
                <Text style={styles.menuCardTitle}>{item.title}</Text>
                <MaterialIcons name="chevron-left" size={24} color="#666" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <View style={styles.contactHeader}>
            <MaterialIcons name="headset-mic" size={24} color="#FFA500" />
            <Text style={styles.contactTitle}>تواصل معنا</Text>
          </View>
          
          {/* WhatsApp Button */}
          <TouchableOpacity 
            style={styles.whatsappButton}
            onPress={openWhatsApp}
            activeOpacity={0.8}
          >
            <FontAwesome5 name="whatsapp" size={24} color="#FFF" />
            <Text style={styles.contactButtonText}>التواصل على الواتس</Text>
          </TouchableOpacity>

          {/* Kwai Button */}
          <TouchableOpacity 
            style={styles.kwaiButton}
            onPress={openKwai}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="star-circle" size={24} color="#FFF" />
            <Text style={styles.contactButtonText}>التواصل على كواي</Text>
          </TouchableOpacity>
        </View>

        {/* App Guide Section */}
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => router.push('/app-guide')}
            activeOpacity={0.7}
          >
            <View style={styles.menuCardContent}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="book-open-variant" size={28} color="#26A69A" />
              </View>
              <Text style={styles.menuCardTitle}>دليل التطبيق</Text>
              <MaterialIcons name="chevron-left" size={24} color="#666" />
            </View>
          </TouchableOpacity>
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
    backgroundColor: '#FFA500',
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
    paddingBottom: 15,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    position: 'absolute',
    left: 16,
    top: Platform.OS === 'ios' ? 50 : 35,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  settingsButton: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 50 : 35,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 30,
  },
  menuContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  menuCard: {
    backgroundColor: '#2D2D2D',
    borderRadius: 12,
    marginBottom: 12,
  },
  menuCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3D3D3D',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  menuCardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'right',
  },
  contactSection: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#252525',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFA500',
    marginRight: 10,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  kwaiButton: {
    backgroundColor: '#FF5722',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
  },
  contactButtonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 12,
  },
});