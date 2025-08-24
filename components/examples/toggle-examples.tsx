import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Toggle } from '@/components/ui/toggle';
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
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipBack,
  SkipForward,
} from 'lucide-react-native';

export function ToggleExamples() {
  const [bold, setBold] = React.useState(false);
  const [italic, setItalic] = React.useState(false);
  const [underline, setUnderline] = React.useState(false);
  const [alignLeft, setAlignLeft] = React.useState(true);
  const [alignCenter, setAlignCenter] = React.useState(false);
  const [alignRight, setAlignRight] = React.useState(false);
  const [list, setList] = React.useState(false);
  const [image, setImage] = React.useState(false);
  const [link, setLink] = React.useState(false);
  const [preview, setPreview] = React.useState(false);
  const [sound, setSound] = React.useState(true);
  const [playing, setPlaying] = React.useState(false);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Toggle Examples
      </Text>

      {/* Basic Toggles */}
      <View className="gap-4">
        <Text variant="h4">Basic Toggles</Text>
        <View className="flex-row flex-wrap gap-2">
          <Toggle pressed={bold} onPressedChange={setBold}>
            <Text>Toggle</Text>
          </Toggle>
          <Toggle pressed={false} onPressedChange={() => {}}>
            <Text>Off</Text>
          </Toggle>
          <Toggle pressed={true} onPressedChange={() => {}}>
            <Text>On</Text>
          </Toggle>
        </View>
      </View>

      {/* Text Formatting */}
      <View className="gap-4">
        <Text variant="h4">Text Formatting</Text>
        <View className="flex-row flex-wrap gap-2">
          <Toggle pressed={bold} onPressedChange={setBold}>
            <Icon as={Bold} size={16} />
          </Toggle>
          <Toggle pressed={italic} onPressedChange={setItalic}>
            <Icon as={Italic} size={16} />
          </Toggle>
          <Toggle pressed={underline} onPressedChange={setUnderline}>
            <Icon as={Underline} size={16} />
          </Toggle>
        </View>
      </View>

      {/* Text Alignment */}
      <View className="gap-4">
        <Text variant="h4">Text Alignment</Text>
        <View className="flex-row gap-2">
          <Toggle pressed={alignLeft} onPressedChange={setAlignLeft}>
            <Icon as={AlignLeft} size={16} />
          </Toggle>
          <Toggle pressed={alignCenter} onPressedChange={setAlignCenter}>
            <Icon as={AlignCenter} size={16} />
          </Toggle>
          <Toggle pressed={alignRight} onPressedChange={setAlignRight}>
            <Icon as={AlignRight} size={16} />
          </Toggle>
        </View>
      </View>

      {/* Rich Text Editor */}
      <View className="gap-4">
        <Text variant="h4">Rich Text Editor</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Text Editor
          </Text>

          <View className="gap-3">
            {/* Formatting Toolbar */}
            <View className="flex-row flex-wrap gap-2">
              <Toggle pressed={bold} onPressedChange={setBold}>
                <Icon as={Bold} size={16} />
              </Toggle>
              <Toggle pressed={italic} onPressedChange={setItalic}>
                <Icon as={Italic} size={16} />
              </Toggle>
              <Toggle pressed={underline} onPressedChange={setUnderline}>
                <Icon as={Underline} size={16} />
              </Toggle>
            </View>

            {/* Alignment Toolbar */}
            <View className="flex-row gap-2">
              <Toggle pressed={alignLeft} onPressedChange={setAlignLeft}>
                <Icon as={AlignLeft} size={16} />
              </Toggle>
              <Toggle pressed={alignCenter} onPressedChange={setAlignCenter}>
                <Icon as={AlignCenter} size={16} />
              </Toggle>
              <Toggle pressed={alignRight} onPressedChange={setAlignRight}>
                <Icon as={AlignRight} size={16} />
              </Toggle>
            </View>

            {/* Insert Toolbar */}
            <View className="flex-row flex-wrap gap-2">
              <Toggle pressed={list} onPressedChange={setList}>
                <Icon as={List} size={16} />
              </Toggle>
              <Toggle pressed={image} onPressedChange={setImage}>
                <Icon as={Image} size={16} />
              </Toggle>
              <Toggle pressed={link} onPressedChange={setLink}>
                <Icon as={Link} size={16} />
              </Toggle>
            </View>
          </View>

          {/* Editor Content */}
          <View className="min-h-32 rounded border border-border bg-background p-3">
            <Text className="text-sm text-muted-foreground">
              This is where your formatted text would appear...
            </Text>
          </View>
        </View>
      </View>

      {/* Media Controls */}
      <View className="gap-4">
        <Text variant="h4">Media Controls</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Media Player
          </Text>

          <View className="gap-4">
            {/* Playback Controls */}
            <View className="flex-row items-center justify-center gap-2">
              <Toggle pressed={false} onPressedChange={() => {}}>
                <Icon as={SkipBack} size={20} />
              </Toggle>
              <Toggle pressed={playing} onPressedChange={setPlaying}>
                {playing ? <Icon as={Pause} size={20} /> : <Icon as={Play} size={20} />}
              </Toggle>
              <Toggle pressed={false} onPressedChange={() => {}}>
                <Icon as={SkipForward} size={20} />
              </Toggle>
            </View>

            {/* Audio Controls */}
            <View className="flex-row items-center justify-center gap-4">
              <Toggle pressed={sound} onPressedChange={setSound}>
                {sound ? <Icon as={Volume2} size={20} /> : <Icon as={VolumeX} size={20} />}
              </Toggle>
              <Toggle pressed={preview} onPressedChange={setPreview}>
                {preview ? <Icon as={Eye} size={20} /> : <Icon as={EyeOff} size={20} />}
              </Toggle>
            </View>
          </View>
        </View>
      </View>

      {/* Settings Panel */}
      <View className="gap-4">
        <Text variant="h4">Settings Panel</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Display Settings
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="font-medium">Dark Mode</Text>
                <Text className="text-sm text-muted-foreground">Switch to dark theme</Text>
              </View>
              <Toggle pressed={false} onPressedChange={() => {}} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="font-medium">Auto-save</Text>
                <Text className="text-sm text-muted-foreground">Automatically save changes</Text>
              </View>
              <Toggle pressed={true} onPressedChange={() => {}} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="font-medium">Notifications</Text>
                <Text className="text-sm text-muted-foreground">Show desktop notifications</Text>
              </View>
              <Toggle pressed={true} onPressedChange={() => {}} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="font-medium">Sound Effects</Text>
                <Text className="text-sm text-muted-foreground">Play sound effects</Text>
              </View>
              <Toggle pressed={sound} onPressedChange={setSound} />
            </View>
          </View>
        </View>
      </View>

      {/* Feature Toggles */}
      <View className="gap-4">
        <Text variant="h4">Feature Toggles</Text>
        <View className="gap-3">
          <View className="flex-row items-center justify-between rounded-lg border border-border p-3">
            <View className="flex-1">
              <Text className="font-medium">Beta Features</Text>
              <Text className="text-sm text-muted-foreground">
                Try new features before they are released
              </Text>
            </View>
            <Toggle pressed={false} onPressedChange={() => {}} />
          </View>

          <View className="flex-row items-center justify-between rounded-lg border border-border p-3">
            <View className="flex-1">
              <Text className="font-medium">Developer Mode</Text>
              <Text className="text-sm text-muted-foreground">
                Access advanced debugging features
              </Text>
            </View>
            <Toggle pressed={false} onPressedChange={() => {}} />
          </View>

          <View className="flex-row items-center justify-between rounded-lg border border-border p-3">
            <View className="flex-1">
              <Text className="font-medium">Analytics</Text>
              <Text className="text-sm text-muted-foreground">
                Help improve the app by sharing usage data
              </Text>
            </View>
            <Toggle pressed={true} onPressedChange={() => {}} />
          </View>
        </View>
      </View>

      {/* Toggle Sizes */}
      <View className="gap-4">
        <Text variant="h4">Toggle Sizes</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-4">
            <Text className="w-16 text-sm font-medium">Small:</Text>
            <Toggle size="sm" pressed={false} onPressedChange={() => {}}>
              <Text>Small</Text>
            </Toggle>
          </View>

          <View className="flex-row items-center gap-4">
            <Text className="w-16 text-sm font-medium">Default:</Text>
            <Toggle pressed={true} onPressedChange={() => {}}>
              <Text>Default</Text>
            </Toggle>
          </View>

          <View className="flex-row items-center gap-4">
            <Text className="w-16 text-sm font-medium">Large:</Text>
            <Toggle size="lg" pressed={false} onPressedChange={() => {}}>
              <Text>Large</Text>
            </Toggle>
          </View>
        </View>
      </View>

      {/* Toggle Variants */}
      <View className="gap-4">
        <Text variant="h4">Toggle Variants</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-4">
            <Text className="w-20 text-sm font-medium">Default:</Text>
            <Toggle variant="default" pressed={true} onPressedChange={() => {}}>
              <Text>Default</Text>
            </Toggle>
          </View>

          <View className="flex-row items-center gap-4">
            <Text className="w-20 text-sm font-medium">Outline:</Text>
            <Toggle variant="outline" pressed={false} onPressedChange={() => {}}>
              <Text>Outline</Text>
            </Toggle>
          </View>
        </View>
      </View>

      {/* Custom Styled Toggles */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Toggles</Text>
        <View className="gap-4">
          <View className="flex-row flex-wrap gap-2">
            <Toggle
              pressed={true}
              onPressedChange={() => {}}
              className="bg-green-500 hover:bg-green-600 data-[state=on]:bg-green-500">
              <Text>Success</Text>
            </Toggle>
            <Toggle
              pressed={false}
              onPressedChange={() => {}}
              className="bg-red-500 hover:bg-red-600 data-[state=on]:bg-red-500">
              <Text>Danger</Text>
            </Toggle>
            <Toggle
              pressed={true}
              onPressedChange={() => {}}
              className="bg-blue-500 hover:bg-blue-600 data-[state=on]:bg-blue-500">
              <Text>Info</Text>
            </Toggle>
            <Toggle
              pressed={false}
              onPressedChange={() => {}}
              className="bg-purple-500 hover:bg-purple-600 data-[state=on]:bg-purple-500">
              <Text>Custom</Text>
            </Toggle>
          </View>
        </View>
      </View>
    </View>
  );
}
