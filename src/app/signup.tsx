import { Stack, useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  cleanAuthValues,
  hasErrors,
  validateAuthForm,
  type AuthErrors,
  type AuthMode,
  type AuthValues,
} from '@/auth/validation';
import { Colors, FontSize, Radius, Shadow, Spacing } from '@/constants/theme';

const EMPTY: AuthValues = { fullName: '', email: '', password: '', confirmPassword: '' };

/** One screen for creating an account and for signing in. */
export default function SignupScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('signup');
  const [values, setValues] = useState<AuthValues>(EMPTY);
  const [errors, setErrors] = useState<AuthErrors>({});
  // A local message only. Nothing is sent anywhere at this stage.
  const [notice, setNotice] = useState<string | null>(null);

  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const isSignup = mode === 'signup';

  const setField = (field: keyof AuthValues) => (text: string) => {
    setValues((previous) => ({ ...previous, [field]: text }));
    // Remove the message for a field as soon as the shopper edits it.
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
    if (notice) setNotice(null);
  };

  const switchMode = (next: AuthMode) => {
    if (next === mode) return;
    setMode(next);
    // Passwords and old errors never carry over to the other form.
    setValues((previous) => ({ ...previous, password: '', confirmPassword: '' }));
    setErrors({});
    setNotice(null);
  };

  const submit = () => {
    const found = validateAuthForm(mode, values);
    setErrors(found);
    if (hasErrors(found)) {
      setNotice(null);
      return;
    }
    // The trimmed values are ready for the next step. They are not stored or logged.
    cleanAuthValues(values);
    setNotice(
      isSignup
        ? 'Your details look good. Creating the account is connected in the next step.'
        : 'Your details look good. Signing in is connected in the next step.',
    );
  };

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Account' }} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <View style={styles.logoMark}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <Text style={styles.title}>{isSignup ? 'Create your account' : 'Welcome back'}</Text>
            <Text style={styles.subtitle}>
              {isSignup
                ? 'Join CampusStore to keep your details in one place.'
                : 'Sign in with your email and password.'}
            </Text>
          </View>

          {/* Mode switch */}
          <View style={styles.switchRow} accessibilityRole="tablist">
            {(['signup', 'signin'] as const).map((item) => {
              const active = item === mode;
              return (
                <Pressable
                  key={item}
                  onPress={() => switchMode(item)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={item === 'signup' ? 'Sign up' : 'Sign in'}
                  style={[styles.switchButton, active && styles.switchButtonActive]}>
                  <Text style={[styles.switchText, active && styles.switchTextActive]}>
                    {item === 'signup' ? 'Sign up' : 'Sign in'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.form}>
            {isSignup && (
              <Field label="Full name" error={errors.fullName} testID="error-fullName">
                <TextInput
                  value={values.fullName}
                  onChangeText={setField('fullName')}
                  placeholder="Asha Verma"
                  placeholderTextColor={Colors.textSubtle}
                  autoCapitalize="words"
                  autoComplete="name"
                  textContentType="name"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  accessibilityLabel="Full name"
                  style={[styles.input, errors.fullName && styles.inputError]}
                />
              </Field>
            )}

            <Field label="Email" error={errors.email} testID="error-email">
              <TextInput
                ref={emailRef}
                value={values.email}
                onChangeText={setField('email')}
                placeholder="name@college.edu"
                placeholderTextColor={Colors.textSubtle}
                keyboardType="email-address"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                accessibilityLabel="Email"
                style={[styles.input, errors.email && styles.inputError]}
              />
            </Field>

            <Field label="Password" error={errors.password} testID="error-password">
              <TextInput
                ref={passwordRef}
                value={values.password}
                onChangeText={setField('password')}
                placeholder={isSignup ? 'At least 8 characters' : 'Your password'}
                placeholderTextColor={Colors.textSubtle}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                textContentType={isSignup ? 'newPassword' : 'password'}
                returnKeyType={isSignup ? 'next' : 'done'}
                onSubmitEditing={() => (isSignup ? confirmRef.current?.focus() : submit())}
                accessibilityLabel="Password"
                style={[styles.input, errors.password && styles.inputError]}
              />
            </Field>

            {isSignup && (
              <Field
                label="Confirm password"
                error={errors.confirmPassword}
                testID="error-confirmPassword">
                <TextInput
                  ref={confirmRef}
                  value={values.confirmPassword}
                  onChangeText={setField('confirmPassword')}
                  placeholder="Type it again"
                  placeholderTextColor={Colors.textSubtle}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="new-password"
                  textContentType="newPassword"
                  returnKeyType="done"
                  onSubmitEditing={submit}
                  accessibilityLabel="Confirm password"
                  style={[styles.input, errors.confirmPassword && styles.inputError]}
                />
              </Field>
            )}

            {notice && (
              <View style={styles.notice} accessibilityRole="alert" testID="form-notice">
                <Text style={styles.noticeText}>{notice}</Text>
              </View>
            )}

            <Pressable
              onPress={submit}
              accessibilityRole="button"
              accessibilityLabel={isSignup ? 'Create account' : 'Sign in'}
              testID="submit-button"
              style={({ pressed }) => [styles.submit, pressed && styles.pressed]}>
              <Text style={styles.submitText}>{isSignup ? 'Create account' : 'Sign in'}</Text>
            </Pressable>

            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel="Back"
              testID="back-button"
              style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
              <Text style={styles.backText}>Back</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  testID: string;
  children: ReactNode;
};

/** A label, an input and its error text. The error is announced to screen readers. */
function Field({ label, error, testID, children }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error ? (
        <Text style={styles.error} accessibilityRole="alert" testID={testID}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { flexGrow: 1, padding: Spacing.xl, gap: Spacing.lg },
  pressed: { opacity: 0.85 },

  hero: { alignItems: 'center', gap: Spacing.xs, paddingTop: Spacing.sm },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  logoText: { color: Colors.accent, fontSize: FontSize.title, fontWeight: '900' },
  title: { color: Colors.text, fontSize: FontSize.heading, fontWeight: '800' },
  subtitle: { color: Colors.textMuted, fontSize: FontSize.body, textAlign: 'center' },

  switchRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.pill,
    padding: 4,
  },
  switchButton: {
    flex: 1,
    alignItems: 'center',
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm + 2,
  },
  switchButtonActive: { backgroundColor: Colors.brand },
  switchText: { color: Colors.textMuted, fontSize: FontSize.body, fontWeight: '700' },
  switchTextActive: { color: Colors.textOnBrand },

  form: { gap: Spacing.md },
  field: { gap: Spacing.xs },
  label: { color: Colors.text, fontSize: FontSize.caption + 1, fontWeight: '700' },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    color: Colors.text,
    fontSize: FontSize.body,
  },
  inputError: { borderColor: Colors.danger, backgroundColor: Colors.dangerSoft },
  error: { color: Colors.danger, fontSize: FontSize.caption + 1, fontWeight: '600' },

  notice: {
    backgroundColor: Colors.successSoft,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.success,
    padding: Spacing.md,
  },
  noticeText: { color: Colors.success, fontSize: FontSize.body, fontWeight: '600' },

  submit: {
    alignItems: 'center',
    backgroundColor: Colors.brand,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    marginTop: Spacing.xs,
    ...Shadow.raised,
  },
  submitText: { color: Colors.textOnBrand, fontSize: FontSize.bodyLarge, fontWeight: '800' },
  back: { alignItems: 'center', paddingVertical: Spacing.sm },
  backText: { color: Colors.brand, fontSize: FontSize.body, fontWeight: '700' },
});
