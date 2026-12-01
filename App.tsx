import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CheckIcon } from './src/components/ui';
import { Login, SignUp } from './src/screens/Auth';
import { Onboarding, Splash } from './src/screens/Onboarding';
import { colors } from './src/theme';

type Route = 'splash' | 'onboarding' | 'login' | 'signup';
const noop = () => {};

function Flow() {
  const [route, setRoute] = useState<Route>('splash');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <SafeAreaView style={styles.root}>
      {!!toast && (
        <View style={styles.toast} accessibilityRole="alert">
          <CheckIcon color={colors.success} />
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
      {route === 'splash' && <Splash onDone={() => setRoute('onboarding')} />}
      {route === 'onboarding' && <Onboarding onCreate={() => setRoute('signup')} onLogin={() => setRoute('login')} />}
      {route === 'login' && <Login onBack={() => setRoute('onboarding')} onSwitch={() => setRoute('signup')} onDone={setToast} />}
      {route === 'signup' && <SignUp onBack={() => setRoute('onboarding')} onSwitch={() => setRoute('login')} onDone={setToast} />}
    </SafeAreaView>
  );
}

/* Web-only design board: every screen state side by side, like the Figma file. Open /#gallery */
function Frame({ children }: { children: React.ReactNode }) {
  return <View style={styles.frame}>{children}</View>;
}
function Gallery() {
  const nav = { onBack: noop, onSwitch: noop, onDone: noop };
  const rows: [string, React.ReactNode[]][] = [
    ['Onboarding', [<Splash key="s" />, ...[0, 1, 2].map((i) => <Onboarding key={i} initialStep={i} onCreate={noop} onLogin={noop} />)]],
    ['Onboarding / Alt', [0, 1, 2].map((i) => <Onboarding key={i} variant="alt" initialStep={i} onCreate={noop} onLogin={noop} />)],
    ['Login & Sign up', [
      <Login key="1" {...nav} />,
      <Login key="2" {...nav} preset={{ email: 'adekola@paychain.com', password: 'Secret#2026' }} />,
      <Login key="3" {...nav} preset={{ email: 'adekola@paychain', password: '1234', submitted: true }} />,
      <SignUp key="4" {...nav} />,
      <SignUp key="5" {...nav} preset={{ email: 'adekola@paychain.com', phone: '5550142233' }} />,
      <SignUp key="6" {...nav} preset={{ email: 'adekola@paychain.com', phone: '555014', password: 'Secret#2026', submitted: true }} />,
      <SignUp key="7" {...nav} preset={{ email: 'adekola@paychain.com', phone: '5550142233', password: 'secret' }} />,
      <SignUp key="8" {...nav} preset={{ email: 'adekola@paychain.com', phone: '5550142233', password: 'Secret#2026', agreed: true }} />,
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
