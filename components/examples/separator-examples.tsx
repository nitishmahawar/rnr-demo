import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function SeparatorExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Separator Examples
      </Text>

      {/* Basic Horizontal Separator */}
      <View className="gap-4">
        <Text variant="h4">Basic Horizontal Separator</Text>
        <View className="gap-4">
          <Text variant="small">Content above separator</Text>
          <Separator />
          <Text variant="small">Content below separator</Text>
        </View>
      </View>

      {/* Vertical Separator */}
      <View className="gap-4">
        <Text variant="h4">Vertical Separator</Text>
        <View className="h-20 flex-row items-center gap-4">
          <Text variant="small">Left content</Text>
          <Separator orientation="vertical" />
          <Text variant="small">Right content</Text>
        </View>
      </View>

      {/* Separator with Custom Styling */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Separator</Text>
        <View className="gap-4">
          <Text variant="small">Section 1</Text>
          <Separator className="bg-primary" />
          <Text variant="small">Section 2</Text>
          <Separator className="h-1 bg-destructive" />
          <Text variant="small">Section 3</Text>
          <Separator className="bg-muted-foreground/30" />
          <Text variant="small">Section 4</Text>
        </View>
      </View>

      {/* Separator in Card Layout */}
      <View className="gap-4">
        <Text variant="h4">Card Layout with Separators</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <View className="gap-2">
            <Text variant="small" className="font-medium">
              User Information
            </Text>
            <Text variant="small" className="text-muted-foreground">
              John Doe
            </Text>
            <Text variant="small" className="text-muted-foreground">
              john.doe@example.com
            </Text>
          </View>
          <Separator />
          <View className="gap-2">
            <Text variant="small" className="font-medium">
              Account Details
            </Text>
            <Text variant="small" className="text-muted-foreground">
              Premium Plan
            </Text>
            <Text variant="small" className="text-muted-foreground">
              Expires: Dec 31, 2024
            </Text>
          </View>
        </View>
      </View>

      {/* Multiple Separators */}
      <View className="gap-4">
        <Text variant="h4">Multiple Separators</Text>
        <View className="gap-4">
          <Text variant="small">First section</Text>
          <Separator />
          <Text variant="small">Second section</Text>
          <Separator />
          <Text variant="small">Third section</Text>
          <Separator />
          <Text variant="small">Fourth section</Text>
        </View>
      </View>

      {/* Separator with Text */}
      <View className="gap-4">
        <Text variant="h4">Separator with Text</Text>
        <View className="gap-4">
          <Text variant="small">Content above</Text>
          <View className="relative">
            <Separator />
            <View className="absolute inset-0 flex items-center justify-center">
              <View className="bg-background px-2">
                <Text variant="small" className="text-muted-foreground">
                  OR
                </Text>
              </View>
            </View>
          </View>
          <Text variant="small">Content below</Text>
        </View>
      </View>

      {/* List with Separators */}
      <View className="gap-4">
        <Text variant="h4">List with Separators</Text>
        <View className="overflow-hidden rounded-lg border border-border">
          <View className="p-4">
            <Text variant="small" className="font-medium">
              Settings
            </Text>
          </View>
          <Separator />
          <View className="p-4">
            <Text variant="small">Profile</Text>
          </View>
          <Separator />
          <View className="p-4">
            <Text variant="small">Notifications</Text>
          </View>
          <Separator />
          <View className="p-4">
            <Text variant="small">Privacy</Text>
          </View>
          <Separator />
          <View className="p-4">
            <Text variant="small">Help & Support</Text>
          </View>
        </View>
      </View>

      {/* Complex Layout */}
      <View className="gap-4">
        <Text variant="h4">Complex Layout</Text>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="flex-1 rounded-lg border border-border p-4">
              <Text variant="small" className="mb-2 font-medium">
                Column 1
              </Text>
              <Text variant="small" className="text-muted-foreground">
                Some content here
              </Text>
            </View>
            <Separator orientation="vertical" />
            <View className="flex-1 rounded-lg border border-border p-4">
              <Text variant="small" className="mb-2 font-medium">
                Column 2
              </Text>
              <Text variant="small" className="text-muted-foreground">
                Some content here
              </Text>
            </View>
          </View>
          <Separator />
          <View className="">
            <Text variant="small" className="text-muted-foreground">
              Footer content
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
