import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { hasSeenWelcome } from '../onboarding/firstVisit';
import { colors } from '../theme';

export default function Index() {
  const [seen, setSeen] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    hasSeenWelcome().then(value => { if (active) setSeen(value); });
    return () => { active = false; };
  }, []);

  if (seen === null) return <View style={{ flex: 1, justifyContent: 'center' }}>
    <ActivityIndicator accessibilityLabel="Opening your kitchen" color={colors.green} />
  </View>;
  return <Redirect href={seen ? '/inventory' : '/welcome'} />;
}
