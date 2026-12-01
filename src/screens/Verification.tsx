import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertIcon, Badge, Button, CheckIcon, Heading, Keypad, MailIcon, TopBar, Waves } from '../components/ui';
import { colors } from '../theme';

const LEN = 4;
/** Demo code. Replace with a real backend check. */
const DEMO_CODE = '1234';
const RESEND_SECONDS = 30;

type Status = 'idle' | 'error' | 'success';

export function Verification({ email, onBack, onVerified, preset }: {
  email: string;
  onBack: () => void;
  onVerified: () => void;
  preset?: { code?: string; status?: Status; timer?: number };
}) {
  const [code, setCode] = useState(preset?.code ?? '');
  const [status, setStatus] = useState<Status>(preset?.status ?? 'idle');
  const [timer, setTimer] = useState(preset?.timer ?? RESEND_SECONDS);

  useEffect(() => {
    if (timer <= 0 || preset) return;
    const t = setTimeout(() => setTimer((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, preset]);

  const onKey = (k: string) => {
    if (status === 'success') return;
    setStatus('idle');
    setCode((c) => (k === '⌫' ? c.slice(0, -1) : c.length < LEN ? c + k : c));
  };

  const verify = () => {
    if (code === DEMO_CODE) {
      setStatus('success');
      setTimeout(onVerified, 700);
    } else setStatus('error');
  };

  const boxStyle = status === 'error' ? s.boxErr : status === 'success' ? s.boxOk : null;

  return (
    <View style={{ flex: 1 }}>
      <View style={{ height: 120 }}><Waves /><TopBar onBack={onBack} />
        <View style={s.badge}><Badge><MailIcon /></Badge></View>
      </View>
      <View style={s.body}>
        <Heading center title="Check your email" sub={`We sent a ${LEN}-digit code to ${email}`} />
        <View style={s.boxes} accessibilityLabel={`Code entered: ${code.split('').join(' ')}`}>
          {Array.from({ length: LEN }).map((_, i) => {
            const active = status === 'idle' && i === code.length;
            return (
              <View key={i} style={[s.box, active && s.boxActive, boxStyle]}>
                <Text style={s.digit}>{code[i] ?? ''}</Text>
              </View>
            );
          })}
        </View>
        <View style={s.statusRow}>
          {status === 'error' ? (
            <><AlertIcon /><Text style={[s.status, { color: colors.error }]}>Wrong code, please try again</Text></>
          ) : status === 'success' ? (
            <><CheckIcon color={colors.success} size={14} /><Text style={[s.status, { color: colors.success }]}>Verified successfully</Text></>
          ) : timer > 0 ? (
            <Text style={s.status}>Resend code in <Text style={{ color: colors.text }}>00:{String(timer).padStart(2, '0')}</Text></Text>
          ) : (
            <Text style={s.status}>Didn’t get a code? <Text style={s.link} onPress={() => { setTimer(RESEND_SECONDS); setCode(''); }}>Resend</Text></Text>
          )}
        </View>
        <Button title={status === 'success' ? 'Verified' : 'Verify'} disabled={code.length < LEN} onPress={verify} />
        <Pressable onPress={onBack}><Text style={[s.status, { textAlign: 'center', marginTop: 10 }]}>Wrong email? <Text style={s.link}>Change</Text></Text></Pressable>
      </View>
      <Keypad onKey={onKey} />
    </View>
  );
}

const s = StyleSheet.create({
  badge: { position: 'absolute', bottom: 0, alignSelf: 'center' },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 16 },
  boxes: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 24 },
  box: { width: 54, height: 58, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  boxActive: { borderColor: colors.primary },
  boxErr: { borderColor: colors.error, backgroundColor: 'rgba(240,82,95,0.12)' },
  boxOk: { borderColor: colors.success, backgroundColor: 'rgba(60,207,142,0.12)' },
  digit: { color: colors.text, fontSize: 22, fontWeight: '700' },
  statusRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, marginVertical: 18, minHeight: 18 },
  status: { color: colors.muted, fontSize: 12.5 },
  link: { color: colors.primary, fontWeight: '600' },
});
