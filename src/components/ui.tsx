import { ReactNode, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius } from '../theme';

/* ---------- Icons ---------- */
type IconProps = { color?: string; size?: number };

export const BackIcon = ({ color = colors.text, size = 22 }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M15 18l-6-6 6-6" />
  </Svg>
);
export const EyeIcon = ({ off, color = colors.muted }: IconProps & { off?: boolean }) => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    {off ? (
      <Path d="M17.9 17.9A10.4 10.4 0 0112 19C5 19 1 12 1 12a18.4 18.4 0 015.1-5.9M9.9 5.2A10 10 0 0112 5c7 0 11 7 11 7a18.5 18.5 0 01-2.2 3.2M1 1l22 22" />
    ) : (
      <>
        <Path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
        <Circle cx={12} cy={12} r={3} />
      </>
    )}
  </Svg>
);
export const CheckIcon = ({ color = colors.primary, size = 18 }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Circle cx={12} cy={12} r={10} fill={color} />
    <Path d="M8 12.5l2.5 2.5L16 9.5" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
  </Svg>
);
export const TickIcon = () => (
  <Svg width={9} height={9} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round">
    <Path d="M5 12l5 5L20 7" />
  </Svg>
);
export const AlertIcon = () => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={colors.error} strokeWidth={2}>
    <Circle cx={12} cy={12} r={10} />
    <Path d="M12 8v4M12 16h.01" strokeLinecap="round" />
  </Svg>
);
const GoogleIcon = () => (
  <Svg width={18} height={18} viewBox="0 0 48 48">
    <Path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1124 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1044 24c0-1.2-.1-2.4-.4-3.5z" />
    <Path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0124 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 006.3 14.7z" />
    <Path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0112.7 28l-6.5 5A20 20 0 0024 44z" />
    <Path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 01-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5z" />
  </Svg>
);
const AppleIcon = () => (
  <Svg width={17} height={17} viewBox="0 0 24 24" fill={colors.text}>
    <Path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4zM13.9 4.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />
  </Svg>
);

/* ---------- Brand ---------- */
export function LogoCoin({ size = 56 }: { size?: number }) {
  const s = size * 0.55;
  return (
    <LinearGradient
      colors={['#ffe789', colors.gold, '#c99d1e']}
      start={{ x: 0.2, y: 0.1 }}
      end={{ x: 0.9, y: 1 }}
      style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
        borderWidth: 4, borderColor: 'rgba(244,207,77,0.25)' }}
    >
      <Svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#3b2f05" strokeWidth={1.6}>
        <Circle cx={12} cy={12} r={3} />
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i * Math.PI) / 3;
          return <Circle key={i} cx={12 + Math.cos(a) * 7} cy={12 + Math.sin(a) * 7} r={2.2} />;
        })}
      </Svg>
    </LinearGradient>
  );
}

/** Concentric contour lines used as the decorative backdrop. */
export function Waves({ style }: { style?: ViewStyle }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: 0.6 }, style]}>
      <Svg width="100%" height="100%" viewBox="0 0 375 400" preserveAspectRatio="xMidYMid slice">
        <G>
          {Array.from({ length: 16 }).map((_, i) => (
            <Ellipse key={i} cx={187} cy={200} rx={40 + i * 18} ry={30 + i * 14} fill="none" stroke="#2a2d3f" strokeWidth={1}
              rotation={-8 + i * 1.5} origin="187, 200" />
          ))}
        </G>
      </Svg>
    </View>
  );
}

/** Credit card graphic used in onboarding heroes. */
export function BankCard({ width = 190 }: { width?: number }) {
  return (
    <LinearGradient
      colors={['#9ea2ff', colors.primary, '#a7d8f0']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[cardStyles.card, { width, height: width / 1.6 }]}
    >
      <View style={cardStyles.row}><Text style={cardStyles.small}>Paychain</Text><Text style={cardStyles.brand}>VISA</Text></View>
      <Text style={cardStyles.num}>••••  ••••  ••••  4528</Text>
      <View style={cardStyles.row}><Text style={cardStyles.small}>Adekola T.</Text><Text style={cardStyles.small}>09/29</Text></View>
    </LinearGradient>
  );
}
const cardStyles = StyleSheet.create({
  card: { borderRadius: 14, padding: 12, justifyContent: 'space-between',
    shadowColor: colors.primary, shadowOpacity: 0.4, shadowRadius: 18, shadowOffset: { width: 0, height: 8 } },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  small: { color: '#fff', fontSize: 9, fontWeight: '600' },
  brand: { color: '#fff', fontSize: 11, fontWeight: '800', fontStyle: 'italic' },
  num: { color: '#fff', fontSize: 11, letterSpacing: 1, fontWeight: '600' },
});

/* ---------- Buttons ---------- */
export function Button({ title, onPress, variant = 'primary', disabled, icon }: {
  title: string; onPress?: () => void; variant?: 'primary' | 'ghost'; disabled?: boolean; icon?: ReactNode;
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        btn.base,
        primary ? btn.primary : btn.ghost,
        disabled && btn.disabled,
        pressed && { opacity: 0.85 },
      ]}
    >
      {icon}
      <Text style={[btn.text, disabled && { color: colors.faint }]}>{title}</Text>
    </Pressable>
  );
}
const btn = StyleSheet.create({
  base: { height: 48, borderRadius: radius, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primary: { backgroundColor: colors.primary },
  ghost: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  disabled: { backgroundColor: colors.surface2 },
  text: { color: colors.text, fontSize: 15, fontWeight: '600' },
});

/* ---------- Text field ---------- */
type FieldProps = Omit<TextInputProps, 'onChange'> & {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  error?: string;
  valid?: boolean;
  password?: boolean;
  prefix?: ReactNode;
};

export function TextField({ label, error, valid, password, prefix, ...input }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <View>
      <Text style={field.label}>{label}</Text>
      <View style={[field.wrap, focused && field.focused, !!error && field.invalid]}>
        {prefix}
        <TextInput
          {...input}
          accessibilityLabel={label}
          secureTextEntry={password && !shown}
          placeholderTextColor={colors.faint}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCapitalize="none"
          style={field.input}
        />
        {password ? (
          <Pressable accessibilityRole="button" accessibilityLabel={shown ? 'Hide password' : 'Show password'}
            hitSlop={10} onPress={() => setShown((s) => !s)}>
            <EyeIcon off={shown} />
          </Pressable>
        ) : valid ? (
          <CheckIcon />
        ) : null}
      </View>
      {!!error && (
        <View style={field.errRow} accessibilityRole="alert">
          <AlertIcon />
          <Text style={field.err}>{error}</Text>
        </View>
      )}
    </View>
  );
}
const field = StyleSheet.create({
  label: { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 },
  wrap: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius },
  focused: { borderColor: colors.primary },
  invalid: { borderColor: colors.error },
  input: { flex: 1, color: colors.text, fontSize: 14, height: '100%', outlineStyle: 'none' } as never,
  errRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  err: { color: colors.error, fontSize: 12 },
});

/* ---------- Social login ---------- */
export function SocialButtons({ onPick }: { onPick: (p: string) => void }) {
  return (
    <View style={{ marginTop: 20 }}>
      <View style={social.divider}>
        <View style={social.line} />
        <Text style={social.or}>or continue with</Text>
        <View style={social.line} />
      </View>
      <View style={social.row}>
        <View style={{ flex: 1 }}><Button variant="ghost" title="Google" icon={<GoogleIcon />} onPress={() => onPick('Google')} /></View>
        <View style={{ flex: 1 }}><Button variant="ghost" title="Apple" icon={<AppleIcon />} onPress={() => onPick('Apple')} /></View>
      </View>
    </View>
  );
}
const social = StyleSheet.create({
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  or: { color: colors.faint, fontSize: 12 },
  row: { flexDirection: 'row', gap: 10 },
});

/* ---------- Auth header ---------- */
export function AuthHeader({ onBack, actionLabel, onAction }: { onBack: () => void; actionLabel: string; onAction: () => void }) {
  return (
    <View style={{ height: 150, zIndex: 2, elevation: 2 }}>
      <Waves />
      <View style={hdr.bar}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={10} onPress={onBack} style={hdr.icon}>
          <BackIcon />
        </Pressable>
        <Pressable accessibilityRole="button" hitSlop={10} onPress={onAction}>
          <Text style={hdr.action}>{actionLabel}</Text>
        </Pressable>
      </View>
      <View style={hdr.logo}><LogoCoin size={56} /></View>
    </View>
  );
}
const hdr = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 4 },
  icon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  action: { color: colors.text, fontSize: 14, fontWeight: '600' },
  logo: { position: 'absolute', bottom: -28, alignSelf: 'center', zIndex: 2 },
});

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/* ---------- Shared building blocks for the flow screens ---------- */

/** Plain top bar with back button over the wave backdrop. */
export function TopBar({ onBack, right }: { onBack: () => void; right?: ReactNode }) {
  return (
    <View style={hdr.bar}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={10} onPress={onBack} style={hdr.icon}>
        <BackIcon />
      </Pressable>
      {right}
    </View>
  );
}

/** Round icon badge (purple) used by verification / success screens. */
export function Badge({ children, size = 56, tone = 'primary' }: { children: ReactNode; size?: number; tone?: 'primary' | 'gold' }) {
  const c = tone === 'gold' ? ['#ffe789', colors.gold, '#c99d1e'] as const : ['#9ea2ff', colors.primary, '#4b50d8'] as const;
  return (
    <LinearGradient colors={c} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }}
      style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
        borderWidth: 4, borderColor: tone === 'gold' ? 'rgba(244,207,77,0.25)' : 'rgba(109,114,246,0.3)' }}>
      {children}
    </LinearGradient>
  );
}

export const MailIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinejoin="round">
    <Rect x={3} y={5} width={18} height={14} rx={2} />
    <Path d="M3 7l9 6 9-6" />
  </Svg>
);
export const LockIcon = ({ color = '#3b2f05' }: IconProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <Rect x={5} y={10} width={14} height={10} rx={2} />
    <Path d="M8 10V7a4 4 0 018 0v3" />
  </Svg>
);
export const SearchIcon = () => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={colors.muted} strokeWidth={2}>
    <Circle cx={11} cy={11} r={7} /><Path d="M20 20l-4-4" strokeLinecap="round" />
  </Svg>
);
export const ChevronDown = ({ color = colors.muted }: IconProps) => (
  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round"><Path d="M6 9l6 6 6-6" /></Svg>
);
export const PinIcon = ({ color = colors.primary, size = 18 }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}><Path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" /></Svg>
);

/** Heading + subtitle used at the top of most flow screens. */
export function Heading({ title, sub, center }: { title: string; sub?: string; center?: boolean }) {
  return (
    <View style={{ alignItems: center ? 'center' : 'flex-start' }}>
      <Text style={[flow.title, center && { textAlign: 'center' }]}>{title}</Text>
      {!!sub && <Text style={[flow.sub, center && { textAlign: 'center' }]}>{sub}</Text>}
    </View>
  );
}

/** Numeric keypad used on OTP / PIN screens instead of the system keyboard. */
export function Keypad({ onKey }: { onKey: (k: string) => void }) {
  const keys = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['', ''], ['0', '+'], ['⌫', '']];
  return (
    <View style={flow.keypad}>
      {keys.map(([k, sub], i) =>
        k ? (
          <Pressable key={i} accessibilityRole="button" accessibilityLabel={k === '⌫' ? 'Delete' : k} onPress={() => onKey(k)}
            style={({ pressed }) => [flow.key, k !== '⌫' && flow.keyBg, pressed && { opacity: 0.6 }]}>
            <Text style={flow.keyText}>{k}</Text>
            {!!sub && <Text style={flow.keySub}>{sub}</Text>}
          </Pressable>
        ) : <View key={i} style={flow.key} />,
      )}
    </View>
  );
}

/** Selectable row with a radio/check on the right (delivery method, country list, dropdown). */
export function OptionRow({ title, sub, left, selected, onPress }: { title: string; sub?: string; left?: ReactNode; selected?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress}
      style={[flow.option, selected && flow.optionOn]}>
      {left}
      <View style={{ flex: 1 }}>
        <Text style={flow.optTitle}>{title}</Text>
        {!!sub && <Text style={flow.optSub}>{sub}</Text>}
      </View>
      <View style={[flow.radio, selected && flow.radioOn]}>{selected && <TickIcon />}</View>
    </Pressable>
  );
}

export const flow = StyleSheet.create({
  title: { color: colors.text, fontSize: 23, fontWeight: '700' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 6, lineHeight: 19 },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 12 },
  footer: { paddingHorizontal: 24, paddingBottom: 8, gap: 10 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#0d0e14', paddingHorizontal: 6, paddingTop: 8, paddingBottom: 4, gap: 6, justifyContent: 'center' },
  key: { width: '31.5%', height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  keyBg: { backgroundColor: colors.surface },
  keyText: { color: colors.text, fontSize: 20, fontWeight: '500' },
  keySub: { color: colors.muted, fontSize: 8, letterSpacing: 1.5 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  optionOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  optTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
  optSub: { color: colors.muted, fontSize: 12, marginTop: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  radioOn: { backgroundColor: colors.primary, borderColor: colors.primary },
});
