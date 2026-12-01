import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CheckIcon } from './src/components/ui';
import { Login, SignUp } from './src/screens/Auth';
import { Onboarding, Splash } from './src/screens/Onboarding';
import { CreateNewPassword, PasswordChanged, ResetPassword } from './src/screens/PasswordReset';
import { Verification } from './src/screens/Verification';
import { CompleteProfile } from './src/screens/CompleteProfile';
import { Address, AddressDetails, ConfirmAddress, DeliveryMethod, SelectCard, SelectCountry } from './src/screens/CardDelivery';
import { colors } from './src/theme';

type Route =
  | 'splash' | 'onboarding' | 'login' | 'signup'
  | 'reset' | 'resetVerify' | 'newPassword' | 'passwordChanged'
  | 'signupVerify' | 'profile' | 'card' | 'delivery' | 'address' | 'country' | 'confirmAddress';

const noop = () => {};
const EMPTY_ADDRESS: Address = { country: '', street: '', city: '', zip: '' };

function Flow() {
  const [route, setRoute] = useState<Route>('splash');
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const go = setRoute;
  const screens: Record<Route, React.ReactNode> = {
    splash: <Splash onDone={() => go('onboarding')} />,
    onboarding: <Onboarding onCreate={() => go('signup')} onLogin={() => go('login')} />,
    login: <Login onBack={() => go('onboarding')} onSwitch={() => go('signup')} onDone={setToast} onForgot={() => go('reset')} />,
    signup: (
      <SignUp onBack={() => go('onboarding')} onSwitch={() => go('login')} onDone={setToast}
        onCreated={({ email: e }) => { setEmail(e); go('signupVerify'); }} />
    ),

    // Password reset: email -> code -> new password -> success
    reset: <ResetPassword onBack={() => go('login')} onNext={(e) => { setEmail(e); go('resetVerify'); }} />,
    resetVerify: <Verification email={email} onBack={() => go('reset')} onVerified={() => go('newPassword')} />,
    newPassword: <CreateNewPassword onBack={() => go('resetVerify')} onDone={() => go('passwordChanged')} />,
    passwordChanged: <PasswordChanged onLogin={() => go('login')} />,

    // Registration: verify email -> profile -> card -> delivery -> address -> confirm
    signupVerify: <Verification email={email} onBack={() => go('signup')} onVerified={() => go('profile')} />,
    profile: <CompleteProfile onBack={() => go('signupVerify')} onNext={(p) => { setName(p.name); go('card'); }} />,
    card: <SelectCard onBack={() => go('profile')} onNext={() => go('delivery')} />,
    delivery: <DeliveryMethod onBack={() => go('card')} onNext={() => go('address')} />,
    address: (
      <AddressDetails key={address.country} value={address} onBack={() => go('delivery')}
        onPickCountry={() => go('country')} onNext={(a) => { setAddress(a); go('confirmAddress'); }} />
    ),
    country: <SelectCountry selected={address.country} onBack={() => go('address')} onSelect={(c) => { setAddress({ ...address, country: c }); go('address'); }} />,
    confirmAddress: (
      <ConfirmAddress name={name || 'You'} address={address} onEdit={() => go('address')}
        onConfirm={() => { setToast('All set! Your card is on its way.'); go('login'); }} />
    ),
  };

  return (
    <SafeAreaView style={styles.root}>
      {!!toast && (
        <View style={styles.toast} accessibilityRole="alert">
          <CheckIcon color={colors.success} />
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
      {screens[route]}
    </SafeAreaView>
  );
}

/* Web-only design board: every screen state side by side, like the Figma file. Open /#gallery */
function Frame({ children }: { children: React.ReactNode }) {
  return <View style={styles.frame}>{children}</View>;
}
function Gallery() {
  const nav = { onBack: noop, onSwitch: noop, onDone: noop };
  const me = 'adekola@paychain.com';
  const addr: Address = { country: 'Nigeria', street: '12 Admiralty Way, Lekki Phase 1', city: 'Lagos', zip: '106104' };
  const rows: [string, React.ReactNode[]][] = [
    ['Onboarding', [<Splash key="s" />, ...[0, 1, 2].map((i) => <Onboarding key={i} initialStep={i} onCreate={noop} onLogin={noop} />)]],
    ['Onboarding / Alt', [0, 1, 2].map((i) => <Onboarding key={i} variant="alt" initialStep={i} onCreate={noop} onLogin={noop} />)],
    ['Login & Sign up', [
      <Login key="1" {...nav} />,
      <Login key="2" {...nav} preset={{ email: me, password: 'Secret#2026' }} />,
      <Login key="3" {...nav} preset={{ email: 'adekola@paychain', password: '1234', submitted: true }} />,
      <SignUp key="4" {...nav} />,
      <SignUp key="5" {...nav} preset={{ email: me, phone: '5550142233' }} />,
      <SignUp key="6" {...nav} preset={{ email: me, phone: '555014', password: 'Secret#2026', submitted: true }} />,
      <SignUp key="7" {...nav} preset={{ email: me, phone: '5550142233', password: 'secret' }} />,
      <SignUp key="8" {...nav} preset={{ email: me, phone: '5550142233', password: 'Secret#2026', agreed: true }} />,
    ]],
    ['Password Reset', [
      <ResetPassword key="1" onBack={noop} onNext={noop} />,
      <ResetPassword key="2" onBack={noop} onNext={noop} preset={me} />,
      <CreateNewPassword key="3" onBack={noop} onDone={noop} />,
      <CreateNewPassword key="4" onBack={noop} onDone={noop} preset={{ pw: 'NewSecret#26', confirm: 'NewSecret#26' }} />,
      <PasswordChanged key="5" onLogin={noop} />,
    ]],
    ['Verification', [
      <Verification key="1" email={me} onBack={noop} onVerified={noop} preset={{ timer: 30 }} />,
      <Verification key="2" email={me} onBack={noop} onVerified={noop} preset={{ code: '12', timer: 24 }} />,
      <Verification key="3" email={me} onBack={noop} onVerified={noop} preset={{ code: '4821', status: 'error', timer: 12 }} />,
      <Verification key="4" email={me} onBack={noop} onVerified={noop} preset={{ code: '123', timer: 0 }} />,
      <Verification key="5" email={me} onBack={noop} onVerified={noop} preset={{ code: '1234', status: 'success', timer: 0 }} />,
    ]],
    ['Complete Profile', [
      <CompleteProfile key="1" onBack={noop} onNext={noop} />,
      <CompleteProfile key="2" onBack={noop} onNext={noop} preset={{ name: 'Adekola Timothy', genderOpen: true }} />,
      <CompleteProfile key="3" onBack={noop} onNext={noop} preset={{ name: 'Adekola Timothy', gender: 'Male', dob: '14/03/1996', photo: true, notify: true }} />,
    ]],
    ['Create Card & Delivery', [
      <SelectCard key="1" onBack={noop} onNext={noop} />,
      <DeliveryMethod key="2" onBack={noop} onNext={noop} />,
      <AddressDetails key="3" onBack={noop} onPickCountry={noop} onNext={noop} value={addr} />,
      <SelectCountry key="4" onBack={noop} onSelect={noop} selected="Nigeria" />,
      <ConfirmAddress key="5" name="Adekola Timothy" address={addr} onEdit={noop} onConfirm={noop} />,
    ]],
  ];
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 24, gap: 36 }}>
      {rows.map(([title, screens]) => (
        <View key={title}>
          <Text style={styles.galleryTitle}>{title}</Text>
          <ScrollView horizontal contentContainerStyle={{ gap: 20 }}>
            {screens.map((sc, i) => <Frame key={i}>{sc}</Frame>)}
          </ScrollView>
        </View>
      ))}
    </ScrollView>
  );
}

export default function App() {
  const gallery = Platform.OS === 'web' && typeof location !== 'undefined' && location.hash === '#gallery';
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {gallery ? <Gallery /> : <Flow />}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.screen },
  toast: { position: 'absolute', top: 56, left: 16, right: 16, zIndex: 10, flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 12, borderRadius: 12, backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.border },
  toastText: { color: colors.text, fontSize: 13, flex: 1 },
  frame: { width: 375, height: 812, borderRadius: 36, overflow: 'hidden', backgroundColor: colors.screen,
    borderWidth: 1, borderColor: colors.border, paddingTop: 44, paddingBottom: 20 },
  galleryTitle: { color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: 14 },
});
