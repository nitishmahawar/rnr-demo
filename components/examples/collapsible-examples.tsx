import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import { ChevronDown, ChevronUp, Info, Settings } from 'lucide-react-native';

export function CollapsibleExamples() {
  const [isOpen1, setIsOpen1] = React.useState(false);
  const [isOpen2, setIsOpen2] = React.useState(false);
  const [isOpen3, setIsOpen3] = React.useState(false);
  const [isOpen4, setIsOpen4] = React.useState(false);
  const [isOpen5, setIsOpen5] = React.useState(false);
  const [isOpen6, setIsOpen6] = React.useState(false);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Collapsible Examples
      </Text>

      {/* Basic Collapsible */}
      <View className="gap-4">
        <Text variant="h4">Basic Collapsible</Text>
        <Collapsible open={isOpen1} onOpenChange={setIsOpen1}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="justify-between">
              <Text>Click to expand</Text>
              {isOpen1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2">
            <View className="rounded-lg border border-border bg-muted/50 p-4">
              <Text>
                This is the collapsible content. It can contain any content you want to show or
                hide. The content will smoothly animate when the trigger is pressed.
              </Text>
            </View>
          </CollapsibleContent>
        </Collapsible>
      </View>

      {/* FAQ Section */}
      <View className="gap-4">
        <Text variant="h4">FAQ Section</Text>
        <View className="gap-2">
          <Collapsible open={isOpen2} onOpenChange={setIsOpen2}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="justify-between text-left">
                <Text className="flex-1">How do I get started with React Native?</Text>
                {isOpen2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <Text className="text-muted-foreground">
                To get started with React Native, you need to install Node.js, the React Native CLI,
                and either Android Studio or Xcode depending on your target platform. Then you can
                create a new project using npx react-native init MyProject.
              </Text>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={isOpen3} onOpenChange={setIsOpen3}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="justify-between text-left">
                <Text className="flex-1">What platforms does React Native support?</Text>
                {isOpen3 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <Text className="text-muted-foreground">
                React Native supports iOS and Android platforms. It can also target web, Windows,
                macOS, and tvOS through community-supported projects and experimental features.
              </Text>
            </CollapsibleContent>
          </Collapsible>
        </View>
      </View>

      {/* Settings Panel */}
      <View className="gap-4">
        <Text variant="h4">Settings Panel</Text>
        <View className="rounded-lg border border-border">
          <Collapsible open={isOpen4} onOpenChange={setIsOpen4}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4">
                <View className="flex-row items-center gap-2">
                  <Settings size={16} />
                  <Text>Advanced Settings</Text>
                </View>
                {isOpen4 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <View className="gap-4">
                <View className="gap-2">
                  <Text variant="small" className="font-medium">
                    Performance Settings
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    Configure performance-related options for your app.
                  </Text>
                </View>
                <View className="gap-2">
                  <Text variant="small" className="font-medium">
                    Debug Options
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    Enable debugging features and logging options.
                  </Text>
                </View>
              </View>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={isOpen5} onOpenChange={setIsOpen5}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4">
                <View className="flex-row items-center gap-2">
                  <Info size={16} />
                  <Text>System Information</Text>
                </View>
                {isOpen5 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted-foreground">Version:</Text>
                  <Text className="text-sm">1.0.0</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted-foreground">Build:</Text>
                  <Text className="text-sm">2024.08.23</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted-foreground">Platform:</Text>
                  <Text className="text-sm">React Native</Text>
                </View>
              </View>
            </CollapsibleContent>
          </Collapsible>
        </View>
      </View>

      {/* Nested Collapsible */}
      <View className="gap-4">
        <Text variant="h4">Nested Collapsible</Text>
        <View className="rounded-lg border border-border">
          <Collapsible open={isOpen6} onOpenChange={setIsOpen6}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-4">
                <Text>Project Structure</Text>
                {isOpen6 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <View className="gap-2">
                <View className="rounded border border-border p-2">
                  <Text className="text-sm font-medium">📁 src/</Text>
                  <Text className="ml-4 text-xs text-muted-foreground">Source code directory</Text>
                </View>
                <View className="rounded border border-border p-2">
                  <Text className="text-sm font-medium">📁 components/</Text>
                  <Text className="ml-4 text-xs text-muted-foreground">Reusable UI components</Text>
                </View>
                <View className="rounded border border-border p-2">
                  <Text className="text-sm font-medium">📁 assets/</Text>
                  <Text className="ml-4 text-xs text-muted-foreground">
                    Images, fonts, and other assets
                  </Text>
                </View>
              </View>
            </CollapsibleContent>
          </Collapsible>
        </View>
      </View>

      {/* Card with Collapsible */}
      <View className="gap-4">
        <Text variant="h4">Card with Collapsible Content</Text>
        <View className="rounded-lg border border-border p-4">
          <View className="gap-4">
            <View className="gap-2">
              <Text variant="small" className="font-medium">
                Product Details
              </Text>
              <Text className="text-sm text-muted-foreground">
                Premium wireless headphones with noise cancellation.
              </Text>
            </View>

            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm">
                  <Text>Show Specifications</Text>
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-3">
                <View className="gap-2 rounded-lg bg-muted/50 p-3">
                  <View className="flex-row justify-between">
                    <Text className="text-sm">Battery Life:</Text>
                    <Text className="text-sm font-medium">30 hours</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-sm">Weight:</Text>
                    <Text className="text-sm font-medium">250g</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-sm">Connectivity:</Text>
                    <Text className="text-sm font-medium">Bluetooth 5.0</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-sm">Water Resistant:</Text>
                    <Text className="text-sm font-medium">IPX4</Text>
                  </View>
                </View>
              </CollapsibleContent>
            </Collapsible>
          </View>
        </View>
      </View>
    </View>
  );
}
