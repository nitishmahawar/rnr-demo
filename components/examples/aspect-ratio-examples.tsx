import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function AspectRatioExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Aspect Ratio Examples
      </Text>

      {/* Basic Aspect Ratios */}
      <View className="gap-4">
        <Text variant="h4">Basic Aspect Ratios</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text variant="small" className="font-medium">
              16:9 (Widescreen)
            </Text>
            <AspectRatio ratio={16 / 9} className="bg-muted">
              <View className="flex-1 items-center justify-center rounded-lg bg-primary/10">
                <Text className="text-primary">16:9</Text>
              </View>
            </AspectRatio>
          </View>

          <View className="gap-2">
            <Text variant="small" className="font-medium">
              4:3 (Standard)
            </Text>
            <AspectRatio ratio={4 / 3} className="bg-muted">
              <View className="flex-1 items-center justify-center rounded-lg bg-secondary/10">
                <Text className="text-secondary">4:3</Text>
              </View>
            </AspectRatio>
          </View>

          <View className="gap-2">
            <Text variant="small" className="font-medium">
              1:1 (Square)
            </Text>
            <AspectRatio ratio={1 / 1} className="bg-muted">
              <View className="flex-1 items-center justify-center rounded-lg bg-destructive/10">
                <Text className="text-destructive">1:1</Text>
              </View>
            </AspectRatio>
          </View>
        </View>
      </View>

      {/* Common Aspect Ratios */}
      <View className="gap-4">
        <Text variant="h4">Common Aspect Ratios</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                Instagram Post (1:1)
              </Text>
              <AspectRatio ratio={1} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-pink-100">
                  <Text className="text-pink-600">📸 Post</Text>
                </View>
              </AspectRatio>
            </View>
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                Instagram Story (9:16)
              </Text>
              <AspectRatio ratio={9 / 16} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-pink-100">
                  <Text className="text-pink-600">📱 Story</Text>
                </View>
              </AspectRatio>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                YouTube Video (16:9)
              </Text>
              <AspectRatio ratio={16 / 9} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-red-100">
                  <Text className="text-red-600">▶️ Video</Text>
                </View>
              </AspectRatio>
            </View>
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                LinkedIn Post (1.91:1)
              </Text>
              <AspectRatio ratio={1.91 / 1} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-blue-100">
                  <Text className="text-blue-600">💼 Post</Text>
                </View>
              </AspectRatio>
            </View>
          </View>
        </View>
      </View>

      {/* Photo Gallery */}
      <View className="gap-4">
        <Text variant="h4">Photo Gallery</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <AspectRatio ratio={4 / 3} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-purple-400 to-pink-400">
                  <Text className="font-medium text-white">Photo 1</Text>
                </View>
              </AspectRatio>
            </View>
            <View className="flex-1 gap-2">
              <AspectRatio ratio={3 / 4} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400">
                  <Text className="font-medium text-white">Photo 2</Text>
                </View>
              </AspectRatio>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <AspectRatio ratio={16 / 9} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-green-400 to-emerald-400">
                  <Text className="font-medium text-white">Landscape</Text>
                </View>
              </AspectRatio>
            </View>
            <View className="flex-1 gap-2">
              <AspectRatio ratio={9 / 16} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-red-400">
                  <Text className="font-medium text-white">Portrait</Text>
                </View>
              </AspectRatio>
            </View>
          </View>
        </View>
      </View>

      {/* Video Player */}
      <View className="gap-4">
        <Text variant="h4">Video Player</Text>
        <View className="gap-4">
          <AspectRatio ratio={16 / 9} className="bg-muted">
            <View className="flex-1 items-center justify-center rounded-lg bg-black">
              <View className="items-center gap-2">
                <Text className="text-2xl text-white">▶️</Text>
                <Text className="font-medium text-white">Sample Video</Text>
                <Text className="text-sm text-gray-400">16:9 Aspect Ratio</Text>
              </View>
            </View>
          </AspectRatio>
        </View>
      </View>

      {/* Profile Cards */}
      <View className="gap-4">
        <Text variant="h4">Profile Cards</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <AspectRatio ratio={1} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500">
                  <Text className="text-lg font-bold text-white">JD</Text>
                </View>
              </AspectRatio>
              <Text className="font-medium">John Doe</Text>
              <Text className="text-sm text-muted-foreground">Designer</Text>
            </View>
            <View className="flex-1 gap-2">
              <AspectRatio ratio={1} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500">
                  <Text className="text-lg font-bold text-white">SM</Text>
                </View>
              </AspectRatio>
              <Text className="font-medium">Sarah Miller</Text>
              <Text className="text-sm text-muted-foreground">Developer</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Product Cards */}
      <View className="gap-4">
        <Text variant="h4">Product Cards</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <AspectRatio ratio={4 / 5} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-b from-rose-400 to-pink-500">
                  <Text className="font-medium text-white">T-Shirt</Text>
                </View>
              </AspectRatio>
              <Text className="font-medium">Cotton T-Shirt</Text>
              <Text className="text-sm text-muted-foreground">$29.99</Text>
            </View>
            <View className="flex-1 gap-2">
              <AspectRatio ratio={4 / 5} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-b from-sky-400 to-blue-500">
                  <Text className="font-medium text-white">Sneakers</Text>
                </View>
              </AspectRatio>
              <Text className="font-medium">Running Shoes</Text>
              <Text className="text-sm text-muted-foreground">$89.99</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Custom Ratios */}
      <View className="gap-4">
        <Text variant="h4">Custom Ratios</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                Golden Ratio (1.618:1)
              </Text>
              <AspectRatio ratio={1.618} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500">
                  <Text className="text-white">Golden</Text>
                </View>
              </AspectRatio>
            </View>
            <View className="flex-1 gap-2">
              <Text variant="small" className="font-medium">
                A4 Paper (1.414:1)
              </Text>
              <AspectRatio ratio={1.414} className="bg-muted">
                <View className="flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-gray-400 to-gray-600">
                  <Text className="text-white">A4</Text>
                </View>
              </AspectRatio>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
