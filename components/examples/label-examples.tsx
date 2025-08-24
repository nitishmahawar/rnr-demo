import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function LabelExamples() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [country, setCountry] = React.useState('');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Label Examples
      </Text>

      {/* Basic Labels */}
      <View className="gap-4">
        <Text variant="h4">Basic Labels</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="basic-label">Basic Label</Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">This input has a basic label</Text>
            </View>
          </View>
          <View className="gap-2">
            <Label nativeID="required-label">
              Required Field <Text className="text-red-500">*</Text>
            </Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">This field is required</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Label with Input */}
      <View className="gap-4">
        <Text variant="h4">Labels with Inputs</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="email-input">Email Address</Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">user@example.com</Text>
            </View>
            <Text variant="small" className="text-muted-foreground">
              We'll use this to send you updates
            </Text>
          </View>

          <View className="gap-2">
            <Label nativeID="password-input">Password</Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">••••••••</Text>
            </View>
            <Text variant="small" className="text-muted-foreground">
              Must be at least 8 characters long
            </Text>
          </View>
        </View>
      </View>

      {/* Form Labels */}
      <View className="gap-4">
        <Text variant="h4">Complete Form</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Contact Information
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <Label nativeID="first-name">First Name</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">John</Text>
              </View>
            </View>

            <View className="gap-2">
              <Label nativeID="last-name">Last Name</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">Doe</Text>
              </View>
            </View>

            <View className="gap-2">
              <Label nativeID="email-form">Email Address</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">john.doe@example.com</Text>
              </View>
            </View>

            <View className="gap-2">
              <Label nativeID="phone">Phone Number</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">+1 (555) 123-4567</Text>
              </View>
            </View>

            <View className="gap-2">
              <Label nativeID="website">Website</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">https://example.com</Text>
              </View>
            </View>

            <View className="gap-2">
              <Label nativeID="country">Country</Label>
              <View className="rounded-md border border-input bg-background px-3 py-2">
                <Text variant="small">United States</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Label Styles */}
      <View className="gap-4">
        <Text variant="h4">Label Styles</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="default-label" className="text-foreground">
              Default Label
            </Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">Default styled label</Text>
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="muted-label" className="text-muted-foreground">
              Muted Label
            </Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">Muted styled label</Text>
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="bold-label" className="font-bold text-foreground">
              Bold Label
            </Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">Bold styled label</Text>
            </View>
          </View>

          <View className="gap-2">
            <Label nativeID="colored-label" className="text-blue-600">
              Colored Label
            </Label>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">Custom colored label</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Checkbox Labels */}
      <View className="gap-4">
        <Text variant="h4">Checkbox Labels</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Preferences
          </Text>

          <View className="gap-3">
            <View className="flex-row items-center gap-3">
              <View className="h-4 w-4 rounded border border-primary" />
              <Label>Enable notifications</Label>
            </View>

            <View className="flex-row items-center gap-3">
              <View className="h-4 w-4 rounded border border-primary" />
              <Label>Send email updates</Label>
            </View>

            <View className="flex-row items-center gap-3">
              <View className="h-4 w-4 rounded border border-primary" />
              <Label>Remember my preferences</Label>
            </View>

            <View className="flex-row items-center gap-3">
              <View className="h-4 w-4 rounded border border-primary bg-primary" />
              <Label>Accept terms and conditions</Label>
            </View>
          </View>
        </View>
      </View>

      {/* Radio Button Labels */}
      <View className="gap-4">
        <Text variant="h4">Radio Button Labels</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Subscription Plan
          </Text>

          <View className="gap-3">
            <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
              <View className="h-4 w-4 rounded-full border border-primary" />
              <View className="flex-1">
                <Label className="font-medium">Basic Plan</Label>
                <Text className="text-sm text-muted-foreground">$9.99/month</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-3 rounded-lg border border-primary bg-primary/5 p-3">
              <View className="h-4 w-4 rounded-full border-2 border-primary" />
              <View className="flex-1">
                <Label className="font-medium">Pro Plan</Label>
                <Text className="text-sm text-muted-foreground">$19.99/month - Most popular</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
              <View className="h-4 w-4 rounded-full border border-primary" />
              <View className="flex-1">
                <Label className="font-medium">Enterprise Plan</Label>
                <Text className="text-sm text-muted-foreground">$49.99/month</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Switch Labels */}
      <View className="gap-4">
        <Text variant="h4">Switch Labels</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Settings
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Dark Mode</Label>
                <Text className="text-sm text-muted-foreground">Switch to dark theme</Text>
              </View>
              <View className="h-6 w-10 rounded-full bg-primary" />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Push Notifications</Label>
                <Text className="text-sm text-muted-foreground">Receive push notifications</Text>
              </View>
              <View className="h-6 w-10 rounded-full bg-input" />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Auto Updates</Label>
                <Text className="text-sm text-muted-foreground">
                  Automatically download updates
                </Text>
              </View>
              <View className="h-6 w-10 rounded-full bg-primary" />
            </View>
          </View>
        </View>
      </View>

      {/* Error Labels */}
      <View className="gap-4">
        <Text variant="h4">Error States</Text>
        <View className="gap-4">
          <View className="gap-2">
            <Label nativeID="error-input" className="text-red-600">
              Email Address (Error)
            </Label>
            <View className="rounded-md border border-red-500 bg-background px-3 py-2">
              <Text variant="small">invalid-email</Text>
            </View>
            <Text variant="small" className="text-red-600">
              Please enter a valid email address
            </Text>
          </View>

          <View className="gap-2">
            <Label nativeID="success-input" className="text-green-600">
              Username (Valid)
            </Label>
            <View className="rounded-md border border-green-500 bg-background px-3 py-2">
              <Text variant="small">johndoe123</Text>
            </View>
            <Text variant="small" className="text-green-600">
              Username is available
            </Text>
          </View>
        </View>
      </View>

      {/* Label with Icons */}
      <View className="gap-4">
        <Text variant="h4">Labels with Icons</Text>
        <View className="gap-4">
          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Text className="text-blue-600">📧</Text>
              <Label nativeID="email-with-icon">Email Address</Label>
            </View>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">user@example.com</Text>
            </View>
          </View>

          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Text className="text-green-600">🔒</Text>
              <Label nativeID="password-with-icon">Password</Label>
            </View>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">••••••••</Text>
            </View>
          </View>

          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Text className="text-purple-600">📱</Text>
              <Label nativeID="phone-with-icon">Phone Number</Label>
            </View>
            <View className="rounded-md border border-input bg-background px-3 py-2">
              <Text variant="small">+1 (555) 123-4567</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
