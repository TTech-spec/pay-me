import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop } from 'react-native-svg';
import { BankCard, Button, LogoCoin, Waves } from '../components/ui';
import { colors } from '../theme';

export function Splash({ onDone }: { onDone?: () => void }) {
  useEffect(() => {
    if (!onDone) return;
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <View style={s.splash}>
      <Waves />
      <LogoCoin size={68} />
      <Text style={s.splashName}>Paychain</Text>
    </View>
  );
}

/* ---------- Hero illustrations ---------- */
function Mock({ children }: { children: React.ReactNode }) {
  return <View style={s.mock}>{children}</View>;
}

function HeroWallet() {
  return (
    <Mock>
      <Text style={s.mockLabel}>Total balance</Text>
      <Text style={s.mockBalance}>$12,480.50</Text>
      <BankCard width={174} />
      <View style={s.mockRow}>
        {['↑', '↓', '⇄', '+'].map((k) => (
          <View key={k} style={s.mockIcon}><Text style={s.mockIconText}>{k}</Text></View>
        ))}
      </View>
    </Mock>
  );
}

function HeroChart() {
  return (
    <Mock>
      <Text style={s.mockLabel}>This month</Text>
      <Text style={s.mockBalance}>$3,214.00</Text>
      <Svg width="100%" height={80} viewBox="0 0 180 80" preserveAspectRatio="none">
        <Defs>
          <SvgGradient id="g" x1="0" x2="0" y1="0" y2="1">
            <Stop offset="0" stopColor={colors.primary} stopOpacity={0.5} />
            <Stop offset="1" stopColor={colors.primary} stopOpacity={0} />
          </SvgGradient>
        </Defs>
        <Path d="M0 60 C20 40 35 65 55 45 S90 20 110 38 S150 10 180 22 V80 H0Z" fill="url(#g)" />
        <Path d="M0 60 C20 40 35 65 55 45 S90 20 110 38 S150 10 180 22" fill="none" stroke="#8d92ff" strokeWidth={2} />
      </Svg>
      <View style={s.mockItem}>
        <View style={s.mockIcon}><Text style={s.mockIconText}>☕</Text></View>
        <Text style={s.mockItemText}>Coffee shop</Text>
        <Text style={s.mockAmt}>-$4.50</Text>
      </View>
      <View style={s.mockItem}>
        <View style={s.mockIcon}><Text style={s.mockIconText}>↓</Text></View>
        <Text style={s.mockItemText}>Salary</Text>
        <Text style={[s.mockAmt, { color: colors.success }]}>+$2,400</Text>
      </View>
    </Mock>
  );
}

function HeroSend() {
  return (
    <Mock>
      <Text style={[s.mockLabel, { textAlign: 'center' }]}>Send to Jane Cooper</Text>
      <Text style={s.mockAmount}>$65.00</Text>
      <View style={s.keys}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => (
          <View key={k} style={s.key}><Text style={s.keyText}>{k}</Text></View>
        ))}
      </View>
    </Mock>
  );
}

function HeroCards({ step }: { step: number }) {
  const tilt = [-18, -10, -4][step];
  return (
    <View style={{ width: 280, height: 300, transform: [{ rotate: `${tilt}deg` }] }}>
      <View style={{ position: 'absolute', top: 20, left: 60, opacity: 0.45 }}><BankCard width={220} /></View>
      <View style={{ position: 'absolute', top: 85, left: 30, opacity: 0.75 }}><BankCard width={220} /></View>
      <View style={{ position: 'absolute', top: 150, left: 0 }}><BankCard width={220} /></View>
    </View>
  );
}

const SLIDES = [
  { title: 'Simplify Your Financial Life', text: 'All-in-one banking, payments and budget management, in one place.', Hero: HeroWallet },
  { title: 'Your Finances, One Tap Away', text: 'Track every transaction, spot trends and stay on top of your goals.', Hero: HeroChart },
  { title: 'Revolutionize Your Finances', text: 'Send, receive and split money instantly with anyone, anywhere.', Hero: HeroSend },
];
const ALT_TITLE = 'Finances with Cutting-Edge Banking Technology';
const ALT_TEXT = 'Secure cards, instant transfers and smart insights built for your daily life.';

type Props = { variant?: 'default' | 'alt'; initialStep?: number; onCreate: () => void; onLogin: () => void };

export function Onboarding({ variant = 'default', initialStep = 0, onCreate, onLogin }: Props) {
  const [step, setStep] = useState(initialStep);
  const isAlt = variant === 'alt';
  const { title, text, Hero } = SLIDES[step];

  return (
    <View style={{ flex: 1 }}>
      <Pressable style={s.hero} accessibilityLabel="Next slide" onPress={() => setStep((n) => (n + 1) % 3)}>
        <Waves />
        {isAlt ? <HeroCards step={step} /> : <Hero />}
      </Pressable>
      <View style={s.body}>
        <Text style={s.title}>{isAlt ? ALT_TITLE : title}</Text>
        <Text style={s.text}>{isAlt ? ALT_TEXT : text}</Text>
      </View>
      <View style={s.dots}>
        {SLIDES.map((_, i) => (
          <Pressable key={i} accessibilityRole="tab" accessibilityState={{ selected: i === step }} accessibilityLabel={`Slide ${i + 1}`}
            hitSlop={8} onPress={() => setStep(i)} style={[s.dot, i === step && s.dotActive]} />
        ))}
      </View>
      <View style={s.actions}>
        <Button title="Create new account" onPress={onCreate} />
        <Button title="Login" variant="ghost" onPress={onLogin} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  splashName: { color: colors.text, fontSize: 19, fontWeight: '700' },

  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  body: { paddingHorizontal: 24, paddingTop: 8, alignItems: 'center' },
  title: { color: colors.text, fontSize: 23, fontWeight: '700', textAlign: 'center', lineHeight: 30 },
  text: { color: colors.muted, fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 21 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginVertical: 18 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.faint },
  dotActive: { width: 20, backgroundColor: colors.primary },
  actions: { gap: 10, paddingHorizontal: 24, paddingBottom: 8 },

  mock: { width: 210, height: 330, marginTop: 70, borderRadius: 30, backgroundColor: '#0d0e14',
    borderWidth: 6, borderColor: '#2a2d3d', paddingVertical: 18, paddingHorizontal: 12, gap: 10 },
  mockLabel: { color: colors.muted, fontSize: 10 },
  mockBalance: { color: colors.text, fontSize: 19, fontWeight: '700' },
  mockRow: { flexDirection: 'row', justifyContent: 'space-around' },
  mockIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center' },
  mockIconText: { color: colors.text, fontSize: 12 },
  mockItem: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 10, backgroundColor: colors.surface },
  mockItemText: { color: colors.text, fontSize: 10, flex: 1 },
  mockAmt: { color: colors.text, fontSize: 10, fontWeight: '600' },
  mockAmount: { color: colors.text, fontSize: 28, fontWeight: '700', textAlign: 'center', paddingVertical: 8 },
  keys: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 'auto' },
  key: { width: '31%', paddingVertical: 8, borderRadius: 8, backgroundColor: colors.surface, alignItems: 'center' },
  keyText: { color: colors.text, fontSize: 12, fontWeight: '600' },
});
