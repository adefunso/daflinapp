import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type TermsScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Terms'>;
};

interface TermsSection {
  title: string;
  content: string;
}

const termsSections: TermsSection[] = [
  {
    title: "1. Privacy First",
    content: "Daflin is designed with your privacy as a priority. We do not collect, store, or transmit any personal data. All affirmations, favorites, and settings are stored locally on your device. No information ever leaves your device."
  },
  {
    title: "2. No Data Collection",
    content: "We do not use any analytics tools, tracking services, or data collection mechanisms. Your usage of the app remains completely private and anonymous. No accounts, no sign-ups, no email required."
  },
  {
    title: "3. Offline Functionality",
    content: "The app is designed to work completely offline. No internet connection is required to access affirmations or features. Your daily affirmations are available anytime, anywhere."
  },
  {
    title: "4. No Advertisements",
    content: "Daflin is completely ad-free. We believe in providing a distraction-free experience for our users. There are no third-party ads, promotions, or sponsored content."
  },
  {
    title: "5. User Content",
    content: "Any affirmations you favorite or save remain on your device. We do not have access to this information. You have full control over your data and can delete it at any time through the app settings."
  },
  {
    title: "6. App Usage",
    content: "Daflin is provided for personal, non-commercial use. You may not modify, distribute, or reproduce any part of the app without explicit permission from Bytestudio. The app is for inspiration and personal growth purposes only."
  },
  {
    title: "7. Not Medical Advice",
    content: "The affirmations provided are for general inspiration and should not be considered medical or therapeutic advice. If you're experiencing mental health issues, please consult a qualified professional."
  },
  {
    title: "8. Updates and Changes",
    content: "We may update the app from time to time to improve functionality and user experience. These terms may also be updated, and we'll notify you of any material changes through app updates."
  }
];

export const TermsScreen: React.FC<TermsScreenProps> = ({ navigation }) => {
  const { theme, isDarkMode } = useTheme();

  const handleContactPress = (): void => {
    Linking.openURL('mailto:support@bytestudio.com');
  };

  const handleWebsitePress = (): void => {
    Linking.openURL('https://www.bytestudio.com');
  };

  const renderSection = (section: TermsSection, index: number) => (
    <View key={index} style={styles.section}>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        {section.title}
      </Text>
      <Text style={[styles.sectionContent, { color: theme.textSecondary }]}>
        {section.content}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backButton, { backgroundColor: theme.surface }]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.backButtonText, { color: theme.text }]}>
            ←
          </Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Terms of Service
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.content}>
          {/* Last Updated */}
          <Text style={[styles.lastUpdated, { color: theme.textSecondary }]}>
            Last Updated: March 2024
          </Text>

          {/* Welcome Message */}
          <View style={[styles.welcomeCard, { backgroundColor: theme.surface }]}>
            <Text style={[styles.welcomeEmoji, { color: theme.primary }]}>
              📱
            </Text>
            <Text style={[styles.welcomeTitle, { color: theme.text }]}>
              Welcome to Daflin
            </Text>
            <Text style={[styles.welcomeText, { color: theme.textSecondary }]}>
              Please read these terms carefully before using our app.
            </Text>
          </View>

          {/* Terms Sections */}
          {termsSections.map(renderSection)}

          {/* Contact Information */}
          <View style={[styles.contactCard, { backgroundColor: theme.surface }]}>
            <Text style={[styles.contactTitle, { color: theme.text }]}>
              📧 Contact Us
            </Text>
            <Text style={[styles.contactText, { color: theme.textSecondary }]}>
              If you have any questions about these terms, please contact us:
            </Text>
            
            <TouchableOpacity 
              onPress={handleContactPress}
              style={styles.contactLink}
            >
              <Text style={[styles.contactLinkText, { color: theme.primary }]}>
                support@bytestudio.com
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={handleWebsitePress}
              style={styles.contactLink}
            >
              <Text style={[styles.contactLinkText, { color: theme.primary }]}>
                www.bytestudio.com
              </Text>
            </TouchableOpacity>
          </View>

          {/* Agreement */}
          <View style={styles.agreement}>
            <Text style={[styles.agreementText, { color: theme.textSecondary }]}>
              By using Daflin, you acknowledge that you have read, understood, and agree to be bound by these terms.
            </Text>
          </View>

          {/* Company Info */}
          <View style={styles.companyInfo}>
            <Text style={[styles.companyName, { color: theme.primary }]}>
              Bytestudio
            </Text>
            <Text style={[styles.copyright, { color: theme.textSecondary }]}>
              © 2024 Bytestudio. All rights reserved.
            </Text>
            <Text style={[styles.version, { color: theme.textSecondary }]}>
              Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 20,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  lastUpdated: {
    fontSize: 13,
    marginTop: 16,
    marginBottom: 20,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  welcomeCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 15,
    lineHeight: 22,
  },
  contactCard: {
    padding: 24,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  contactLink: {
    marginBottom: 12,
  },
  contactLinkText: {
    fontSize: 16,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  agreement: {
    marginTop: 24,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  agreementText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  companyInfo: {
    alignItems: 'center',
    marginTop: 16,
  },
  companyName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  copyright: {
    fontSize: 13,
    marginBottom: 4,
  },
  version: {
    fontSize: 12,
  },
});