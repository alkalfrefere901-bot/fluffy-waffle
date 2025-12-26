import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from './contexts/ThemeContext';
import { useApp } from './contexts/AppContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { setFirstLaunchComplete } = useApp();

  const features = [
    {
      icon: 'gavel',
      title: 'قوانين واضحة',
      description: 'تعرف على قوانين الوكالة بسهولة',
    },
    {
      icon: 'people',
      title: 'عائلة متحدة',
      description: 'انضم لعائلة وكالة عزت',
    },
    {
      icon: 'video-library',
      title: 'محتوى تعليمي',
      description: 'فيديوهات شرح شاملة',
    },
    {
      icon: 'support-agent',
      title: 'دعم مستمر',
      description: 'فريق جاهز لمساعدتك',
    },
  ];

  const handleStart = () => {
    setFirstLaunchComplete();
    router.replace('/');
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Logo Section */}
      <View style={styles.logoSection}>
        <MaterialIcons name="shield" size={100} color={colors.primary} />
        <Text style={styles.title}>مرحباً بك في</Text>
        <Text style={styles.appName}>تطبيق وكالة عزت</Text>
        <Text style={styles.subtitle}>رفيقك في رحلة النجاح 🌟</Text>
      </View>

      {/* Features */}
      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <MaterialIcons name={feature.icon as any} size={32} color={colors.primary} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Start Button */}
      <TouchableOpacity style={styles.startButton} onPress={handleStart}>
        <Text style={styles.startButtonText}>ابدأ الآن</Text>
        <MaterialIcons name="arrow-forward" size={24} color="#FFF" />
      </TouchableOpacity>

      <Text style={styles.footer}>وكالة عزّت التركي © 2025</Text>
    </View>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: 'space-between',
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 20,
    color: colors.textSecondary,
    marginTop: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 8,
  },
  featuresContainer: {
    marginVertical: 20,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 16,
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'right',
  },
  featureDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'right',
  },
  startButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  startButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  footer: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 20,
  },
});