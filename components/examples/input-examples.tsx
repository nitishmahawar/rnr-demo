import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import { Eye, EyeOff, Mail, Search, User } from 'lucide-react-native';

export function InputExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Input Examples
      </Text>

      {/* Basic Input */}
      <View className="gap-4">
        <Text variant="h4">Basic Input</Text>
        <View className="gap-2">
          <Label nativeID="basic-input">Basic Input</Label>
          <Input placeholder="Enter your text here..." aria-labelledby="basic-input" />
        </View>
      </View>

      {/* Input with Icons */}
      <View className="gap-4">
        <Text variant="h4">Input with Icons</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="search-input">Search</Label>
            <View className="relative">
              <Input
                placeholder="Search for something..."
                aria-labelledby="search-input"
                className="pl-10"
              />
              <Icon
                as={Search}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="email-input">Email</Label>
            <View className="relative">
              <Input
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                aria-labelledby="email-input"
                className="pl-10"
              />
              <Icon
                as={Mail}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="username-input">Username</Label>
            <View className="relative">
              <Input
                placeholder="Choose a username"
                autoCapitalize="none"
                aria-labelledby="username-input"
                className="pl-10"
              />
              <Icon
                as={User}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>
        </View>
      </View>

      {/* Input Types */}
      <View className="gap-4">
        <Text variant="h4">Input Types</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="text-input">Text Input</Label>
            <Input placeholder="Regular text input" aria-labelledby="text-input" />
          </View>

          <View className="gap-2">
            <Label nativeID="password-input">Password</Label>
            <Input placeholder="Enter password" secureTextEntry aria-labelledby="password-input" />
          </View>

          <View className="gap-2">
            <Label nativeID="number-input">Number</Label>
            <Input
              placeholder="Enter a number"
              keyboardType="numeric"
              aria-labelledby="number-input"
            />
          </View>

          <View className="gap-2">
            <Label nativeID="phone-input">Phone Number</Label>
            <Input
              placeholder="+1 (555) 123-4567"
              keyboardType="phone-pad"
              aria-labelledby="phone-input"
            />
          </View>
        </View>
      </View>

      {/* Input States */}
      <View className="gap-4">
        <Text variant="h4">Input States</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="disabled-input">Disabled Input</Label>
            <Input
              placeholder="This input is disabled"
              editable={false}
              aria-labelledby="disabled-input"
            />
          </View>

          <View className="gap-2">
            <Label nativeID="readonly-input">Readonly Input</Label>
            <Input
              placeholder="This input is readonly"
              editable={false}
              aria-labelledby="readonly-input"
              defaultValue="Readonly value"
            />
          </View>

          <View className="gap-2">
            <Label nativeID="error-input">Error State</Label>
            <Input
              placeholder="This input has an error"
              aria-labelledby="error-input"
              className="border-destructive"
            />
            <Text className="text-sm text-destructive">This field is required</Text>
          </View>
        </View>
      </View>

      {/* Input Sizes */}
      <View className="gap-4">
        <Text variant="h4">Input Sizes</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="small-input">Small Input</Label>
            <Input
              placeholder="Small input"
              aria-labelledby="small-input"
              className="h-8 text-sm"
            />
          </View>

          <View className="gap-2">
            <Label nativeID="default-input">Default Input</Label>
            <Input placeholder="Default input" aria-labelledby="default-input" />
          </View>

          <View className="gap-2">
            <Label nativeID="large-input">Large Input</Label>
            <Input
              placeholder="Large input"
              aria-labelledby="large-input"
              className="h-12 text-base"
            />
          </View>
        </View>
      </View>

      {/* Form Example */}
      <View className="gap-4">
        <Text variant="h4">Complete Form Example</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <View className="gap-2">
            <Label nativeID="full-name">Full Name</Label>
            <View className="relative">
              <Input
                placeholder="Enter your full name"
                aria-labelledby="full-name"
                className="pl-10"
              />
              <Icon
                as={User}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="email-form">Email Address</Label>
            <View className="relative">
              <Input
                placeholder="your.email@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                aria-labelledby="email-form"
                className="pl-10"
              />
              <Icon
                as={Mail}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="password-form">Password</Label>
            <View className="relative">
              <Input
                placeholder="Create a secure password"
                secureTextEntry
                aria-labelledby="password-form"
                className="pr-10"
              />
              <Icon
                as={EyeOff}
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="message">Message</Label>
            <Input
              placeholder="Tell us what's on your mind..."
              multiline
              numberOfLines={4}
              aria-labelledby="message"
              className="min-h-24"
            />
          </View>
        </View>
      </View>
    </View>
  );
}
