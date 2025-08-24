import { Text } from '@/components/ui/text';
import { ScrollView, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import * as Examples from '@/components/examples';
import { capitalize } from '@/lib/utils';

// Component name mapping for URL segments
const componentMap: Record<string, React.ComponentType<any>> = {
  // Core Components
  accordion: Examples.AccordionExamples,
  alert: Examples.AlertExamples,
  'alert-dialog': Examples.AlertDialogExamples,
  avatar: Examples.AvatarExamples,
  badge: Examples.BadgeExamples,
  button: Examples.ButtonExamples,
  card: Examples.CardExamples,
  checkbox: Examples.CheckboxExamples,
  dialog: Examples.DialogExamples,
  input: Examples.InputExamples,
  label: Examples.LabelExamples,
  popover: Examples.PopoverExamples,
  progress: Examples.ProgressExamples,
  'radio-group': Examples.RadioGroupExamples,
  select: Examples.SelectExamples,
  separator: Examples.SeparatorExamples,
  skeleton: Examples.SkeletonExamples,
  switch: Examples.SwitchExamples,
  text: Examples.TextExamples,

  // Advanced Components
  'aspect-ratio': Examples.AspectRatioExamples,
  collapsible: Examples.CollapsibleExamples,
  'context-menu': Examples.ContextMenuExamples,
  'dropdown-menu': Examples.DropdownMenuExamples,
  'hover-card': Examples.HoverCardExamples,
  icon: Examples.IconExamples,
  menubar: Examples.MenubarExamples,
  'native-only-animated-view': Examples.NativeOnlyAnimatedViewExamples,
  tabs: Examples.TabsExamples,
  textarea: Examples.TextareaExamples,
  toggle: Examples.ToggleExamples,
  'toggle-group': Examples.ToggleGroupExamples,
  tooltip: Examples.TooltipExamples,
};

const ComponentScreen = () => {
  const { component } = useLocalSearchParams();

  // Handle component parameter
  const componentName = Array.isArray(component) ? component[0] : component;
  const ExampleComponent = componentName ? componentMap[componentName] : null;

  if (!componentName) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text variant="h1" className="mb-4">
          Component Examples
        </Text>
        <Text className="text-center text-muted-foreground">
          Please specify a component name in the URL
        </Text>
      </View>
    );
  }

  if (!ExampleComponent) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text variant="h1" className="mb-4">
          Component Not Found
        </Text>
        <Text className="mb-4 text-center text-muted-foreground">
          The component "{componentName}" doesn't exist.
        </Text>
        <Text className="text-center text-muted-foreground">
          Available components: {Object.keys(componentMap).join(', ')}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1">
      <Stack.Screen options={{ title: capitalize(componentName.split('-').join(' ')) }} />
      <ExampleComponent />
    </ScrollView>
  );
};

export default ComponentScreen;
