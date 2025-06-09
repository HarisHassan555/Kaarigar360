import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { createBooking } from '../../services/mockData';
import { useAppSelector } from '../../store/hooks';
import { Booking, Worker } from '../../types';
import { colors, shadows, spacing, typography } from '../../utils/theme';

export const BookingScreen: React.FC = () => {
  const navigation = useNavigation<BottomTabNavigationProp<any>>();
  const route = useRoute();
  const { worker } = route.params as { worker: Worker };
  const { user } = useAppSelector((state) => state.auth);

  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {
    if (!task || !date || !time || !address) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'You must be logged in to create a booking');
      return;
    }

    // Basic date validation
    const selectedDate = new Date(`${date} ${time}`);
    if (selectedDate <= new Date()) {
      Alert.alert('Error', 'Please select a future date and time');
      return;
    }

    setLoading(true);

    try {
      const bookingData: Omit<Booking, 'id' | 'createdAt'> = {
        workerId: worker.uid,
        employerId: user.uid,
        status: 'pending',
        date: selectedDate,
        task,
        description,
        location: {
          latitude: 0, // In real app, this would come from location picker
          longitude: 0,
          address,
        },
        payment: {
          amount: worker.profile.hourlyRate || 1500,
          status: 'pending',
        },
      };

      const newBooking = await createBooking(bookingData);

      Alert.alert(
        'Booking Created Successfully!',
        `Your booking request has been sent to ${worker.profile.fullName}. You will be notified when they accept or decline.`,
        [
          {
            text: 'View Bookings',
            onPress: () => {
              navigation.navigate('BookingsTab');
            },
          },
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('Error creating booking:', error);
      Alert.alert('Error', 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Create Booking</Text>
        </View>

        {/* Worker Info */}
        <View style={styles.workerInfo}>
          <Text style={styles.workerName}>{worker.profile.fullName}</Text>
          <Text style={styles.workerSkills}>
            {worker.profile.skills?.join(', ')}
          </Text>
          <Text style={styles.workerRate}>
            PKR {worker.profile.hourlyRate || 1500}/hour
          </Text>
          {worker.profile.cnicVerified && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ CNIC Verified</Text>
            </View>
          )}
        </View>

        {/* Booking Form */}
        <View style={styles.form}>
          <Input
            label="Task Title *"
            placeholder="e.g., Electrical work, Plumbing repair, Carpentry"
            value={task}
            onChangeText={setTask}
          />

          <Input
            label="Task Description"
            placeholder="Describe the work needed in detail..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          <Input
            label="Date *"
            placeholder="YYYY-MM-DD (e.g., 2024-02-15)"
            value={date}
            onChangeText={setDate}
          />

          <Input
            label="Time *"
            placeholder="HH:MM (e.g., 14:30)"
            value={time}
            onChangeText={setTime}
          />

          <Input
            label="Work Address *"
            placeholder="Complete address where work is needed"
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={2}
          />

          {/* Estimated Cost */}
          <View style={styles.costContainer}>
            <Text style={styles.costLabel}>Estimated Hourly Rate:</Text>
            <Text style={styles.costValue}>
              PKR {worker.profile.hourlyRate || 1500}
            </Text>
          </View>

          <View style={styles.noteContainer}>
            <Text style={styles.noteTitle}>📝 Important Notes:</Text>
            <Text style={styles.noteText}>• Final cost will be determined based on actual work hours</Text>
            <Text style={styles.noteText}>• Worker will contact you to confirm details</Text>
            <Text style={styles.noteText}>• Payment is due after work completion</Text>
          </View>

          <Button
            title={loading ? 'Creating Booking...' : 'Send Booking Request'}
            onPress={handleBooking}
            loading={loading}
            style={styles.bookButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  backButton: {
    marginRight: spacing.md,
  },
  backText: {
    color: colors.primary,
    fontSize: typography.sizes.md,
    fontWeight: '500',
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: '700',
    color: colors.gray[900],
  },
  workerInfo: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  workerName: {
    fontSize: typography.sizes.lg,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  workerSkills: {
    fontSize: typography.sizes.sm,
    color: colors.gray[600],
    marginBottom: spacing.xs,
  },
  workerRate: {
    fontSize: typography.sizes.md,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  verifiedBadge: {
    alignSelf: 'flex-start',
  },
  verifiedText: {
    fontSize: typography.sizes.sm,
    color: colors.success,
    fontWeight: '500',
  },
  form: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    margin: spacing.md,
    borderRadius: 12,
    ...shadows.sm,
  },
  costContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.gray[50],
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.lg,
  },
  costLabel: {
    fontSize: typography.sizes.md,
    color: colors.gray[700],
    fontWeight: '500',
  },
  costValue: {
    fontSize: typography.sizes.lg,
    fontWeight: '700',
    color: colors.primary,
  },
  noteContainer: {
    backgroundColor: colors.info + '20',
    padding: spacing.md,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
    marginBottom: spacing.lg,
  },
  noteTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  noteText: {
    fontSize: typography.sizes.sm,
    color: colors.gray[700],
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  bookButton: {
    marginTop: spacing.md,
  },
}); 