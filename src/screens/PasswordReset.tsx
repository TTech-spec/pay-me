import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Badge, Button, Heading, LockIcon, TextField, TickIcon, TopBar, Waves, flow, isEmail } from '../components/ui';
import { colors } from '../theme';

/* Step 1: ask for the email the reset code goes to */
export function ResetPassword({ onBack, onNext, preset }: { onBack: () => void; onNext: (email: string) => void; preset?: string }) {
  const [email, setEmail] = useState(preset ?? '');
  const [touched, setTouched] = useState(false);
  const err = touched && !isEmail(email) ? 'Enter a valid email address' : '';
  return (
    <View style={{ flex: 1 }}>
      <View style={s.top}><Waves /><TopBar onBack={onBack} /><View style={s.badge}><Badge tone="gold"><LockIcon /></Badge></View></View>
      <ScrollView style={flow.body} keyboardShouldPersistTaps="handled">
        <Heading title="Reset Password" sub="Enter the email linked to your account and we’ll send you a verification code." />
        <View style={{ marginTop: 22 }}>
          <TextField label="Email" value={email} onChangeText={setEmail} placeholder="Enter your email" keyboardType="email-address"
            autoComplete="email" error={err} valid={isEmail(email)} />
        </View>
      </ScrollView>
      <View style={flow.footer}>
        <Button title="Continue" disabled={!email} onPress={() => { setTouched(true); if (isEmail(email)) onNext(email); }} />
      </View>
    </View>
  );
}

const RULES = [
  { label: '8+ characters', test: (v: string) => v.length >= 8 },
  { label: 'Uppercase', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'Number', test: (v: string) => /\d/.test(v) },
  { label: 'Symbol', test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

/* Step 3 (after OTP): choose a new password */
export function CreateNewPassword({ onBack, onDone, preset }: { onBack: () => void; onDone: () => void; preset?: { pw: string; confirm: string } }) {
  const [pw, setPw] = useState(preset?.pw ?? '');
  const [confirm, setConfirm] = useState(preset?.confirm ?? '');
  const strong = RULES.every((r) => r.test(pw));
  const mismatch = confirm.length > 0 && confirm !== pw ? 'Passwords don’t match' : '';
  return (
    <View style={{ flex: 1 }}>
      <View style={s.top}><Waves /><TopBar onBack={onBack} /><View style={s.badge}><Badge tone="gold"><LockIcon /></Badge></View></View>
      <ScrollView style={flow.body} keyboardShouldPersistTaps="handled">
        <Heading title="Create New Password" sub="Your new password must be different from previously used passwords." />
        <View style={{ gap: 14, marginTop: 22 }}>
          <View>
            <TextField label="Create password" password value={pw} onChangeText={setPw} placeholder="Enter new password" autoComplete="new-password" />
            {!!pw && (
              <View style={s.rules}>
                {RULES.map((r) => {
                  const ok = r.test(pw);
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
          <TextField label="Confirm new password" password value={confirm} onChangeText={setConfirm} placeholder="Re-enter new password" error={mismatch} />
        </View>
      </ScrollView>
      <View style={flow.footer}>
        <Button title="Save" disabled={!strong || confirm !== pw} onPress={onDone} />
      </View>
    </View>
  );
}

/* Step 4: success */
export function PasswordChanged({ onLogin }: { onLogin: () => void }) {
  return (
    <View style={{ flex: 1 }}>
      <View style={s.successHero}>
        <Waves />
        <Badge size={96}>
          <Svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round"><Path d="M5 12l5 5L20 7" /></Svg>
        </Badge>
      </View>
      <View style={[flow.footer, { gap: 18 }]}>
        <Heading center title="Password changed!" sub="Your password has been changed successfully. Use your new password to log in." />
        <Button title="Back to Login" onPress={onLogin} />
      </View>
    </View>
  );
}


const s = StyleSheet.create({
  top: { height: 150 },
  badge: { position: 'absolute', bottom: 10, alignSelf: 'center' },
  successHero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  rules: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  rule: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tick: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  tickOk: { backgroundColor: colors.primary, borderColor: colors.primary },
  ruleText: { color: colors.faint, fontSize: 11.5 },
});
