import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo, Animated, Image, Pressable, ScrollView, StyleSheet, Text,
  useWindowDimensions, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { finishWelcome } from '../onboarding/firstVisit';
import { colors, fonts } from '../theme';
import { ActionButton } from '../ui';

const steps = [
  {
    heading: 'Find food nearby.',
    body: 'Share extra food with neighbors and get meal ideas using what you have.',
    photo: require('../../assets/onboarding/tomatoes.jpg'), example: 'Example listing',
    item: '3 garden tomatoes', detail: 'Kerrytown · Pickup today, 4–6 pm',
  },
  {
    heading: 'See what you can cook.',
    body: 'Have pasta at home? Pick up those tomatoes and you have the start of dinner.',
    photo: require('../../assets/onboarding/pasta.jpg'), example: 'Example recipe',
    item: 'Tomato pasta', detail: 'Your pasta + your neighbor’s tomatoes',
  },
  {
    heading: 'Share your extras.',
    body: 'Made an extra portion? Offer it to a neighbor. You can share groceries and baking ingredients, too.',
    photo: require('../../assets/onboarding/portion.jpg'), example: 'Example offer',
    item: '1 portion of tomato pasta', detail: 'Kerrytown · Pickup today, 6–7 pm',
  },
];

export default function Welcome() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const leaveLock = useRef(false);
  const scroll = useRef<ScrollView>(null);
  const fade = useRef(new Animated.Value(1)).current;
  const reduceMotion = useRef(true);
  const { height, width } = useWindowDimensions();
  const step = steps[index];
  const last = index === steps.length - 1;

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (active) reduceMotion.current = value;
    }).catch(() => {});
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', value => {
      reduceMotion.current = value;
    });
    return () => { active = false; listener.remove(); fade.stopAnimation(); };
  }, [fade]);

  function goTo(next: number) {
    setIndex(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
    AccessibilityInfo.announceForAccessibility(`Step ${next + 1} of ${steps.length}. ${steps[next].heading}`);
    fade.stopAnimation();
    if (reduceMotion.current) {
      fade.setValue(1);
    } else {
      fade.setValue(0.75);
      Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    }
  }

  async function explore() {
    if (leaveLock.current) return;
    leaveLock.current = true;
    setLeaving(true);
    await finishWelcome();
    router.replace('/leftovers');
  }

  return <SafeAreaView style={s.safe}>
    <View style={s.shell}>
      <View style={s.header}>
        <View style={s.brand} accessible accessibilityLabel="PantryShare">
          <Ionicons name="leaf" size={23} color={colors.green} />
          <Text style={s.wordmark}>pantryshare</Text>
        </View>
        <Pressable accessibilityRole="button" disabled={leaving} onPress={explore}
          style={({ pressed }) => [s.textButton, pressed && s.pressed]}>
          <Text style={s.link}>Skip</Text>
        </Pressable>
      </View>
      <View style={s.progress}>
        <View style={s.track} accessible={false}>
          {steps.map((entry, i) => <View key={entry.example} style={[s.bar, i <= index && s.filled]} />)}
        </View>
        <Text style={s.count}>{index + 1} of {steps.length}</Text>
      </View>
      <ScrollView ref={scroll} style={s.scroll} contentContainerStyle={s.content}>
        <Animated.View style={{ opacity: fade }}>
          <Text accessibilityRole="header" style={[s.heading, width < 360 && s.smallHeading]}>{step.heading}</Text>
          <Text style={s.body}>{step.body}</Text>
          <View style={s.card}>
            <Image source={step.photo} accessible={false} resizeMode="cover"
              style={[s.photo, { height: Math.min(290, height * 0.31) }]} />
            <View style={s.caption}>
              <Text style={s.example}>{step.example}</Text>
              <Text style={s.item}>{step.item}</Text>
              <Text style={s.detail}>{step.detail}</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
      <View style={s.footer}>
        {index > 0 && <Pressable accessibilityRole="button" disabled={leaving}
          style={({ pressed }) => [s.back, pressed && s.pressed]} onPress={() => goTo(index - 1)}>
          <Text style={s.link}>Back</Text>
        </Pressable>}
        <View style={s.next}><ActionButton label={last ? 'Explore nearby food' : 'Next'} icon="arrow-forward"
          disabled={leaving} onPress={last ? explore : () => goTo(index + 1)} /></View>
      </View>
    </View>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  shell: { width: '100%', maxWidth: 600, alignSelf: 'center', flex: 1 },
  header: { paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 56 },
  brand: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  wordmark: { fontFamily: fonts.black, color: colors.green, fontSize: 22, letterSpacing: -1 },
  textButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  link: { fontFamily: fonts.bold, color: colors.green, fontSize: 16 },
  pressed: { opacity: 0.65 },
  progress: { marginHorizontal: 22, flexDirection: 'row', gap: 14, alignItems: 'center', marginVertical: 10 },
  track: { flexDirection: 'row', gap: 5, flex: 1 }, bar: { flex: 1, height: 4, backgroundColor: '#D5DACD', borderRadius: 2 },
  filled: { backgroundColor: colors.green }, count: { color: '#495C49', fontFamily: fonts.semibold, fontSize: 14 },
  scroll: { flex: 1 }, content: { paddingHorizontal: 22, paddingVertical: 15 },
  heading: { fontFamily: fonts.black, color: colors.green, fontSize: 42, lineHeight: 46, letterSpacing: -2 },
  smallHeading: { fontSize: 35, lineHeight: 39 },
  body: { fontFamily: fonts.regular, color: colors.ink, fontSize: 18, lineHeight: 26, marginTop: 10 },
  card: { marginTop: 20, borderRadius: 19, overflow: 'hidden', backgroundColor: '#FFFDF7', borderWidth: 1, borderColor: '#DFDFD0' },
  photo: { width: '100%', backgroundColor: colors.greenSoft },
  caption: { padding: 16, gap: 4 }, example: { color: '#704021', fontFamily: fonts.bold, fontSize: 13 },
  item: { color: colors.green, fontFamily: fonts.extrabold, fontSize: 23, letterSpacing: -0.7 },
  detail: { color: '#4C5C50', fontFamily: fonts.medium, fontSize: 15, lineHeight: 21 },
  footer: { flexDirection: 'row', gap: 10, paddingHorizontal: 22, paddingTop: 8, paddingBottom: 10, alignItems: 'center' },
  back: { alignItems: 'center', justifyContent: 'center', minHeight: 50, minWidth: 58 }, next: { flex: 1 },
});
