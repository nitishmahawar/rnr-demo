import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function SwitchExamples() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(false);
  const [locationEnabled, setLocationEnabled] = React.useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = React.useState(false);
  const [autoUpdateEnabled, setAutoUpdateEnabled] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [hapticEnabled, setHapticEnabled] = React.useState(false);
  const [offlineModeEnabled, setOfflineModeEnabled] = React.useState(false);
  const [dataSavingEnabled, setDataSavingEnabled] = React.useState(true);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Switch Examples
      </Text>

      {/* Basic Switch */}
      <View className="gap-4">
        <Text variant="h4">Basic Switch</Text>
        <View className="flex-row items-center gap-3">
          <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
          <Label>Enable notifications</Label>
        </View>
      </View>

      {/* Switch States */}
      <View className="gap-4">
        <Text variant="h4">Switch States</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Switch checked={darkModeEnabled} onCheckedChange={setDarkModeEnabled} />
            <Label>Dark mode</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Switch checked={locationEnabled} onCheckedChange={setLocationEnabled} />
            <Label>Location services</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Switch checked={analyticsEnabled} onCheckedChange={setAnalyticsEnabled} />
            <Label>Analytics tracking</Label>
          </View>
        </View>
      </View>

      {/* Disabled Switches */}
      <View className="gap-4">
        <Text variant="h4">Disabled States</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Switch checked={true} onCheckedChange={() => {}} disabled />
            <Label className="text-muted-foreground">Required feature (enabled)</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Switch checked={false} onCheckedChange={() => {}} disabled />
            <Label className="text-muted-foreground">Disabled feature</Label>
          </View>
        </View>
      </View>

      {/* Settings Panel */}
      <View className="gap-4">
        <Text variant="h4">Settings Panel</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            App Preferences
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Push Notifications</Label>
                <Text className="text-sm text-muted-foreground">
                  Receive push notifications for important updates
                </Text>
              </View>
              <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Dark Mode</Label>
                <Text className="text-sm text-muted-foreground">
                  Switch to dark theme for better battery life
                </Text>
              </View>
              <Switch checked={darkModeEnabled} onCheckedChange={setDarkModeEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Location Services</Label>
                <Text className="text-sm text-muted-foreground">
                  Allow access to location for better recommendations
                </Text>
              </View>
              <Switch checked={locationEnabled} onCheckedChange={setLocationEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Auto Updates</Label>
                <Text className="text-sm text-muted-foreground">
                  Automatically download and install updates
                </Text>
              </View>
              <Switch checked={autoUpdateEnabled} onCheckedChange={setAutoUpdateEnabled} />
            </View>
          </View>
        </View>
      </View>

      {/* Audio & Haptics Settings */}
      <View className="gap-4">
        <Text variant="h4">Audio & Haptics</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Sound & Feedback
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <Label className="font-medium">Sound Effects</Label>
              <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <Label className="font-medium">Haptic Feedback</Label>
              <Switch checked={hapticEnabled} onCheckedChange={setHapticEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <Label className="font-medium">Biometric Authentication</Label>
              <Switch checked={biometricEnabled} onCheckedChange={setBiometricEnabled} />
            </View>
          </View>
        </View>
      </View>

      {/* Data & Privacy Settings */}
      <View className="gap-4">
        <Text variant="h4">Data & Privacy</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Privacy Controls
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Offline Mode</Label>
                <Text className="text-sm text-muted-foreground">
                  Work without internet connection
                </Text>
              </View>
              <Switch checked={offlineModeEnabled} onCheckedChange={setOfflineModeEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Data Saving Mode</Label>
                <Text className="text-sm text-muted-foreground">
                  Reduce data usage when on mobile networks
                </Text>
              </View>
              <Switch checked={dataSavingEnabled} onCheckedChange={setDataSavingEnabled} />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Label className="font-medium">Usage Analytics</Label>
                <Text className="text-sm text-muted-foreground">
                  Help improve the app by sharing usage data
                </Text>
              </View>
              <Switch checked={analyticsEnabled} onCheckedChange={setAnalyticsEnabled} />
            </View>
          </View>
        </View>
      </View>

      {/* Feature Toggles */}
      <View className="gap-4">
        <Text variant="h4">Feature Toggles</Text>
        <View className="gap-3">
          <View className="flex-row items-center justify-between rounded-lg border border-border p-4">
            <View className="flex-1">
              <Label className="font-medium">Beta Features</Label>
              <Text className="text-sm text-muted-foreground">
                Try new features before they are officially released
              </Text>
            </View>
            <Switch checked={false} onCheckedChange={() => {}} />
          </View>

          <View className="flex-row items-center justify-between rounded-lg border border-border p-4">
            <View className="flex-1">
              <Label className="font-medium">Developer Mode</Label>
              <Text className="text-sm text-muted-foreground">
                Access advanced debugging and development tools
              </Text>
            </View>
            <Switch checked={false} onCheckedChange={() => {}} />
          </View>

          <View className="flex-row items-center justify-between rounded-lg border border-border p-4">
            <View className="flex-1">
              <Label className="font-medium">Experimental Features</Label>
              <Text className="text-sm text-muted-foreground">
                Try cutting-edge features that are still in development
              </Text>
            </View>
            <Switch checked={false} onCheckedChange={() => {}} />
          </View>
        </View>
      </View>
    </View>
  );
}
