import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Button, ChevronDown, Heading, OptionRow, PinIcon, SearchIcon, TextField, TopBar, flow } from '../components/ui';
import { colors, radius } from '../theme';

/* ---------- 1. Select card type ---------- */
const CARD_COLORS: { name: string; c: readonly [string, string, string] }[] = [
  { name: 'Serenity Cascade', c: ['#c3e6ff', '#7d8cff', '#5d62e8'] },
  { name: 'Sunset Ember', c: ['#ffd29a', '#ff7a6b', '#c2408f'] },
  { name: 'Emerald Mist', c: ['#b6f5d8', '#3ccf8e', '#167a6b'] },
  { name: 'Midnight', c: ['#4a4f6b', '#23263a', '#0e0f18'] },
];

export function SelectCard({ onBack, onNext, initial = 0 }: { onBack: () => void; onNext: (card: string) => void; initial?: number }) {
  const [idx, setIdx] = useState(initial);
  const card = CARD_COLORS[idx];
  return (
    <View style={{ flex: 1 }}>
      <TopBar onBack={onBack} />
      <View style={flow.body}>
        <Heading title="Select card type" sub="Pick a design for your new Paychain debit card." />
        <View style={s.cardArea}>
          <LinearGradient colors={card.c} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.vcard}>
            <View style={s.vrow}><Text style={s.vsmall}>Paychain</Text><Text style={s.vbrand}>VISA</Text></View>
            <View style={s.chip} />
            <View>
              <Text style={s.vnum}>4528  ••••  ••••  0921</Text>
              <Text style={[s.vsmall, { marginTop: 10 }]}>ADEKOLA TIMOTHY</Text>
            </View>
          </LinearGradient>
        </View>
        <View style={s.swatches}>
          {CARD_COLORS.map((cc, i) => (
            <Pressable key={cc.name} accessibilityRole="radio" accessibilityLabel={cc.name} accessibilityState={{ selected: i === idx }}
              onPress={() => setIdx(i)} style={[s.swatchRing, i === idx && { borderColor: colors.text }]}>
              <LinearGradient colors={cc.c} style={s.swatch} />
            </Pressable>
          ))}
        </View>
        <Text style={s.cardName}>{card.name}</Text>
      </View>
      <View style={flow.footer}><Button title="Continue" onPress={() => onNext(card.name)} /></View>
    </View>
  );
}

/* ---------- 2. Delivery method ---------- */
const METHODS = [
  { id: 'dhl', name: 'DHL Express', sub: '1–2 business days · $12.00', color: '#ffcc00' },
  { id: 'fedex', name: 'FedEx', sub: '2–3 business days · $8.50', color: '#7d4cdb' },
  { id: 'ups', name: 'UPS Standard', sub: '3–5 business days · $5.00', color: '#8a5a2b' },
  { id: 'post', name: 'Postal Service', sub: '5–7 business days · Free', color: '#3ccf8e' },
];

export function DeliveryMethod({ onBack, onNext, initial = 'fedex' }: { onBack: () => void; onNext: (m: string) => void; initial?: string }) {
  const [sel, setSel] = useState(initial);
  return (
    <View style={{ flex: 1 }}>
      <TopBar onBack={onBack} />
      <ScrollView style={flow.body}>
        <Heading title="Delivery method" sub="Choose how you’d like to receive your physical card." />
        <View style={{ gap: 10, marginTop: 20 }} accessibilityRole="radiogroup">
          {METHODS.map((m) => (
            <OptionRow key={m.id} title={m.name} sub={m.sub} selected={sel === m.id} onPress={() => setSel(m.id)}
              left={<View style={[s.carrier, { backgroundColor: m.color }]}><Text style={s.carrierText}>{m.name[0]}</Text></View>} />
          ))}
        </View>
      </ScrollView>
      <View style={flow.footer}><Button title="Continue" onPress={() => onNext(sel)} /></View>
    </View>
  );
}

/* ---------- 3. Address ---------- */
export const COUNTRIES = [
  { flag: '🇳🇬', name: 'Nigeria' }, { flag: '🇺🇸', name: 'United States' }, { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇨🇦', name: 'Canada' }, { flag: '🇬🇭', name: 'Ghana' }, { flag: '🇰🇪', name: 'Kenya' },
  { flag: '🇿🇦', name: 'South Africa' }, { flag: '🇩🇪', name: 'Germany' }, { flag: '🇫🇷', name: 'France' },
  { flag: '🇦🇪', name: 'United Arab Emirates' }, { flag: '🇮🇳', name: 'India' },
];

export type Address = { country: string; street: string; city: string; zip: string };

function MapPreview() {
  // Placeholder map illustration; swap for react-native-maps when location is wired up.
  return (
    <View style={s.map}>
      <Svg width="100%" height="100%" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice">
        <Rect width={320} height={160} fill="#e8ecef" />
        <Path d="M0 120 C80 90 120 140 200 100 S300 60 320 80 V160 H0Z" fill="#cfe9d4" />
        <Path d="M-10 40 L330 70" stroke="#fff" strokeWidth={10} />
        <Path d="M90 -10 L140 170" stroke="#fff" strokeWidth={8} />
        <Path d="M230 -10 L210 170" stroke="#fff" strokeWidth={6} />
        <Path d="M0 100 C100 80 220 130 330 110" stroke="#9cc6ff" strokeWidth={6} fill="none" />
      </Svg>
      <View style={s.mapPin}><PinIcon color="#f4a623" size={34} /></View>
    </View>
  );
}

export function AddressDetails({ onBack, onPickCountry, onNext, value }: {
  onBack: () => void; onPickCountry: () => void; onNext: (a: Address) => void; value: Address;
}) {
  const [a, setA] = useState(value);
  const flag = COUNTRIES.find((c) => c.name === a.country)?.flag ?? '🌍';
  const ready = !!a.country && a.street.length > 3 && a.city.length > 1;
  return (
    <View style={{ flex: 1 }}>
      <TopBar onBack={onBack} />
      <ScrollView style={flow.body} keyboardShouldPersistTaps="handled">
        <Heading title="Set address detail" sub="Where should we send your card?" />
        <MapPreview />
        <Pressable style={s.useLoc} accessibilityRole="button"
          onPress={() => setA({ country: 'Nigeria', street: '12 Admiralty Way, Lekki Phase 1', city: 'Lagos', zip: '106104' })}>
          <PinIcon /><Text style={s.useLocText}>Use my current location</Text>
        </Pressable>
        <View style={{ gap: 14 }}>
          <View>
            <Text style={s.label}>Country</Text>
            <Pressable style={s.select} onPress={onPickCountry} accessibilityRole="button">
              <Text style={[s.selectText, !a.country && { color: colors.faint }]}>{a.country ? `${flag}  ${a.country}` : 'Select country'}</Text>
              <ChevronDown />
            </Pressable>
          </View>
          <TextField label="Street address" value={a.street} onChangeText={(street) => setA({ ...a, street })} placeholder="House number and street" autoComplete="street-address" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><TextField label="City" value={a.city} onChangeText={(city) => setA({ ...a, city })} placeholder="City" /></View>
            <View style={{ flex: 1 }}><TextField label="Postal code" value={a.zip} onChangeText={(zip) => setA({ ...a, zip })} placeholder="Code" keyboardType="number-pad" /></View>
          </View>
        </View>
      </ScrollView>
      <View style={flow.footer}><Button title="Continue" disabled={!ready} onPress={() => onNext(a)} /></View>
    </View>
  );
}

/* ---------- 4. Country picker ---------- */
export function SelectCountry({ onBack, onSelect, selected, initialQuery = '' }: {
  onBack: () => void; onSelect: (name: string) => void; selected?: string; initialQuery?: string;
}) {
  const [q, setQ] = useState(initialQuery);
  const list = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <View style={{ flex: 1 }}>
      <TopBar onBack={onBack} />
      <View style={[flow.body, { flex: 1 }]}>
        <Heading title="Select a country" />
        <View style={s.search}>
          <SearchIcon />
          <TextInput value={q} onChangeText={setQ} placeholder="Search country" placeholderTextColor={colors.faint}
            style={s.searchInput} accessibilityLabel="Search country" autoCorrect={false} />
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 12 }}>
          {list.length === 0 && <Text style={[s.selectText, { color: colors.muted, textAlign: 'center', marginTop: 24 }]}>No countries match “{q}”</Text>}
          {list.map((c) => (
            <Pressable key={c.name} accessibilityRole="radio" accessibilityState={{ selected: c.name === selected }} onPress={() => onSelect(c.name)} style={s.countryRow}>
              <Text style={{ fontSize: 20 }}>{c.flag}</Text>
              <Text style={[s.selectText, { flex: 1 }]}>{c.name}</Text>
              {c.name === selected && <Text style={{ color: colors.primary, fontWeight: '700' }}>✓</Text>}
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

/* ---------- 5. Confirm address (bottom sheet) ---------- */
export function ConfirmAddress({ address, name, onEdit, onConfirm }: { address: Address; name: string; onEdit: () => void; onConfirm: () => void }) {
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <View style={s.scrim} />
      <View style={s.sheet} accessibilityViewIsModal>
        <View style={s.grabber} />
        <Text style={s.sheetTitle}>Confirm address</Text>
        <View style={{ alignItems: 'center', marginVertical: 18, gap: 10 }}>
          <Badge size={64}><PinIcon color="#fff" size={26} /></Badge>
          <Text style={s.name}>{name}</Text>
          <Text style={s.addr}>{address.street}{'\n'}{address.city} {address.zip}, {address.country}</Text>
        </View>
        <View style={{ gap: 10 }}>
          <Button title="Confirm address" onPress={onConfirm} />
          <Button title="Edit address" variant="ghost" onPress={onEdit} />
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  cardArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  vcard: { width: 200, height: 316, borderRadius: 18, padding: 18, justifyContent: 'space-between',
    shadowColor: colors.primary, shadowOpacity: 0.45, shadowRadius: 30, shadowOffset: { width: 0, height: 14 } },
  vrow: { flexDirection: 'row', justifyContent: 'space-between' },
  vsmall: { color: '#fff', fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },
  vbrand: { color: '#fff', fontSize: 16, fontWeight: '800', fontStyle: 'italic' },
  vnum: { color: '#fff', fontSize: 13, fontWeight: '600', letterSpacing: 1 },
  chip: { width: 36, height: 28, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.55)' },
  swatches: { flexDirection: 'row', justifyContent: 'center', gap: 14, marginTop: 10 },
  swatchRing: { padding: 3, borderRadius: 20, borderWidth: 2, borderColor: 'transparent' },
  swatch: { width: 26, height: 26, borderRadius: 13 },
  cardName: { color: colors.text, textAlign: 'center', fontSize: 15, fontWeight: '600', marginVertical: 14 },

  carrier: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  carrierText: { color: '#111', fontWeight: '800', fontSize: 15 },

  map: { height: 150, borderRadius: radius, overflow: 'hidden', marginTop: 18 },
  mapPin: { position: 'absolute', top: 40, left: '50%', marginLeft: -17 },
  useLoc: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, marginVertical: 8,
    borderRadius: radius, backgroundColor: colors.primarySoft },
  useLocText: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  label: { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 6 },
  select: { height: 48, paddingHorizontal: 12, borderRadius: radius, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectText: { color: colors.text, fontSize: 14 },

  search: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 46, paddingHorizontal: 12, marginVertical: 14,
    borderRadius: radius, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.primary },
  searchInput: { flex: 1, color: colors.text, fontSize: 14, height: '100%', outlineStyle: 'none' } as never,
  countryRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },

  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.55)' },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingTop: 10 },
  grabber: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.faint, alignSelf: 'center', marginBottom: 14 },
  sheetTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  name: { color: colors.text, fontSize: 16, fontWeight: '700' },
  addr: { color: colors.muted, fontSize: 13, textAlign: 'center', lineHeight: 19 },
});
