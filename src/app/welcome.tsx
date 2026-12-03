import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo, Animated, Image, Pressable, ScrollView, StyleSheet, Text,
  useWindowDimensions, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useInventory } from '../kitchen/store';
import { finishWelcome } from '../onboarding/firstVisit';
import { colors, fonts } from '../theme';
import { ActionButton } from '../ui';

export default function Welcome() {
  const [recipe, setRecipe] = useState(false);
  const [spinach, setSpinach] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leaveLock = useRef(false);
  const scroll = useRef<ScrollView>(null);
  const fade = useRef(new Animated.Value(1)).current;
  const [reduceMotion, setReduceMotion] = useState(true);
  const { setDraft, ready } = useInventory();
  const { height, width } = useWindowDimensions();

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(value => { if (active) setReduceMotion(value); })
      .catch(() => { /* Keep motion reduced when the platform cannot report a preference. */ });
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => { active = false; listener.remove(); fade.stopAnimation(); };
  }, [fade]);

  function showRecipe(next: boolean) {
    setRecipe(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
    AccessibilityInfo.announceForAccessibility(next
      ? (spinach ? 'Example recipe. Spinach frittata.' : 'Example recipe. Skillet frittata.')
      : 'Example kitchen.');
    fade.stopAnimation();
    if (reduceMotion) { fade.setValue(1); return; }
    fade.setValue(0.65);
    Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }).start();
  }

  async function openKitchen(addFood: boolean) {
    if (leaveLock.current) return;
    leaveLock.current = true;
    setLeaving(true);
    await finishWelcome();
    if (addFood) setDraft({});
    router.replace('/inventory');
  }

  return <SafeAreaView style={s.safe}>
    <View style={s.shell}>
      <View style={s.header}>
        <View style={s.brand} accessible accessibilityLabel="PantryShare">
          <Ionicons name="leaf" size={22} color={colors.green} accessible={false} />
          <Text style={s.wordmark}>pantryshare</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={recipe ? 'My Kitchen' : 'Skip'} disabled={leaving} onPress={() => openKitchen(false)}
          style={({ pressed }) => [s.link, pressed && s.pressed]}>
          <Text style={s.linkText}>{recipe ? 'My Kitchen' : 'Skip'}</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.green} />
        </Pressable>
      </View>
      <ScrollView ref={scroll} style={s.scroll} contentContainerStyle={s.content}>
        <Animated.View style={{ opacity: fade }}>
          <Text style={s.kicker}>{recipe ? 'EXAMPLE RECIPE' : 'EXAMPLE KITCHEN'}</Text>
          <Text accessibilityRole="header" style={[s.title, width < 360 && s.smallTitle]}>
            {recipe ? (spinach ? 'Spinach frittata' : 'Skillet frittata') : 'What can I cook tonight?'}
          </Text>
          <Image accessible accessibilityLabel="A golden egg frittata in a skillet with fresh spinach on the side"
            source={require('../../assets/onboarding/frittata.jpg')} resizeMode="cover"
            style={[s.photo, { height: Math.min(recipe ? 200 : 255, height * 0.26) }]} />
          {recipe ? <>
            <View style={s.recipeHeader}>
              <Text style={s.sectionTitle}>In the pan</Text>
              <Text style={s.meta}>1 serving</Text>
            </View>
            <Text style={s.instructions}>{spinach
              ? 'After pickup, wilt the spinach in a little oil. Add three beaten eggs, cover and cook over low heat until the center is set.'
              : 'Beat three eggs. Warm a little oil in a small skillet. Pour in the eggs, cover and cook over low heat until the center is set.'}</Text>
            <Pressable accessibilityRole="checkbox" aria-checked={spinach} accessibilityState={{ checked: spinach }}
              accessibilityLabel="Include spinach, requires pickup" onPress={() => setSpinach(!spinach)}
              style={({ pressed }) => [s.option, spinach && s.selected, pressed && s.pressed]}>
              <Ionicons name={spinach ? 'checkbox' : 'square-outline'} size={22} color={colors.green} />
              <View style={s.details}><Text style={s.rowTitle}>Include spinach</Text><Text style={s.meta}>Neighbor’s extra · requires pickup</Text></View>
            </Pressable>
          </> : <>
            <Ingredient icon="basket-outline" label="In your kitchen" food="3 eggs + a little oil" />
            <Ingredient icon="people-outline" label="Nearby · optional pickup" food="A handful of spinach" />
          </>}
        </Animated.View>
      </ScrollView>
      <View style={s.footer}>
        <ActionButton label={recipe ? 'Add my first ingredient' : 'See what I can cook'}
          icon={recipe ? 'add' : 'arrow-forward'} disabled={leaving || (recipe && !ready)}
          onPress={recipe ? () => openKitchen(true) : () => showRecipe(true)} />
        {recipe ? <Pressable accessibilityRole="button" style={s.back} onPress={() => showRecipe(false)}>
          <Text style={s.linkText}>Back to ingredients</Text>
        </Pressable> : null}
      </View>
    </View>
  </SafeAreaView>;
}

function Ingredient({ icon, label, food }: { icon: 'basket-outline' | 'people-outline'; label: string; food: string }) {
  return <View style={s.row} accessible accessibilityLabel={label + '. ' + food}>
    <View style={[s.icon, icon === 'people-outline' && s.neighborIcon]}><Ionicons name={icon} size={23} color={colors.green} /></View>
    <View style={s.details}><Text style={s.meta}>{label}</Text><Text style={s.rowTitle}>{food}</Text></View>
  </View>;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  shell: { width: '100%', maxWidth: 600, alignSelf: 'center', flex: 1 },
  header: { paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 58 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  wordmark: { fontFamily: fonts.black, fontSize: 22, letterSpacing: -1.2, color: colors.green },
  link: { minHeight: 44, paddingHorizontal: 6, flexDirection: 'row', alignItems: 'center', gap: 6 },
  linkText: { fontFamily: fonts.semibold, color: colors.green, fontSize: 15 },
  pressed: { opacity: 0.75 }, scroll: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 12 },
  kicker: { color: '#8D4B29', fontFamily: fonts.extrabold, fontSize: 12, letterSpacing: 1.8 },
  title: { marginTop: 6, marginBottom: 18, color: colors.green, fontFamily: fonts.black, fontSize: 47, lineHeight: 51, letterSpacing: -2.5 },
  smallTitle: { fontSize: 39, lineHeight: 43 },
  photo: { width: '100%', borderRadius: 18, backgroundColor: '#DEC0A0', marginBottom: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#D8D9C9' },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DBE8D3' },
  neighborIcon: { backgroundColor: '#F3DABE' }, details: { flex: 1, gap: 2 },
  rowTitle: { fontFamily: fonts.bold, color: colors.ink, fontSize: 18, letterSpacing: -0.4 },
  meta: { fontFamily: fonts.medium, color: '#506052', fontSize: 14 },
  recipeHeader: { marginTop: 12, flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 12 },
  sectionTitle: { fontFamily: fonts.bold, color: colors.green, fontSize: 23, letterSpacing: -0.8 },
  instructions: { marginTop: 6, color: colors.ink, fontFamily: fonts.regular, fontSize: 17, lineHeight: 25 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#BECBB9', borderRadius: 15, marginTop: 15, padding: 13 },
  selected: { backgroundColor: colors.greenSoft, borderColor: colors.green },
  footer: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 10 },
  back: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
});
