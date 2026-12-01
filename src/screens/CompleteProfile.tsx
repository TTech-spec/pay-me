import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, ChevronDown, Heading, TextField, TopBar, flow } from '../components/ui';
import { colors, radius } from '../theme';

const GENDERS = ['Female', 'Male', 'Prefer not to say'];

/** Formats raw digits as DD/MM/YYYY while typing. */
const maskDate = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
};

export type Profile = { name: string; gender: string; dob: string; photo: boolean; notify: boolean };

export function CompleteProfile({ onBack, onNext, preset }: {
  onBack: () => void;
  onNext: (p: Profile) => void;
  preset?: Partial<Profile> & { genderOpen?: boolean };
}) {
  const [name, setName] = useState(preset?.name ?? '');
  const [gender, setGender] = useState(preset?.gender ?? '');
  const [open, setOpen] = useState(preset?.genderOpen ?? false);
  const [dob, setDob] = useState(preset?.dob ?? '');
  // Photo is a placeholder until real image picking (expo-image-picker) is added.
  const [photo, setPhoto] = useState(preset?.photo ?? false);
  const [notify, setNotify] = useState(preset?.notify ?? false);

  const ready = name.trim().length > 1 && !!gender && dob.length === 10;
  const initials = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <View style={{ flex: 1 }}>
      <TopBar onBack={onBack} />
      <ScrollView style={flow.body} keyboardShouldPersistTaps="handled">
        <Heading title="Complete Profile" sub="Tell us a bit about yourself so we can personalise your experience." />
        <Pressable accessibilityRole="button" accessibilityLabel="Add profile photo" onPress={() => setPhoto((p) => !p)} style={s.avatarWrap}>
          {photo ? (
            <LinearGradient colors={['#f2b69a', '#c9876a']} style={s.avatar}>
              <Text style={s.initials}>{initials || 'AT'}</Text>
            </LinearGradient>
          ) : (
            <View style={[s.avatar, s.avatarEmpty]}>
              <Svg width={40} height={40} viewBox="0 0 24 24" fill={colors.faint}><Circle cx={12} cy={8} r={4} /><Path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" /></Svg>
            </View>
          )}
          <View style={s.cam}>
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}><Path d="M3 8h4l2-3h6l2 3h4v12H3z" /><Circle cx={12} cy={13} r={3.5} /></Svg>
          </View>
        </Pressable>

        <View style={{ gap: 14 }}>
          <TextField label="Full name" value={name} onChangeText={setName} placeholder="Enter your full name" autoComplete="name" autoCapitalize="words" />

          <View>
            <Text style={s.label}>Gender</Text>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen((o) => !o)}
              style={[s.select, open && { borderColor: colors.primary }]}>
              <Text style={[s.selectText, !gender && { color: colors.faint }]}>{gender || 'Choose your gender'}</Text>
              <ChevronDown />
            </Pressable>
            {open && (
              <View style={s.menu}>
                {GENDERS.map((g) => (
                  <Pressable key={g} accessibilityRole="menuitem" onPress={() => { setGender(g); setOpen(false); }}
                    style={[s.menuItem, g === gender && { backgroundColor: colors.primary }]}>
                    <Text style={s.selectText}>{g}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          <TextField label="Date of birth" value={dob} onChangeText={(v) => setDob(maskDate(v))} placeholder="DD/MM/YYYY" keyboardType="number-pad" maxLength={10} />

          <View style={s.toggle}>
            <Switch value={notify} onValueChange={setNotify} accessibilityLabel="Keep me notified"
              trackColor={{ true: colors.primary, false: colors.surface2 }} thumbColor="#fff" />
            <Text style={s.toggleText}>Keep me updated with offers and news</Text>
          </View>
        </View>
      </ScrollView>
      <View style={flow.footer}>
        <Button title="Continue" disabled={!ready} onPress={() => onNext({ name, gender, dob, photo, notify })} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  avatarWrap: { alignSelf: 'center', marginVertical: 22 },
  avatar: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center' },
  avatarEmpty: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed' },
  initials: { color: '#fff', fontSize: 28, fontWeight: '700' },
  cam: { position: 'absolute', right: 0, bottom: 2, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary,
    borderWidth: 2, borderColor: colors.screen, alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 },
  select: { height: 48, paddingHorizontal: 12, borderRadius: radius, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectText: { color: colors.text, fontSize: 14 },
  menu: { marginTop: 6, padding: 4, borderRadius: radius, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  menuItem: { paddingVertical: 11, paddingHorizontal: 10, borderRadius: 8 },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  toggleText: { color: colors.muted, fontSize: 12.5, flex: 1 },
});
