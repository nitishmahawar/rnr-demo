import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function PopoverExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Popover Examples
      </Text>

      {/* Basic Popover */}
      <View className="gap-4">
        <Text variant="h4">Basic Popover</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>Open Popover</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  About This Feature
                </Text>
                <Text variant="small" className="text-muted-foreground">
                  This popover provides additional information about the feature you're interacting
                  with. It can contain text, links, or other interactive elements.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Button size="sm">
                  <Text>Learn More</Text>
                </Button>
                <Button variant="outline" size="sm">
                  <Text>Dismiss</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* User Profile */}
      <View className="gap-4">
        <Text variant="h4">User Profile</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>@johndoe</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <View className="gap-2">
                <View className="flex-row items-center gap-3">
                  <View className="h-12 w-12 rounded-full bg-primary" />
                  <View className="gap-1">
                    <Text variant="small" className="font-medium">
                      John Doe
                    </Text>
                    <Text variant="small" className="text-muted-foreground">
                      @johndoe
                    </Text>
                  </View>
                </View>
                <Text variant="small" className="text-muted-foreground">
                  Software engineer passionate about React Native and user experience design.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Button size="sm" className="flex-1">
                  <Text>Follow</Text>
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Text>Message</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Quick Actions */}
      <View className="gap-4">
        <Text variant="h4">Quick Actions</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>⚡ Quick Actions</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64">
            <View className="gap-1">
              <Text variant="small" className="mb-2 font-medium">
                Quick Actions
              </Text>
              <View className="gap-1">
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📝 New Document</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📁 New Folder</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📤 Upload File</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>👥 Share</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Color Picker */}
      <View className="gap-4">
        <Text variant="h4">Color Picker</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <View className="flex-row items-center gap-2">
                <View className="h-4 w-4 rounded bg-primary" />
                <Text>Pick Color</Text>
              </View>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Choose a color
              </Text>
              <View className="gap-2">
                <View className="grid grid-cols-4 gap-2">
                  <View className="h-8 w-8 rounded border-2 border-primary bg-red-500" />
                  <View className="h-8 w-8 rounded bg-blue-500" />
                  <View className="h-8 w-8 rounded bg-green-500" />
                  <View className="h-8 w-8 rounded bg-yellow-500" />
                  <View className="h-8 w-8 rounded bg-purple-500" />
                  <View className="h-8 w-8 rounded bg-pink-500" />
                  <View className="h-8 w-8 rounded bg-indigo-500" />
                  <View className="h-8 w-8 rounded bg-gray-500" />
                </View>
              </View>
              <View className="flex-row gap-2">
                <Button size="sm" className="flex-1">
                  <Text>Apply</Text>
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Text>Cancel</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Notification Settings */}
      <View className="gap-4">
        <Text variant="h4">Notification Settings</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>🔔 Notifications</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Notification Preferences
              </Text>
              <View className="gap-3">
                <View className="flex-row items-center justify-between">
                  <View className="gap-1">
                    <Text variant="small">Email notifications</Text>
                    <Text variant="small" className="text-muted-foreground">
                      Receive notifications via email
                    </Text>
                  </View>
                  <View className="h-6 w-6 rounded-full bg-primary" />
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="gap-1">
                    <Text variant="small">Push notifications</Text>
                    <Text variant="small" className="text-muted-foreground">
                      Receive push notifications
                    </Text>
                  </View>
                  <View className="h-6 w-6 rounded-full bg-input" />
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="gap-1">
                    <Text variant="small">SMS notifications</Text>
                    <Text variant="small" className="text-muted-foreground">
                      Receive notifications via SMS
                    </Text>
                  </View>
                  <View className="h-6 w-6 rounded-full bg-input" />
                </View>
              </View>
              <Button size="sm">
                <Text>Save Preferences</Text>
              </Button>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Help & Support */}
      <View className="gap-4">
        <Text variant="h4">Help & Support</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>❓ Help</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Need help?
              </Text>
              <View className="gap-2">
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📚 Documentation</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>🎥 Video Tutorials</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>💬 Community Forum</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📧 Contact Support</Text>
                </Button>
              </View>
              <View className="rounded-lg bg-muted p-3">
                <Text variant="small" className="text-muted-foreground">
                  💡 Tip: Check our documentation first for quick answers to common questions.
                </Text>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Date Picker */}
      <View className="gap-4">
        <Text variant="h4">Date Picker</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>📅 Pick Date</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Select a date
              </Text>
              <View className="gap-2">
                <View className="rounded-md border border-input bg-background p-3">
                  <Text variant="small" className="text-muted-foreground">
                    Selected: Dec 25, 2024
                  </Text>
                </View>
                <View className="gap-2">
                  <View className="flex-row justify-between">
                    <Text variant="small" className="font-medium">
                      December 2024
                    </Text>
                    <View className="flex-row gap-1">
                      <Button variant="ghost" size="sm">
                        <Text>←</Text>
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Text>→</Text>
                      </Button>
                    </View>
                  </View>
                  <View className="grid grid-cols-7 gap-1">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                      <Text key={day} variant="small" className="text-muted-foreground">
                        {day}
                      </Text>
                    ))}
                    {Array.from({ length: 31 }, (_, i) => (
                      <Button
                        key={i + 1}
                        variant={i + 1 === 25 ? 'default' : 'ghost'}
                        size="sm"
                        className="h-8 w-8 p-0">
                        <Text variant="small">{i + 1}</Text>
                      </Button>
                    ))}
                  </View>
                </View>
              </View>
              <View className="flex-row gap-2">
                <Button size="sm" className="flex-1">
                  <Text>Apply</Text>
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Text>Cancel</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Share Menu */}
      <View className="gap-4">
        <Text variant="h4">Share Menu</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>📤 Share</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Share this content
              </Text>
              <View className="gap-2">
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📧 Email</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📱 SMS</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📘 Facebook</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>🐦 Twitter</Text>
                </Button>
                <Button variant="ghost" size="sm" className="justify-start">
                  <Text>📎 Copy Link</Text>
                </Button>
              </View>
              <View className="rounded-lg bg-muted p-3">
                <Text variant="small" className="text-muted-foreground">
                  Share this amazing content with your friends and colleagues!
                </Text>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {/* Settings Menu */}
      <View className="gap-4">
        <Text variant="h4">Settings Menu</Text>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Text>⚙️ Settings</Text>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <View className="gap-4">
              <Text variant="small" className="font-medium">
                Quick Settings
              </Text>
              <View className="gap-3">
                <View className="flex-row items-center justify-between">
                  <Text variant="small">Dark Mode</Text>
                  <View className="h-6 w-6 rounded-full bg-input" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text variant="small">Auto-save</Text>
                  <View className="h-6 w-6 rounded-full bg-primary" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text variant="small">Notifications</Text>
                  <View className="h-6 w-6 rounded-full bg-primary" />
                </View>
              </View>
              <View className="flex-row gap-2">
                <Button size="sm" className="flex-1">
                  <Text>Apply</Text>
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Text>More</Text>
                </Button>
              </View>
            </View>
          </PopoverContent>
        </Popover>
      </View>
    </View>
  );
}
