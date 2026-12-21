import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { supabase } from '../../utils/supabase';

/**
 * Temporary profile placeholder for Assignment 17.
 * It opens only when Supabase holds a real session. Anyone else is sent back to the form.
 * The full profile screen comes in Assignment 18.
 */
export default function ProfilePlaceholder() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = supabase ? await supabase.auth.getSession().catch(() => null) : null;
      if (!active) return;
      if (result?.data.session) setReady(true);
      else router.replace('/signup');
    })();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <View style={styles.center}>
        {ready ? (
          <>
            <Text style={styles.title} testID="profile-signed-in">
              You are signed in
            </Text>
            <Text style={styles.body}>Your profile details come in the next step.</Text>
          </>
        ) : (
          <ActivityIndicator color={Colors.brand} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl, gap: Spacing.sm },
  title: { color: Colors.text, fontSize: FontSize.heading, fontWeight: '800' },
  body: { color: Colors.textMuted, fontSize: FontSize.body, textAlign: 'center' },
});
