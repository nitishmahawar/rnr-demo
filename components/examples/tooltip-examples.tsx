import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { View } from 'react-native';
import * as React from 'react';
import {
  HelpCircle,
  Info,
  AlertCircle,
  CheckCircle,
  XCircle,
  Settings,
  Download,
  Upload,
  Share,
  Heart,
  Star,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Home,
} from 'lucide-react-native';

export function TooltipExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Tooltip Examples
      </Text>

      {/* Basic Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Basic Tooltips</Text>
        <View className="flex-row flex-wrap gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">
                <Icon as={HelpCircle} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>This is a basic tooltip with helpful information.</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">
                <Icon as={Info} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Click here for more information about this feature.</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">
                <Icon as={Settings} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Open settings to customize your preferences.</Text>
            </TooltipContent>
          </Tooltip>
        </View>
      </View>

      {/* Status Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Status Tooltips</Text>
        <View className="flex-row flex-wrap gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <View className="h-8 w-8 rounded-full bg-green-500" />
            </TooltipTrigger>
            <TooltipContent>
              <Text>Status: Online</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <View className="h-8 w-8 rounded-full bg-yellow-500" />
            </TooltipTrigger>
            <TooltipContent>
              <Text>Status: Away</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <View className="h-8 w-8 rounded-full bg-red-500" />
            </TooltipTrigger>
            <TooltipContent>
              <Text>Status: Offline</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <View className="h-8 w-8 rounded-full bg-blue-500" />
            </TooltipTrigger>
            <TooltipContent>
              <Text>Status: In Meeting</Text>
            </TooltipContent>
          </Tooltip>
        </View>
      </View>

      {/* Action Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Action Tooltips</Text>
        <View className="flex-row flex-wrap gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <Icon as={Download} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Download file</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <Icon as={Upload} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Upload file</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <Icon as={Share} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Share this content</Text>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline">
                <Icon as={Heart} size={16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <Text>Add to favorites</Text>
            </TooltipContent>
          </Tooltip>
        </View>
      </View>

      {/* Contact Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Contact Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Contact Information
          </Text>

          <View className="flex-row gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={User} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>John Doe</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Mail} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>john.doe@example.com</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Phone} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>+1 (555) 123-4567</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={MapPin} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>San Francisco, CA</Text>
              </TooltipContent>
            </Tooltip>
          </View>
        </View>
      </View>

      {/* Rating Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Rating Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Rate this product
          </Text>

          <View className="flex-row gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <Tooltip key={rating}>
                <TooltipTrigger asChild>
                  <Button size="icon" variant="outline">
                    <Icon as={Star} size={16} className="text-yellow-500" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <Text>
                    {rating} star{rating !== 1 ? 's' : ''}
                  </Text>
                </TooltipContent>
              </Tooltip>
            ))}
          </View>
        </View>
      </View>

      {/* Navigation Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Navigation Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Quick Actions
          </Text>

          <View className="flex-row flex-wrap gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Home} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Go to Home</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Calendar} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>View Calendar</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Clock} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Check Time</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={User} size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <Text>View Profile</Text>
              </TooltipContent>
            </Tooltip>
          </View>
        </View>
      </View>

      {/* Validation Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Validation Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Form Validation
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <View className="flex-1 rounded-md border border-green-500 bg-background px-3 py-2">
                  <Text className="text-green-600">valid@email.com</Text>
                </View>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <View className="h-8 w-8 items-center justify-center">
                      <Icon as={CheckCircle} size={16} className="text-green-600" />
                    </View>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>Email is valid</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <View className="flex-1 rounded-md border border-red-500 bg-background px-3 py-2">
                  <Text className="text-red-600">invalid-email</Text>
                </View>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <View className="h-8 w-8 items-center justify-center">
                      <Icon as={XCircle} size={16} className="text-red-600" />
                    </View>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>Please enter a valid email address</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <View className="flex-1 rounded-md border border-yellow-500 bg-background px-3 py-2">
                  <Text className="text-yellow-600">weak-password</Text>
                </View>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <View className="h-8 w-8 items-center justify-center">
                      <Icon as={AlertCircle} size={16} className="text-yellow-600" />
                    </View>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>Password should be at least 8 characters</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Progress Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Progress Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Project Progress
          </Text>

          <View className="gap-4">
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">Design Phase</Text>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Text className="text-sm text-green-600">100% Complete</Text>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>All design tasks have been completed successfully</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
              <View className="h-2 rounded-full bg-green-100">
                <View className="h-2 w-full rounded-full bg-green-500" />
              </View>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">Development</Text>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Text className="text-sm text-blue-600">75% Complete</Text>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>3 out of 4 development tasks completed</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
              <View className="h-2 rounded-full bg-blue-100">
                <View className="h-2 w-3/4 rounded-full bg-blue-500" />
              </View>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-medium">Testing</Text>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Text className="text-sm text-yellow-600">25% Complete</Text>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Text>1 out of 4 testing tasks completed</Text>
                  </TooltipContent>
                </Tooltip>
              </View>
              <View className="h-2 rounded-full bg-yellow-100">
                <View className="h-2 w-1/4 rounded-full bg-yellow-500" />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Feature Tooltips */}
      <View className="gap-4">
        <Text variant="h4">Feature Tooltips</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Available Features
          </Text>

          <View className="grid grid-cols-2 gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                  <Icon as={Share} size={20} className="text-blue-600" />
                  <View className="flex-1">
                    <Text className="font-medium">Share</Text>
                    <Text className="text-sm text-muted-foreground">Share content with others</Text>
                  </View>
                </View>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Share this item via email, social media, or direct link</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                  <Icon as={Download} size={20} className="text-green-600" />
                  <View className="flex-1">
                    <Text className="font-medium">Download</Text>
                    <Text className="text-sm text-muted-foreground">Save to device</Text>
                  </View>
                </View>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Download this file to your device for offline access</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                  <Icon as={Heart} size={20} className="text-red-600" />
                  <View className="flex-1">
                    <Text className="font-medium">Favorite</Text>
                    <Text className="text-sm text-muted-foreground">Save to favorites</Text>
                  </View>
                </View>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Add this item to your favorites for quick access</Text>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
                  <Icon as={Settings} size={20} className="text-gray-600" />
                  <View className="flex-1">
                    <Text className="font-medium">Settings</Text>
                    <Text className="text-sm text-muted-foreground">Configure options</Text>
                  </View>
                </View>
              </TooltipTrigger>
              <TooltipContent>
                <Text>Customize settings and preferences for this feature</Text>
              </TooltipContent>
            </Tooltip>
          </View>
        </View>
      </View>
    </View>
  );
}
