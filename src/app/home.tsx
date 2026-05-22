import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/signup');
    }
  };

  const handleLearnMore = () => {
    router.push('/about');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✨ AI-Powered Health Assistant</Text>
          </View>

          <Text style={styles.title}>
            <Text style={styles.titleWhite}>Health</Text>
            <Text style={styles.titleCyan}>Mate</Text>
          </Text>

          <Text style={styles.subtitle}>Your personal AI health assistant</Text>

          <Text style={styles.description}>
            Get instant health guidance, symptom analysis, and personalized wellness recommendations powered by advanced AI technology. Available 24/7 to support your health journey.
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={handleGetStarted}>
              <Text style={styles.primaryButtonText}>Get Started</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleLearnMore}>
              <Text style={styles.secondaryButtonText}>Learn More</Text>
            </TouchableOpacity>
          </View>

          {/* Animated AI Doctor Placeholder */}
          <View style={styles.doctorContainer}>
            <View style={styles.pulsingRing} />
            <View style={styles.pulsingRing2} />
            <View style={styles.doctorCircle}>
              <View style={styles.doctorHead}>
                <View style={styles.doctorEye} />
                <View style={styles.doctorEyeRight} />
                <View style={styles.doctorSmile} />
                <View style={styles.medicalCross}>
                  <View style={styles.crossVertical} />
                  <View style={styles.crossHorizontal} />
                </View>
              </View>
              <View style={styles.doctorBody} />
            </View>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>
            Why Choose <Text style={styles.sectionTitleCyan}>HealthMate</Text>?
          </Text>
          <Text style={styles.sectionSubtitle}>
            Advanced AI technology combined with medical knowledge to provide you with reliable health guidance.
          </Text>

          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🧠</Text>
              </View>
              <Text style={styles.featureTitle}>AI-Powered Intelligence</Text>
              <Text style={styles.featureDescription}>
                Advanced machine learning algorithms analyze your symptoms and provide accurate health insights.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🛡️</Text>
              </View>
              <Text style={styles.featureTitle}>Secure & Private</Text>
              <Text style={styles.featureDescription}>
                Your health data is encrypted and protected. We prioritize your privacy and security.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>⚡</Text>
              </View>
              <Text style={styles.featureTitle}>Instant Responses</Text>
              <Text style={styles.featureDescription}>
                Get immediate answers to your health questions 24/7. No waiting rooms, no appointments needed.
              </Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <View style={styles.ctaCard}>
            <Text style={styles.ctaTitle}>Ready to Start Your Health Journey?</Text>
            <Text style={styles.ctaDescription}>
              Join thousands of users who trust HealthMate for their health guidance.
            </Text>
            <TouchableOpacity style={styles.ctaButton} onPress={handleGetStarted}>
              <Text style={styles.ctaButtonText}>Start Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Important Notice */}
        <View style={styles.noticeSection}>
          <Text style={styles.noticeTitle}>⚠️ Important Notice</Text>
          <Text style={styles.noticeText}>
            HealthMate provides general health guidance and does not replace professional medical advice. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </Text>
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
  heroSection: {
    minHeight: width * 1.2,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 24,
  },
  badgeText: {
    color: '#74d1dc',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  titleWhite: {
    color: '#FFFFFF',
  },
  titleCyan: {
    color: '#74d1dc',
  },
  subtitle: {
    fontSize: 24,
    color: '#D1D5DB',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#74d1dc',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#74d1dc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#74d1dc',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  secondaryButtonText: {
    color: '#74d1dc',
    fontSize: 16,
    fontWeight: '600',
  },
  doctorContainer: {
    position: 'relative',
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulsingRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#74d1dc',
  },
  pulsingRing2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#74d1dc',
  },
  doctorCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderWidth: 2,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorHead: {
    width: 80,
    height: 80,
    backgroundColor: '#74d1dc',
    borderRadius: 40,
    position: 'relative',
  },
  doctorEye: {
    position: 'absolute',
    width: 12,
    height: 12,
    backgroundColor: '#000000',
    borderRadius: 6,
    top: 30,
    left: 16,
  },
  doctorEyeRight: {
    position: 'absolute',
    width: 12,
    height: 12,
    backgroundColor: '#000000',
    borderRadius: 6,
    top: 30,
    right: 16,
  },
  doctorSmile: {
    position: 'absolute',
    width: 40,
    height: 20,
    borderBottomWidth: 4,
    borderBottomColor: '#000000',
    borderRadius: 20,
    bottom: 16,
    left: 20,
  },
  medicalCross: {
    position: 'absolute',
    top: 8,
    left: 32,
  },
  crossVertical: {
    width: 4,
    height: 16,
    backgroundColor: '#000000',
    borderRadius: 2,
    position: 'absolute',
    left: 4,
  },
  crossHorizontal: {
    width: 16,
    height: 4,
    backgroundColor: '#000000',
    borderRadius: 2,
    position: 'absolute',
    top: 6,
  },
  doctorBody: {
    width: 100,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadiusTop: 30,
    marginTop: -8,
    position: 'relative',
  },
  featuresSection: {
    backgroundColor: '#111827',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionTitleCyan: {
    color: '#74d1dc',
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  featuresGrid: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 16,
    padding: 20,
  },
  featureIcon: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  featureIconText: {
    fontSize: 32,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
  ctaSection: {
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  ctaCard: {
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaDescription: {
    fontSize: 16,
    color: '#D1D5DB',
    textAlign: 'center',
    marginBottom: 24,
  },
  ctaButton: {
    backgroundColor: '#74d1dc',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#74d1dc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  ctaButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  noticeSection: {
    backgroundColor: 'rgba(234, 179, 8, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.4)',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    marginBottom: 40,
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
});
