import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';
import { Link, Stack } from 'expo-router';
import { ChevronRight, MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, Pressable, ScrollView, View } from 'react-native';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
};

const SCREEN_OPTIONS = {
  light: {
    title: 'React Native Reusables',
    headerStyle: { backgroundColor: THEME.light.background },
    headerRight: () => <ThemeToggle />,
  },
  dark: {
    title: 'React Native Reusables',
    headerStyle: { backgroundColor: THEME.dark.background },
    headerRight: () => <ThemeToggle />,
  },
};

const IMAGE_STYLE: ImageStyle = {
  height: 76,
  width: 76,
};

const CORE_COMPONENTS = [
  { id: 'accordion', name: 'Accordion', description: 'Collapsible content panels' },
  { id: 'alert', name: 'Alert', description: 'Status messages and notifications' },
  { id: 'alert-dialog', name: 'Alert Dialog', description: 'Modal dialogs with actions' },
  { id: 'avatar', name: 'Avatar', description: 'User profile images with fallbacks' },
  { id: 'badge', name: 'Badge', description: 'Status indicators and labels' },
  { id: 'button', name: 'Button', description: 'Interactive buttons with variants' },
  { id: 'card', name: 'Card', description: 'Content containers with headers and footers' },
  { id: 'checkbox', name: 'Checkbox', description: 'Toggleable selection controls' },
  { id: 'dialog', name: 'Dialog', description: 'Modal overlays for content' },
  { id: 'input', name: 'Input', description: 'Text input fields with validation' },
  { id: 'label', name: 'Label', description: 'Form field labels and descriptions' },
  { id: 'popover', name: 'Popover', description: 'Floating content panels' },
  { id: 'progress', name: 'Progress', description: 'Loading and progress indicators' },
  { id: 'radio-group', name: 'Radio Group', description: 'Exclusive selection controls' },
  { id: 'select', name: 'Select', description: 'Dropdown selection menus' },
  { id: 'separator', name: 'Separator', description: 'Visual content dividers' },
  { id: 'skeleton', name: 'Skeleton', description: 'Loading placeholder screens' },
  { id: 'switch', name: 'Switch', description: 'Toggle switches for settings' },
  { id: 'text', name: 'Text', description: 'Typography with multiple variants' },
];

const ADVANCED_COMPONENTS = [
  { id: 'aspect-ratio', name: 'Aspect Ratio', description: 'Responsive container ratios' },
  { id: 'collapsible', name: 'Collapsible', description: 'Expandable content areas' },
  { id: 'context-menu', name: 'Context Menu', description: 'Right-click context menus' },
  { id: 'dropdown-menu', name: 'Dropdown Menu', description: 'Advanced dropdown menus' },
  { id: 'hover-card', name: 'Hover Card', description: 'Cards that appear on hover' },
  { id: 'icon', name: 'Icon', description: 'Lucide icon components' },
  { id: 'menubar', name: 'Menubar', description: 'Desktop-style menu bars' },
  {
    id: 'native-only-animated-view',
    name: 'Native Only Animated View',
    description: 'Platform-specific animations',
  },
  { id: 'tabs', name: 'Tabs', description: 'Tabbed interface navigation' },
  { id: 'textarea', name: 'Textarea', description: 'Multi-line text input fields' },
  { id: 'toggle', name: 'Toggle', description: 'Individual toggle buttons' },
  { id: 'toggle-group', name: 'Toggle Group', description: 'Grouped toggle button sets' },
  { id: 'tooltip', name: 'Tooltip', description: 'Hover information tooltips' },
];

export default function Screen() {
  const { colorScheme } = useColorScheme();

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS[colorScheme ?? 'light']} />
      <ScrollView className="flex-1">
        <View className="items-center gap-8 p-6 pb-8">
          <Image source={LOGO[colorScheme ?? 'light']} style={IMAGE_STYLE} resizeMode="contain" />

          <View className="gap-2 px-0">
            <Text variant="h3">Component Examples</Text>
            <Text className="text-muted-foreground">Tap any component to view its examples</Text>
          </View>

          {/* Core Components */}
          <View className="w-full gap-4">
            <Text variant="h4">Core Components</Text>
            <View className="gap-2">
              {CORE_COMPONENTS.map((component) => (
                <Link key={component.id} href={`/${component.id}`} asChild>
                  <Pressable className="rounded-lg border border-border p-4 active:bg-accent active:opacity-70">
                    <View className="flex-row items-center justify-between">
                      <View className="gap-1">
                        <Text className="font-medium">{component.name}</Text>
                        <Text className="text-sm text-muted-foreground">
                          {component.description}
                        </Text>
                      </View>
                      <Icon as={ChevronRight} size={16} className="text-muted-foreground" />
                    </View>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>

          {/* Advanced Components */}
          <View className="w-full gap-4">
            <Text variant="h4">Advanced Components</Text>
            <View className="gap-2">
              {ADVANCED_COMPONENTS.map((component) => (
                <Link key={component.id} href={`/${component.id}`} asChild>
                  <Pressable className="rounded-lg border border-border p-4 active:bg-accent active:opacity-70">
                    <View className="flex-row items-center justify-between">
                      <View className="gap-1">
                        <Text className="font-medium">{component.name}</Text>
                        <Text className="text-sm text-muted-foreground">
                          {component.description}
                        </Text>
                      </View>
                      <Icon as={ChevronRight} size={16} className="text-muted-foreground" />
                    </View>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
