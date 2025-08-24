import { Button } from '@/components/ui/button';
import { NativeOnlyAnimatedView } from '@/components/ui/native-only-animated-view';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  SlideInLeft,
  SlideInRight,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';

export function NativeOnlyAnimatedViewExamples() {
  const [showFade, setShowFade] = React.useState(false);
  const [showSlide, setShowSlide] = React.useState(false);
  const [showZoom, setShowZoom] = React.useState(false);
  const [showComplex, setShowComplex] = React.useState(false);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Native Only Animated View Examples
      </Text>

      <Text variant="p" className="text-muted-foreground">
        These animations only work on native platforms. On web, the content will appear without
        animation.
      </Text>

      {/* Fade Animation */}
      <View className="gap-4">
        <Text variant="h4">Fade Animation</Text>
        <View className="gap-4">
          <Button onPress={() => setShowFade(!showFade)}>
            <Text>{showFade ? 'Hide' : 'Show'} Fade Animation</Text>
          </Button>

          {showFade && (
            <NativeOnlyAnimatedView entering={FadeIn.duration(500)} exiting={FadeOut.duration(300)}>
              <View className="rounded-lg bg-primary/10 p-4">
                <Text className="">This fades in and out with animation</Text>
              </View>
            </NativeOnlyAnimatedView>
          )}
        </View>
      </View>

      {/* Slide Animation */}
      <View className="gap-4">
        <Text variant="h4">Slide Animation</Text>
        <View className="gap-4">
          <Button onPress={() => setShowSlide(!showSlide)}>
            <Text>{showSlide ? 'Hide' : 'Show'} Slide Animation</Text>
          </Button>

          {showSlide && (
            <NativeOnlyAnimatedView
              entering={SlideInLeft.duration(600)}
              exiting={SlideInRight.duration(400)}>
              <View className="rounded-lg bg-secondary/10 p-4">
                <Text className="">This slides in from the left</Text>
              </View>
            </NativeOnlyAnimatedView>
          )}
        </View>
      </View>

      {/* Zoom Animation */}
      <View className="gap-4">
        <Text variant="h4">Zoom Animation</Text>
        <View className="gap-4">
          <Button onPress={() => setShowZoom(!showZoom)}>
            <Text>{showZoom ? 'Hide' : 'Show'} Zoom Animation</Text>
          </Button>

          {showZoom && (
            <NativeOnlyAnimatedView entering={ZoomIn.duration(400)} exiting={ZoomOut.duration(300)}>
              <View className="rounded-lg bg-accent/10 p-4">
                <Text className="">This zooms in and out</Text>
              </View>
            </NativeOnlyAnimatedView>
          )}
        </View>
      </View>

      {/* Complex Animation */}
      <View className="gap-4">
        <Text variant="h4">Complex Animation</Text>
        <View className="gap-4">
          <Button onPress={() => setShowComplex(!showComplex)}>
            <Text>{showComplex ? 'Hide' : 'Show'} Complex Animation</Text>
          </Button>

          {showComplex && (
            <NativeOnlyAnimatedView
              entering={FadeInDown.duration(800).springify()}
              exiting={FadeOut.duration(500)}>
              <View className="rounded-lg bg-muted/10 p-4">
                <Text className="font-medium">Complex Animation</Text>
                <Text className="mt-2 text-sm text-muted-foreground">
                  This combines fade and slide effects with spring animation
                </Text>
              </View>
            </NativeOnlyAnimatedView>
          )}
        </View>
      </View>

      {/* Multiple Animated Items */}
      <View className="gap-4">
        <Text variant="h4">Multiple Animated Items</Text>
        <View className="gap-4">
          <Text variant="small" className="text-muted-foreground">
            Each item animates independently when added to the list
          </Text>

          <View className="gap-2">
            <NativeOnlyAnimatedView entering={FadeInUp.duration(400)}>
              <View className="rounded-lg border border-border bg-card p-3">
                <Text>Item 1 - Fades in from bottom</Text>
              </View>
            </NativeOnlyAnimatedView>

            <NativeOnlyAnimatedView entering={FadeInUp.duration(400).delay(100)}>
              <View className="rounded-lg border border-border bg-card p-3">
                <Text>Item 2 - Delayed fade in</Text>
              </View>
            </NativeOnlyAnimatedView>

            <NativeOnlyAnimatedView entering={FadeInUp.duration(400).delay(200)}>
              <View className="rounded-lg border border-border bg-card p-3">
                <Text>Item 3 - More delayed fade in</Text>
              </View>
            </NativeOnlyAnimatedView>
          </View>
        </View>
      </View>

      {/* Animation in Context */}
      <View className="gap-4">
        <Text variant="h4">Animation in Context</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Notification System
          </Text>

          <View className="gap-3">
            <NativeOnlyAnimatedView entering={SlideInRight.duration(500)}>
              <View className="flex-row items-center gap-3 rounded-lg bg-green-50 p-3 dark:bg-green-950/20">
                <View className="h-2 w-2 rounded-full bg-green-500" />
                <Text className="flex-1 text-green-800 dark:text-green-200">
                  Success! Your changes have been saved.
                </Text>
              </View>
            </NativeOnlyAnimatedView>

            <NativeOnlyAnimatedView entering={SlideInRight.duration(500).delay(200)}>
              <View className="flex-row items-center gap-3 rounded-lg bg-blue-50 p-3 dark:bg-blue-950/20">
                <View className="h-2 w-2 rounded-full bg-blue-500" />
                <Text className="flex-1 text-blue-800 dark:text-blue-200">
                  New message received from John Doe.
                </Text>
              </View>
            </NativeOnlyAnimatedView>

            <NativeOnlyAnimatedView entering={SlideInRight.duration(500).delay(400)}>
              <View className="flex-row items-center gap-3 rounded-lg bg-yellow-50 p-3 dark:bg-yellow-950/20">
                <View className="h-2 w-2 rounded-full bg-yellow-500" />
                <Text className="flex-1 text-yellow-800 dark:text-yellow-200">
                  Warning: Your session will expire in 5 minutes.
                </Text>
              </View>
            </NativeOnlyAnimatedView>
          </View>
        </View>
      </View>

      {/* Modal Animation */}
      <View className="gap-4">
        <Text variant="h4">Modal Animation</Text>
        <View className="gap-4">
          <Button onPress={() => setShowComplex(!showComplex)}>
            <Text>Toggle Modal</Text>
          </Button>

          {showComplex && (
            <NativeOnlyAnimatedView
              entering={ZoomIn.duration(300).springify()}
              exiting={ZoomOut.duration(200)}>
              <View className="rounded-lg border border-border bg-background p-4 shadow-lg">
                <Text variant="h3" className="mb-2">
                  Modal Dialog
                </Text>
                <Text className="mb-4 text-muted-foreground">
                  This modal animates with a zoom effect on native platforms
                </Text>
                <Button onPress={() => setShowComplex(false)}>
                  <Text>Close</Text>
                </Button>
              </View>
            </NativeOnlyAnimatedView>
          )}
        </View>
      </View>
    </View>
  );
}
