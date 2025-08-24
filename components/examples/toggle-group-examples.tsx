import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { ToggleGroup, ToggleGroupIcon, ToggleGroupItem } from '@/components/ui/toggle-group';
import { View } from 'react-native';
import * as React from 'react';
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  Image,
  Link,
  Type,
  Palette,
  Eye,
  EyeOff,
  Sun,
  Moon,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Volume2,
  VolumeX,
  Volume1,
} from 'lucide-react-native';

export function ToggleGroupExamples() {
  const [textFormat, setTextFormat] = React.useState<string[]>(['bold']);
  const [alignment, setAlignment] = React.useState<string[]>(['left']);
  const [viewMode, setViewMode] = React.useState<string[]>(['preview']);
  const [theme, setTheme] = React.useState<string[]>(['system']);
  const [device, setDevice] = React.useState<string[]>(['mobile']);
  const [volume, setVolume] = React.useState<string[]>(['medium']);
  const [features, setFeatures] = React.useState<string[]>(['notifications', 'analytics']);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Toggle Group Examples
      </Text>

      {/* Basic Toggle Group */}
      <View className="gap-4">
        <Text variant="h4">Basic Toggle Group</Text>
        <ToggleGroup type="multiple" value={textFormat} onValueChange={setTextFormat}>
          <ToggleGroupItem value="bold">
            <Icon as={Bold} size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic">
            <Icon as={Italic} size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline">
            <Icon as={Underline} size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      </View>

      {/* Text Alignment */}
      <View className="gap-4">
        <Text variant="h4">Text Alignment</Text>
        <ToggleGroup type="multiple" value={alignment} onValueChange={setAlignment}>
          <ToggleGroupItem value="left">
            <Icon as={AlignLeft} size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center">
            <Icon as={AlignCenter} size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right">
            <Icon as={AlignRight} size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      </View>

      {/* View Mode Selection */}
      <View className="gap-4">
        <Text variant="h4">View Mode Selection</Text>
        <ToggleGroup type="multiple" value={viewMode} onValueChange={setViewMode}>
          <ToggleGroupItem value="edit">
            <Icon as={Type} size={16} />
            <Text>Edit</Text>
          </ToggleGroupItem>
          <ToggleGroupItem value="preview">
            <Icon as={Eye} size={16} />
            <Text>Preview</Text>
          </ToggleGroupItem>
          <ToggleGroupItem value="split">
            <Text>⚡</Text>
            <Text>Split</Text>
          </ToggleGroupItem>
        </ToggleGroup>
      </View>

      {/* Theme Selection */}
      <View className="gap-4">
        <Text variant="h4">Theme Selection</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Choose Theme
          </Text>
          <ToggleGroup type="multiple" value={theme} onValueChange={setTheme}>
            <ToggleGroupItem value="light">
              <Icon as={Sun} size={16} />
              <Text>Light</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="dark">
              <Icon as={Moon} size={16} />
              <Text>Dark</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="system">
              <Icon as={Monitor} size={16} />
              <Text>System</Text>
            </ToggleGroupItem>
          </ToggleGroup>
        </View>
      </View>

      {/* Device Selection */}
      <View className="gap-4">
        <Text variant="h4">Device Selection</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Target Devices
          </Text>
          <ToggleGroup value={device} onValueChange={setDevice}>
            <ToggleGroupItem value="mobile">
              <Icon as={Smartphone} size={16} />
              <Text>Mobile</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="tablet">
              <Icon as={Tablet} size={16} />
              <Text>Tablet</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="desktop">
              <Icon as={Laptop} size={16} />
              <Text>Desktop</Text>
            </ToggleGroupItem>
          </ToggleGroup>
        </View>
      </View>

      {/* Volume Control */}
      <View className="gap-4">
        <Text variant="h4">Volume Control</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Audio Volume
          </Text>
          <ToggleGroup value={volume} onValueChange={setVolume}>
            <ToggleGroupItem value="mute">
              <Icon as={VolumeX} size={16} />
              <Text>Mute</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="low">
              <Icon as={Volume1} size={16} />
              <Text>Low</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="medium">
              <Icon as={Volume2} size={16} />
              <Text>Medium</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="high">
              <Text>🔊</Text>
              <Text>High</Text>
            </ToggleGroupItem>
          </ToggleGroup>
        </View>
      </View>

      {/* Feature Selection */}
      <View className="gap-4">
        <Text variant="h4">Feature Selection</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            App Features
          </Text>

          <View className="gap-3">
            <Text className="text-sm font-medium">Communication</Text>
            <ToggleGroup value={features} onValueChange={setFeatures}>
              <ToggleGroupItem value="notifications">
                <Text>🔔 Notifications</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="messaging">
                <Text>💬 Messaging</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="calls">
                <Text>📞 Calls</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>

          <View className="gap-3">
            <Text className="text-sm font-medium">Analytics</Text>
            <ToggleGroup value={features} onValueChange={setFeatures}>
              <ToggleGroupItem value="analytics">
                <Text>📊 Analytics</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="reports">
                <Text>📈 Reports</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="insights">
                <Text>💡 Insights</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>

          <View className="gap-3">
            <Text className="text-sm font-medium">Content</Text>
            <ToggleGroup value={features} onValueChange={setFeatures}>
              <ToggleGroupItem value="images">
                <Text>🖼️ Images</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="videos">
                <Text>🎥 Videos</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="documents">
                <Text>📄 Documents</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>
        </View>
      </View>

      {/* Editor Toolbar */}
      <View className="gap-4">
        <Text variant="h4">Editor Toolbar</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Rich Text Editor
          </Text>

          <View className="gap-3">
            <View className="gap-2">
              <Text className="text-sm font-medium">Formatting</Text>
              <ToggleGroup value={textFormat} onValueChange={setTextFormat}>
                <ToggleGroupItem value="bold">
                  <Icon as={Bold} size={16} />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic">
                  <Icon as={Italic} size={16} />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline">
                  <Icon as={Underline} size={16} />
                </ToggleGroupItem>
              </ToggleGroup>
            </View>

            <View className="gap-2">
              <Text className="text-sm font-medium">Insert</Text>
              <ToggleGroup value={[]} onValueChange={() => {}}>
                <ToggleGroupItem value="image">
                  <Icon as={Image} size={16} />
                </ToggleGroupItem>
                <ToggleGroupItem value="link">
                  <Icon as={Link} size={16} />
                </ToggleGroupItem>
                <ToggleGroupItem value="list">
                  <Icon as={List} size={16} />
                </ToggleGroupItem>
              </ToggleGroup>
            </View>
          </View>

          <View className="min-h-24 rounded border border-border bg-background p-3">
            <Text className="text-sm text-muted-foreground">
              This is where your formatted text would appear...
            </Text>
          </View>
        </View>
      </View>

      {/* Color Palette */}
      <View className="gap-4">
        <Text variant="h4">Color Palette</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Choose Colors
          </Text>

          <View className="gap-3">
            <View className="gap-2">
              <Text className="text-sm font-medium">Primary Colors</Text>
              <ToggleGroup value={[]} onValueChange={() => {}}>
                <ToggleGroupItem value="red" className="bg-red-500">
                  <Text className="text-white">Red</Text>
                </ToggleGroupItem>
                <ToggleGroupItem value="blue" className="bg-blue-500">
                  <Text className="text-white">Blue</Text>
                </ToggleGroupItem>
                <ToggleGroupItem value="green" className="bg-green-500">
                  <Text className="text-white">Green</Text>
                </ToggleGroupItem>
              </ToggleGroup>
            </View>

            <View className="gap-2">
              <Text className="text-sm font-medium">Secondary Colors</Text>
              <ToggleGroup value={[]} onValueChange={() => {}}>
                <ToggleGroupItem value="yellow" className="bg-yellow-500">
                  <Text>Yellow</Text>
                </ToggleGroupItem>
                <ToggleGroupItem value="purple" className="bg-purple-500">
                  <Text className="text-white">Purple</Text>
                </ToggleGroupItem>
                <ToggleGroupItem value="orange" className="bg-orange-500">
                  <Text>Orange</Text>
                </ToggleGroupItem>
              </ToggleGroup>
            </View>
          </View>
        </View>
      </View>

      {/* Multi-Select Example */}
      <View className="gap-4">
        <Text variant="h4">Multi-Select Example</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Select Multiple Options
          </Text>

          <View className="gap-3">
            <Text className="text-sm font-medium">Selected Features:</Text>
            <Text className="text-sm text-muted-foreground">
              {features.length > 0 ? features.join(', ') : 'None selected'}
            </Text>

            <ToggleGroup value={features} onValueChange={setFeatures}>
              <ToggleGroupItem value="notifications">
                <Text>Push Notifications</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="analytics">
                <Text>Usage Analytics</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="backup">
                <Text>Automatic Backup</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="sync">
                <Text>Cloud Sync</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>
        </View>
      </View>

      {/* Custom Styled Toggle Groups */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Toggle Groups</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium">Success Theme</Text>
            <ToggleGroup value={[]} onValueChange={() => {}}>
              <ToggleGroupItem value="success" className="border-green-500 bg-green-50">
                <Text className="text-green-700">Success</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="warning" className="border-yellow-500 bg-yellow-50">
                <Text className="text-yellow-700">Warning</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="error" className="border-red-500 bg-red-50">
                <Text className="text-red-700">Error</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium">Modern Theme</Text>
            <ToggleGroup value={[]} onValueChange={() => {}}>
              <ToggleGroupItem value="primary" className="bg-primary text-primary-foreground">
                <Text>Primary</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="secondary" className="bg-secondary text-secondary-foreground">
                <Text>Secondary</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value="outline" className="border-2 border-primary bg-background">
                <Text className="text-primary">Outline</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>
        </View>
      </View>
    </View>
  );
}
