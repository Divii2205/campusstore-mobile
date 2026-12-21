import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { signOutLocal } from '@/auth/authService';
import {
  classifyProfileError,
  createdLabel,
  displayName,
  emailLabel,
  initialsFor,
  type ProfileUser,
} from '@/auth/profileRules';
import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { supabase, supabaseConfigError } from '../../utils/supabase';

type ViewState =
  | { kind: 'loading' }
  | { kind: 'ready'; user: ProfileUser }
  | { kind: 'failed'; reason: 'no-client' | 'network' | 'expired' | 'unknown' };

/**
 * The signed-in shopper's profile.
 *
 * It asks Supabase for the session, then asks the server who the user is.
 * A guest is sent to /signup. Nothing private is drawn until the server has answered,
 * and nothing from an earlier user is kept after a failure.
 * The check runs again every time the screen comes back into focus (Back, a link, a returning app).
 * This is a convenience for the screen, not security. The database rules decide access.
 */
export default function ProfileScreen() {
  const router = useRouter();
  const [state, setState] = useState<ViewState>({ kind: 'loading' });
  const { clearCart } = useCart();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const signingOutRef = useRef(false); // changes at once, so a second tap is ignored
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  /** Reads the session, asks the server who the user is, and updates the screen. */
  const load = useCallback(
    async (isActive: () => boolean) => {
      if (!supabase) {
        if (isActive()) setState({ kind: 'failed', reason: 'no-client' });
        return;
      }
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (!isActive()) return;
        if (sessionError) {
          setState({
            kind: 'failed',
            reason: classifyProfileError(sessionError) === 'network' ? 'network' : 'expired',
          });
          return;
        }
        if (!sessionData.session) {
          router.replace('/signup'); // a guest has no profile
          return;
        }

        // The session is stored on the device. getUser asks the server who it really is.
        const { data, error } = await supabase.auth.getUser();
        if (!isActive()) return;
        if (error || !data.user) {
          const reason = classifyProfileError(error);
          if (reason === 'expired') {
            // Only a session the server rejects is removed from this device.
            // A network or server hiccup keeps it, so the shopper can retry.
            await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
            if (!isActive()) return;
          }
          setState({ kind: 'failed', reason });
          return;
        }
        setState({ kind: 'ready', user: data.user });
      } catch (caught) {
        if (!isActive()) return;
        const reason = classifyProfileError(
          caught instanceof Error
            ? { name: caught.name, message: caught.message, status: 0 }
            : null,
        );
        setState({
          kind: 'failed',
          reason: reason === 'expired' ? 'unknown' : reason,
        });
      }
    },
    [router],
  );

  // Runs when the screen is shown and again whenever it comes back into focus.
  // The cleanup stops a late answer from changing a screen the shopper has left.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      void load(() => active);
      return () => {
        active = false;
      };
    }, [load]),
  );

  const retry = () => {
    setState({ kind: 'loading' }); // no old details while we look again
    void load(() => mounted.current);
  };

  const goHome = () => router.dismissTo('/');

  const signOut = async () => {
    if (signingOutRef.current) return;
    signingOutRef.current = true;
    setSigningOut(true);
    setSignOutError(null);
    const result = await signOutLocal();
    signingOutRef.current = false;
    if (!mounted.current) return;
    setSigningOut(false);
    if (result.kind === 'failed') {
      // Still signed in. Say so. Never claim success.
      setSignOutError(result.message);
      return;
    }
    setState({ kind: 'loading' }); // the user's details leave the screen at once
    clearCart(); // the next shopper must not see this shopper's basket
    if (result.kind === 'signed-out-here') {
      // Signed out on this device, but the server was not told. The form explains this.
      router.replace({ pathname: '/signup', params: { notice: 'signed-out-here' } });
    } else {
      router.replace('/signup');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <View style={styles.center}>
        {state.kind === 'loading' && (
          <View style={styles.centerBox} testID="profile-loading">
            <ActivityIndicator color={Colors.brand} size="large" />
            <Text style={styles.muted}>Checking your session…</Text>
          </View>
        )}

        {state.kind === 'ready' && (
          <View style={styles.card} testID="profile-ready">
            <View style={styles.avatar} accessibilityLabel={`Initials ${initialsFor(state.user)}`}>
              <Text style={styles.avatarText} testID="profile-initials">
                {initialsFor(state.user)}
              </Text>
            </View>
            <Text style={styles.name} numberOfLines={2} testID="profile-name">
              {displayName(state.user)}
            </Text>
            <Text style={styles.email} numberOfLines={1} testID="profile-email">
              {emailLabel(state.user)}
            </Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Member since</Text>
              <Text style={styles.rowValue} testID="profile-created">
                {createdLabel(state.user)}
              </Text>
            </View>
            <Pressable
              onPress={goHome}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
              testID="profile-home"
              style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
              <Text style={styles.primaryText}>Back to Home</Text>
            </Pressable>
            {signOutError && (
              <Text
                style={styles.signOutError}
                accessibilityRole="alert"
                testID="profile-signout-error">
                {signOutError}
              </Text>
            )}
            <Pressable
              onPress={signOut}
              disabled={signingOut}
              accessibilityRole="button"
              accessibilityLabel="Sign out"
              accessibilityState={{ disabled: signingOut, busy: signingOut }}
              testID="profile-signout"
              style={({ pressed }) => [styles.signOut, (pressed || signingOut) && styles.pressed]}>
              {signingOut ? (
                <View style={styles.signOutRow}>
                  <ActivityIndicator color={Colors.danger} />
                  <Text style={styles.signOutText} testID="profile-signout-pending">
                    Signing out…
                  </Text>
                </View>
              ) : (
                <Text style={styles.signOutText}>Sign out</Text>
              )}
            </Pressable>
          </View>
        )}

        {state.kind === 'failed' && (
          <View style={styles.centerBox} testID={`profile-failed-${state.reason}`}>
            <Text style={styles.title} accessibilityRole="header">
              {state.reason === 'expired'
                ? 'Your session has ended'
                : state.reason === 'network'
                  ? 'No connection'
                  : state.reason === 'no-client'
                    ? 'Not connected'
                    : 'Something went wrong'}
            </Text>
            <Text style={styles.muted} accessibilityRole="alert">
              {state.reason === 'expired'
                ? 'Please sign in again to see your profile.'
                : state.reason === 'network'
                  ? 'We could not reach the server. Check your connection and try again.'
                  : state.reason === 'no-client'
                    ? (supabaseConfigError ?? 'The app is not connected to Supabase yet.')
                    : 'We could not load your profile. Please try again.'}
            </Text>
            {(state.reason === 'network' || state.reason === 'unknown') && (
              <Pressable
                onPress={retry}
                accessibilityRole="button"
                accessibilityLabel="Retry"
                testID="profile-retry"
                style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
                <Text style={styles.primaryText}>Retry</Text>
              </Pressable>
            )}
            {(state.reason === 'expired' || state.reason === 'unknown') && (
              <Pressable
                onPress={() => router.replace('/signup')}
                accessibilityRole="button"
                accessibilityLabel="Sign in"
                testID="profile-signin"
                style={({ pressed }) => [
                  state.reason === 'expired' ? styles.primary : styles.secondary,
                  pressed && styles.pressed,
                ]}>
                <Text
                  style={state.reason === 'expired' ? styles.primaryText : styles.secondaryText}>
                  Sign in
                </Text>
              </Pressable>
            )}
            {state.reason !== 'expired' && (
              <Pressable
                onPress={goHome}
                accessibilityRole="button"
                accessibilityLabel="Back to Home"
                testID="profile-home"
                style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}>
                <Text style={styles.secondaryText}>Back to Home</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  centerBox: {
    alignItems: 'center',
    gap: Spacing.md,
    maxWidth: 360,
    width: '100%',
  },
  pressed: { opacity: 0.85 },
  title: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: '800',
    textAlign: 'center',
  },
  muted: {
    color: Colors.textMuted,
    fontSize: FontSize.body,
    textAlign: 'center',
  },

  card: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    ...Shadow.raised,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  avatarText: { color: Colors.accent, fontSize: 32, fontWeight: '900' },
  name: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: '800',
    textAlign: 'center',
  },
  email: { color: Colors.textMuted, fontSize: FontSize.body },
  row: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
  },
  rowLabel: { color: Colors.textMuted, fontSize: FontSize.body },
  rowValue: { color: Colors.text, fontSize: FontSize.body, fontWeight: '700' },

  primary: {
    alignSelf: 'stretch',
    alignItems: 'center',
    backgroundColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    marginTop: Spacing.md,
  },
  primaryText: {
    color: Colors.textOnBrand,
    fontSize: FontSize.bodyLarge,
    fontWeight: '800',
  },
  signOut: {
    alignSelf: 'stretch',
    alignItems: 'center',
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.danger,
    paddingVertical: Spacing.md - 2,
  },
  signOutRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  signOutText: {
    color: Colors.danger,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
  signOutError: {
    alignSelf: 'stretch',
    color: Colors.danger,
    backgroundColor: Colors.dangerSoft,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: FontSize.body,
    fontWeight: '600',
    textAlign: 'center',
    overflow: 'hidden',
  },
  secondary: {
    alignSelf: 'stretch',
    alignItems: 'center',
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.brand,
    paddingVertical: Spacing.md - 2,
  },
  secondaryText: {
    color: Colors.brand,
    fontSize: FontSize.body,
    fontWeight: '700',
  },
});
