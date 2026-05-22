import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const quickActions = [
    {
      id: '1',
      title: 'AI Chat',
      description: 'Chat with our AI health assistant',
      icon: '💬',
      onPress: () => router.push('/chat'),
    },
    {
      id: '2',
      title: 'Symptom Checker',
      description: 'Analyze your symptoms',
      icon: '🔍',
      onPress: () => router.push('/chat'),
    },
    {
      id: '3',
      title: 'Health Tips',
      description: 'Daily wellness recommendations',
      icon: '💡',
      onPress: () => {},
    },
    {
      id: '4',
      title: 'Profile',
      description: 'Manage your account',
      icon: '👤',
      onPress: () => router.push('/profile'),
    },
  ];

  const healthStats = [
    { label: 'Daily Steps', value: '8,432', icon: '🚶' },
    { label: 'Sleep Hours', value: '7.5h', icon: '😴' },
    { label: 'Water Intake', value: '2.1L', icon: '💧' },
    { label: 'Calories', value: '1,850', icon: '🔥' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>{user?.name || 'User'}!</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Health Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <View style={styles.statsGrid}>
            {healthStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.actionCard}
                onPress={action.onPress}
              >
                <Text style={styles.actionIcon}>{action.icon}</Text>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDescription}>{action.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Text>💬</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>AI Chat Session</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Text>🔍</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Symptom Check</Text>
                <Text style={styles.activityTime}>Yesterday</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Text>💡</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Health Tip Received</Text>
                <Text style={styles.activityTime}>2 days ago</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Health Tip Card */}
        <View style={styles.tipSection}>
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipTitle}>Daily Health Tip</Text>
            <Text style={styles.tipText}>
              Stay hydrated! Drink at least 8 glasses of water daily to maintain optimal health and energy levels.
            </Text>
          </View>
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
  greeting: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#74d1dc',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#74d1dc',
    fontSize: 14,
    fontWeight: '600',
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#74d1dc',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  actionsGrid: {
    gap: 12,
  },
  actionCard: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionIcon: {
    fontSize: 32,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  actionDescription: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 16,
  },
  activityIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(116, 209, 220, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  tipSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  tipCard: {
    backgroundColor: 'rgba(116, 209, 220, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.4)',
    borderRadius: 16,
    padding: 20,
  },
  tipIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#D1D5DB',
    lineHeight: 20,
  },
});
