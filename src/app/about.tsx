import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  const router = useRouter();

  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Intelligence',
      description: 'Advanced machine learning algorithms analyze your symptoms and provide accurate health insights.',
    },
    {
      icon: '🛡️',
      title: 'Secure & Private',
      description: 'Your health data is encrypted and protected. We prioritize your privacy and security.',
    },
    {
      icon: '⚡',
      title: '24/7 Availability',
      description: 'Access instant health guidance anytime, anywhere. Our AI assistant is available round the clock.',
    },
    {
      icon: '🎯',
      title: 'Personalized Care',
      description: 'Get tailored health recommendations based on your symptoms and health history.',
    },
  ];

  const stats = [
    { label: 'Expert Doctors Database', value: '100+', icon: '👨‍⚕️' },
    { label: 'Conditions Covered', value: '50+', icon: '🏥' },
    { label: 'Happy Users', value: '23,049', icon: '😊' },
  ];

  const developers = [
    { name: 'Amjad Baala', emoji: '👨‍💻' },
    { name: 'Basma Alabouch', emoji: '👩‍💻' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>About HealthMate</Text>
          <View style={{ width: 50 }} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>H</Text>
            </View>
          </View>
          <Text style={styles.heroTitle}>
            <Text style={styles.heroTitleWhite}>Health</Text>
            <Text style={styles.heroTitleCyan}>Mate</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Your personal AI health assistant
          </Text>
        </View>

        {/* What is HealthMate */}
        <View style={styles.section}>
          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>🧠</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>What is HealthMate?</Text>
              <Text style={styles.infoText}>
                HealthMate is an advanced AI-powered medical assistant designed to help you understand your symptoms, receive general health guidance, and know when you should visit a doctor. Our intelligent system combines medical knowledge with machine learning to provide reliable health information at your fingertips, 24/7.
              </Text>
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureCard}>
                <View style={styles.featureIcon}>
                  <Text style={styles.featureIconText}>{feature.icon}</Text>
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>By the Numbers</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Text style={styles.statIconText}>{stat.icon}</Text>
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Developers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meet the Developers</Text>
          <Text style={styles.sectionSubtitle}>
            Built with passion by BTS students in Digital Application Development.
          </Text>
          <View style={styles.developersGrid}>
            {developers.map((dev, index) => (
              <View key={index} style={styles.developerCard}>
                <View style={styles.developerAvatar}>
                  <Text style={styles.developerEmoji}>{dev.emoji}</Text>
                </View>
                <Text style={styles.developerName}>{dev.name}</Text>
                <View style={styles.developerBadge}>
                  <Text style={styles.developerBadgeText}>Developer</Text>
                </View>
                <Text style={styles.developerRole}>
                  Higher Technician Certificate (BTS) Student in Computer Application Development.
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Important Notice */}
        <View style={styles.section}>
          <View style={styles.noticeCard}>
            <Text style={styles.noticeTitle}>⚠️ Important Notice</Text>
            <Text style={styles.noticeText}>
              HealthMate provides general health guidance and does not replace professional medical advice. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 HealthMate. All rights reserved.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  backButton: {
    fontSize: 16,
    color: '#74d1dc',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    backgroundColor: '#74d1dc',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000000',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  heroTitleWhite: {
    color: '#FFFFFF',
  },
  heroTitleCyan: {
    color: '#74d1dc',
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  infoIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    fontSize: 24,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#D1D5DB',
    lineHeight: 20,
  },
  featuresGrid: {
    gap: 12,
  },
  featureCard: {
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 16,
    padding: 20,
  },
  featureIcon: {
    width: 56,
    height: 56,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  featureIconText: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.4)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statIconText: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#74d1dc',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#D1D5DB',
    textAlign: 'center',
  },
  developersGrid: {
    gap: 16,
  },
  developerCard: {
    backgroundColor: 'rgba(116, 209, 220, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.25)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  developerAvatar: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderWidth: 2,
    borderColor: '#74d1dc',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  developerEmoji: {
    fontSize: 40,
  },
  developerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#74d1dc',
    marginBottom: 8,
  },
  developerBadge: {
    backgroundColor: 'rgba(116, 209, 220, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  developerBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#74d1dc',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  developerRole: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  noticeCard: {
    backgroundColor: 'rgba(234, 179, 8, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.4)',
    borderRadius: 16,
    padding: 20,
  },
  noticeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FBBF24',
    marginBottom: 12,
  },
  noticeText: {
    fontSize: 14,
    color: '#D1D5DB',
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#6B7280',
  },
});
