import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import {
  Calendar,
  FileText,
  Home,
  Settings,
  User,
  Bell,
  CreditCard,
  Shield,
  HelpCircle,
  Clock,
} from 'lucide-react-native';

export function TabsExamples() {
  const [activeTab, setActiveTab] = React.useState('account');
  const [profileTab, setProfileTab] = React.useState('personal');
  const [settingsTab, setSettingsTab] = React.useState('general');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Tabs Examples
      </Text>

      {/* Basic Tabs */}
      <View className="gap-4">
        <Text variant="h4">Basic Tabs</Text>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList>
            <TabsTrigger value="account">
              <Text>Account</Text>
            </TabsTrigger>
            <TabsTrigger value="password">
              <Text>Password</Text>
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Text>Settings</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Account Information</Text>
              <Text className="text-sm text-muted-foreground">
                Update your account information and email preferences.
              </Text>
              <View className="gap-2">
                <Text className="text-sm font-medium">Email:</Text>
                <Text className="text-sm text-muted-foreground">john.doe@example.com</Text>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="password" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Password Settings</Text>
              <Text className="text-sm text-muted-foreground">
                Change your password and security settings.
              </Text>
              <View className="gap-2">
                <Text className="text-sm font-medium">Last changed:</Text>
                <Text className="text-sm text-muted-foreground">3 months ago</Text>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="settings" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">General Settings</Text>
              <Text className="text-sm text-muted-foreground">
                Configure your application preferences.
              </Text>
              <View className="gap-2">
                <Text className="text-sm font-medium">Theme:</Text>
                <Text className="text-sm text-muted-foreground">System default</Text>
              </View>
            </View>
          </TabsContent>
        </Tabs>
      </View>

      {/* Tabs with Icons */}
      <View className="gap-4">
        <Text variant="h4">Tabs with Icons</Text>
        <Tabs value={profileTab} onValueChange={setProfileTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personal">
              <Icon as={User} size={16} />
              <Text>Personal</Text>
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Icon as={Bell} size={16} />
              <Text>Notifications</Text>
            </TabsTrigger>
            <TabsTrigger value="security">
              <Icon as={Shield} size={16} />
              <Text>Security</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="personal" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Personal Information</Text>
              <View className="gap-3">
                <View className="gap-1">
                  <Text className="text-sm font-medium">Full Name</Text>
                  <Text className="text-sm text-muted-foreground">John Doe</Text>
                </View>
                <View className="gap-1">
                  <Text className="text-sm font-medium">Date of Birth</Text>
                  <Text className="text-sm text-muted-foreground">January 1, 1990</Text>
                </View>
                <View className="gap-1">
                  <Text className="text-sm font-medium">Location</Text>
                  <Text className="text-sm text-muted-foreground">San Francisco, CA</Text>
                </View>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="notifications" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Notification Preferences</Text>
              <View className="gap-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">Email notifications</Text>
                  <View className="h-5 w-5 rounded bg-primary" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">Push notifications</Text>
                  <View className="h-5 w-5 rounded bg-primary" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">SMS notifications</Text>
                  <View className="h-5 w-5 rounded bg-input" />
                </View>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="security" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Security Settings</Text>
              <View className="gap-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">Two-factor authentication</Text>
                  <View className="h-5 w-5 rounded bg-green-500" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">Login alerts</Text>
                  <View className="h-5 w-5 rounded bg-primary" />
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm">Device management</Text>
                  <Text className="text-sm text-blue-600">Manage</Text>
                </View>
              </View>
            </View>
          </TabsContent>
        </Tabs>
      </View>

      {/* Bottom Navigation Style */}
      <View className="gap-4">
        <Text variant="h4">Bottom Navigation Style</Text>
        <Tabs value={settingsTab} onValueChange={setSettingsTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">
              <Icon as={Settings} size={16} />
            </TabsTrigger>
            <TabsTrigger value="account">
              <Icon as={User} size={16} />
            </TabsTrigger>
            <TabsTrigger value="billing">
              <Icon as={CreditCard} size={16} />
            </TabsTrigger>
            <TabsTrigger value="help">
              <Icon as={HelpCircle} size={16} />
            </TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">General Settings</Text>
              <Text className="text-sm text-muted-foreground">
                Configure general application settings and preferences.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="account" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Account Settings</Text>
              <Text className="text-sm text-muted-foreground">
                Manage your account information and profile settings.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="billing" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Billing & Plans</Text>
              <Text className="text-sm text-muted-foreground">
                Manage your subscription and billing information.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="help" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Help & Support</Text>
              <Text className="text-sm text-muted-foreground">
                Get help and contact our support team.
              </Text>
            </View>
          </TabsContent>
        </Tabs>
      </View>

      {/* File Explorer Style */}
      <View className="gap-4">
        <Text variant="h4">File Explorer Style</Text>
        <Tabs value="documents" onValueChange={() => {}} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="documents">
              <Icon as={FileText} size={16} />
              <Text>Documents</Text>
            </TabsTrigger>
            <TabsTrigger value="recent">
              <Icon as={Clock} size={16} />
              <Text>Recent</Text>
            </TabsTrigger>
            <TabsTrigger value="shared">
              <Icon as={User} size={16} />
              <Text>Shared</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="documents" className="mt-4">
            <View className="gap-3">
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-blue-600" />
                <View className="flex-1">
                  <Text className="font-medium">Project Proposal.pdf</Text>
                  <Text className="text-sm text-muted-foreground">Modified yesterday</Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-green-600" />
                <View className="flex-1">
                  <Text className="font-medium">Meeting Notes.docx</Text>
                  <Text className="text-sm text-muted-foreground">Modified 2 days ago</Text>
                </View>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="recent" className="mt-4">
            <View className="gap-3">
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-purple-600" />
                <View className="flex-1">
                  <Text className="font-medium">Budget Report.xlsx</Text>
                  <Text className="text-sm text-muted-foreground">Modified 1 hour ago</Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-orange-600" />
                <View className="flex-1">
                  <Text className="font-medium">Presentation.pptx</Text>
                  <Text className="text-sm text-muted-foreground">Modified 3 hours ago</Text>
                </View>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="shared" className="mt-4">
            <View className="gap-3">
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-red-600" />
                <View className="flex-1">
                  <Text className="font-medium">Team Report.pdf</Text>
                  <Text className="text-sm text-muted-foreground">Shared by Sarah</Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                <Icon as={FileText} size={20} className="text-yellow-600" />
                <View className="flex-1">
                  <Text className="font-medium">Design Assets.figma</Text>
                  <Text className="text-sm text-muted-foreground">Shared by Mike</Text>
                </View>
              </View>
            </View>
          </TabsContent>
        </Tabs>
      </View>

      {/* Calendar Style */}
      <View className="gap-4">
        <Text variant="h4">Calendar Style</Text>
        <Tabs value="day" onValueChange={() => {}} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="day">
              <Text>Day</Text>
            </TabsTrigger>
            <TabsTrigger value="week">
              <Text>Week</Text>
            </TabsTrigger>
            <TabsTrigger value="month">
              <Text>Month</Text>
            </TabsTrigger>
            <TabsTrigger value="year">
              <Text>Year</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="day" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <View className="flex-row items-center gap-2">
                <Icon as={Calendar} size={20} />
                <Text className="font-medium">Today - August 23, 2024</Text>
              </View>
              <View className="gap-2">
                <View className="flex-row items-center gap-2 rounded bg-blue-100 p-2">
                  <Text className="text-sm font-medium text-blue-800">9:00 AM</Text>
                  <Text className="text-sm text-blue-800">Team Meeting</Text>
                </View>
                <View className="flex-row items-center gap-2 rounded bg-green-100 p-2">
                  <Text className="text-sm font-medium text-green-800">2:00 PM</Text>
                  <Text className="text-sm text-green-800">Project Review</Text>
                </View>
              </View>
            </View>
          </TabsContent>
          <TabsContent value="week" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Week View</Text>
              <Text className="text-sm text-muted-foreground">
                This week has 12 scheduled events and 3 meetings.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="month" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Month View</Text>
              <Text className="text-sm text-muted-foreground">
                August 2024 has 28 events across 18 days.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="year" className="mt-4">
            <View className="gap-4 rounded-lg border border-border p-4">
              <Text className="font-medium">Year View</Text>
              <Text className="text-sm text-muted-foreground">
                2024 has 245 total events and appointments.
              </Text>
            </View>
          </TabsContent>
        </Tabs>
      </View>

      {/* Simple Tabs */}
      <View className="gap-4">
        <Text variant="h4">Simple Tabs</Text>
        <Tabs value="tab1" onValueChange={() => {}} className="w-full">
          <TabsList>
            <TabsTrigger value="tab1">
              <Text>Tab 1</Text>
            </TabsTrigger>
            <TabsTrigger value="tab2">
              <Text>Tab 2</Text>
            </TabsTrigger>
            <TabsTrigger value="tab3">
              <Text>Tab 3</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className="mt-4">
            <View className="rounded-lg border border-border p-4">
              <Text className="font-medium">Content for Tab 1</Text>
              <Text className="mt-2 text-sm text-muted-foreground">
                This is the content for the first tab. You can put any content here.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="tab2" className="mt-4">
            <View className="rounded-lg border border-border p-4">
              <Text className="font-medium">Content for Tab 2</Text>
              <Text className="mt-2 text-sm text-muted-foreground">
                This is the content for the second tab. Each tab can have different content.
              </Text>
            </View>
          </TabsContent>
          <TabsContent value="tab3" className="mt-4">
            <View className="rounded-lg border border-border p-4">
              <Text className="font-medium">Content for Tab 3</Text>
              <Text className="mt-2 text-sm text-muted-foreground">
                This is the content for the third tab. Tabs help organize content efficiently.
              </Text>
            </View>
          </TabsContent>
        </Tabs>
      </View>
    </View>
  );
}
