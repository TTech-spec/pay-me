import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { AuthHeader, Button, SocialButtons, TextField, TickIcon, isEmail } from '../components/ui';
import { colors } from '../theme';

type Nav = { onBack: () => void; onSwitch: () => void; onDone: (msg: string) => void };
export type SignUpResult = { email: string };

function Sheet({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.sheet} contentContainerStyle={s.sheetContent} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>{title}</Text>
        <Text style={s.sub}>{sub}</Text>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ---------- Login ---------- */
export function Login({ onBack, onSwitch, onDone, onForgot, preset }: Nav & {
  onForgot?: () => void;
  preset?: { email: string; password: string; submitted?: boolean };
}) {
  const [email, setEmail] = useState(preset?.email ?? '');
  const [password, setPassword] = useState(preset?.password ?? '');
  const [submitted, setSubmitted] = useState(preset?.submitted ?? false);

  const emailErr = submitted && !isEmail(email) ? 'Invalid email' : '';
  const pwErr = submitted && password.length < 8 ? 'Password incorrect' : '';

  const submit = () => {
    setSubmitted(true);
    if (isEmail(email) && password.length >= 8) onDone('Welcome back! You are logged in.');
  };

  return (
    <View style={{ flex: 1 }}>
      <AuthHeader onBack={onBack} actionLabel="Sign up" onAction={onSwitch} />
      <Sheet title="Welcome back!" sub="Login using your email and password">
        <View style={s.form}>
          <TextField label="Email" value={email} onChangeText={setEmail} placeholder="Enter your email"
            keyboardType="email-address" autoComplete="email" textContentType="emailAddress"
            error={emailErr} valid={!emailErr && isEmail(email)} />
          <TextField label="Password" password value={password} onChangeText={setPassword}
            placeholder="Enter your password" autoComplete="current-password" textContentType="password"
            error={pwErr} onSubmitEditing={submit} />
          <Button title="Login" disabled={!email || !password} onPress={submit} />
          <Pressable accessibilityRole="button" onPress={() => (onForgot ? onForgot() : onDone('Reset link sent to your email.'))}>
            <Text style={s.link}>Forgot password?</Text>
          </Pressable>
        </View>
        <SocialButtons onPick={(p) => onDone(`Continuing with ${p}…`)} />
      </Sheet>
    </View>
  );
}

/* ---------- Sign up ---------- */
const RULES = [
  { label: '8+ characters', test: (v: string) => v.length >= 8 },
  { label: 'Uppercase', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'Number', test: (v: string) => /\d/.test(v) },
  { label: 'Symbol', test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export function SignUp({ onBack, onSwitch, onDone, onCreated, preset }: Nav & {
  onCreated?: (r: SignUpResult) => void;
  preset?: { email?: string; phone?: string; password?: string; agreed?: boolean; submitted?: boolean };
}) {
  const [email, setEmail] = useState(preset?.email ?? '');
  const [phone, setPhone] = useState(preset?.phone ?? '');
  const [password, setPassword] = useState(preset?.password ?? '');
  const [agreed, setAgreed] = useState(preset?.agreed ?? false);
  const [submitted, setSubmitted] = useState(preset?.submitted ?? false);

  const digits = phone.replace(/\D/g, '');
  const allRules = RULES.every((r) => r.test(password));
  const emailErr = submitted && !isEmail(email) ? 'Invalid email address' : '';
  const phoneErr = submitted && digits.length !== 10 ? 'Enter a valid 10-digit phone number' : '';
  const pwErr = submitted && !allRules ? 'Password doesn’t meet all requirements' : '';

  const submit = () => {
    setSubmitted(true);
    if (isEmail(email) && digits.length === 10 && allRules && agreed) {
      if (onCreated) onCreated({ email });
      else onDone('Account created! Check your email to verify.');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <AuthHeader onBack={onBack} actionLabel="Login" onAction={onSwitch} />
      <Sheet title="Let’s sign you up" sub="Fill in your information to create an account">
        <View style={s.form}>
          <TextField label="Email" value={email} onChangeText={setEmail} placeholder="Enter your email"
            keyboardType="email-address" autoComplete="email" textContentType="emailAddress"
            error={emailErr} valid={!emailErr && isEmail(email)} />
          <TextField label="Phone number" value={phone} onChangeText={setPhone} placeholder="Enter your phone number"
            keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber"
            error={phoneErr} valid={!phoneErr && digits.length === 10}
            prefix={<View style={s.prefix}><Text style={s.prefixText}>🇺🇸 +1</Text></View>} />
          <View>
            <TextField label="Password" password value={password} onChangeText={setPassword}
              placeholder="Create a password" autoComplete="new-password" textContentType="newPassword" error={pwErr} />
            {!!password && (
              <View style={s.rules}>
                {RULES.map((r) => {
                  const ok = r.test(password);
                  return (
                    <View key={r.label} style={s.rule}>
                      <View style={[s.tick, ok && s.tickOk]}>{ok && <TickIcon />}</View>
                      <Text style={[s.ruleText, ok && { color: colors.text }]}>{r.label}</Text>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
          <View style={s.terms}>
            <Switch value={agreed} onValueChange={setAgreed} accessibilityLabel="Agree to Terms and Privacy Policy"
              trackColor={{ true: colors.primary, false: colors.surface2 }} thumbColor="#fff" />
            <Text style={s.termsText}>I agree to the <Text style={s.linkInline}>Terms</Text> & <Text style={s.linkInline}>Privacy Policy</Text></Text>
          </View>
          <Button title="Create account" disabled={!email || !phone || !password || !agreed} onPress={submit} />
        </View>
        <SocialButtons onPick={(p) => onDone(`Continuing with ${p}…`)} />
      </Sheet>
    </View>
  );
}

const s = StyleSheet.create({
  sheet: { flex: 1, backgroundColor: colors.screen, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  sheetContent: { paddingHorizontal: 24, paddingTop: 42, paddingBottom: 16 },
  title: { color: colors.text, fontSize: 23, fontWeight: '700' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 4 },
  form: { gap: 14, marginTop: 22 },
  link: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  linkInline: { color: colors.primary, fontWeight: '600' },
  prefix: { paddingRight: 8, borderRightWidth: 1, borderRightColor: colors.border },
  prefixText: { color: colors.text, fontSize: 13 },
  rules: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  rule: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tick: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  tickOk: { backgroundColor: colors.primary, borderColor: colors.primary },
  ruleText: { color: colors.faint, fontSize: 11.5 },
  terms: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  termsText: { color: colors.muted, fontSize: 12.5, flex: 1 },
});
