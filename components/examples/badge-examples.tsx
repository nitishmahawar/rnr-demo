import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import { Bell, CheckCircle, Clock, Star, Users, XCircle } from 'lucide-react-native';

export function BadgeExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Badge Examples
      </Text>

      {/* Basic Badge Variants */}
      <View className="gap-4">
        <Text variant="h4">Badge Variants</Text>
        <View className="flex-row flex-wrap gap-2">
          <Badge variant="default">
            <Text>Default</Text>
          </Badge>
          <Badge variant="secondary">
            <Text>Secondary</Text>
          </Badge>
          <Badge variant="destructive">
            <Text>Destructive</Text>
          </Badge>
          <Badge variant="outline">
            <Text>Outline</Text>
          </Badge>
        </View>
      </View>

      {/* Badges with Icons */}
      <View className="gap-4">
        <Text variant="h4">Badges with Icons</Text>
        <View className="flex-row flex-wrap gap-2">
          <Badge variant="default">
            <Icon as={Star} size={12} />
            <Text>Premium</Text>
          </Badge>
          <Badge variant="secondary">
            <Icon as={Users} size={12} />
            <Text>Team</Text>
          </Badge>
          <Badge variant="destructive">
            <Icon as={XCircle} size={12} />
            <Text>Error</Text>
          </Badge>
          <Badge variant="outline">
            <Icon as={CheckCircle} size={12} />
            <Text>Verified</Text>
          </Badge>
        </View>
      </View>

      {/* Status Badges */}
      <View className="gap-4">
        <Text variant="h4">Status Badges</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Task Status:</Text>
            <Badge variant="default">
              <Text>In Progress</Text>
            </Badge>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Project Status:</Text>
            <Badge variant="secondary">
              <Text>On Hold</Text>
            </Badge>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Payment Status:</Text>
            <Badge variant="destructive">
              <Text>Failed</Text>
            </Badge>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Order Status:</Text>
            <Badge variant="outline">
              <Text>Completed</Text>
            </Badge>
          </View>
        </View>
      </View>

      {/* Notification Badges */}
      <View className="gap-4">
        <Text variant="h4">Notification Badges</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Messages:</Text>
            <Badge variant="destructive">
              <Text>3</Text>
            </Badge>
            <Text className="text-sm text-muted-foreground">unread</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Notifications:</Text>
            <Badge variant="default">
              <Icon as={Bell} size={12} />
              <Text>12</Text>
            </Badge>
            <Text className="text-sm text-muted-foreground">new</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Updates:</Text>
            <Badge variant="secondary">
              <Text>99+</Text>
            </Badge>
            <Text className="text-sm text-muted-foreground">available</Text>
          </View>
        </View>
      </View>

      {/* Category Badges */}
      <View className="gap-4">
        <Text variant="h4">Category Badges</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Tags:</Text>
            <View className="flex-row flex-wrap gap-2">
              <Badge variant="outline">
                <Text>React</Text>
              </Badge>
              <Badge variant="outline">
                <Text>TypeScript</Text>
              </Badge>
              <Badge variant="outline">
                <Text>Mobile</Text>
              </Badge>
              <Badge variant="outline">
                <Text>UI/UX</Text>
              </Badge>
            </View>
          </View>
          <View className="flex-row items-center gap-3">
            <Text className="font-medium">Skills:</Text>
            <View className="flex-row flex-wrap gap-2">
              <Badge variant="default">
                <Text>Frontend</Text>
              </Badge>
              <Badge variant="secondary">
                <Text>Backend</Text>
              </Badge>
              <Badge variant="destructive">
                <Text>DevOps</Text>
              </Badge>
              <Badge variant="outline">
                <Text>Design</Text>
              </Badge>
            </View>
          </View>
        </View>
      </View>

      {/* Priority Badges */}
      <View className="gap-4">
        <Text variant="h4">Priority Badges</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Task Priorities
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Text className="font-medium">Fix critical bug</Text>
                <Badge variant="destructive">
                  <Text>High</Text>
                </Badge>
              </View>
              <Icon as={Clock} size={16} className="text-muted-foreground" />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Text className="font-medium">Update documentation</Text>
                <Badge variant="secondary">
                  <Text>Medium</Text>
                </Badge>
              </View>
              <Icon as={Clock} size={16} className="text-muted-foreground" />
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Text className="font-medium">Code review</Text>
                <Badge variant="outline">
                  <Text>Low</Text>
                </Badge>
              </View>
              <Icon as={Clock} size={16} className="text-muted-foreground" />
            </View>
          </View>
        </View>
      </View>

      {/* Subscription Badges */}
      <View className="gap-4">
        <Text variant="h4">Subscription Badges</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <Text variant="h3" className="font-semibold">
            Plan Comparison
          </Text>

          <View className="gap-4">
            <View className="flex-row items-center justify-between">
              <Text className="font-medium">Free Plan</Text>
              <Badge variant="outline">
                <Text>Basic</Text>
              </Badge>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="font-medium">Pro Plan</Text>
              <Badge variant="default">
                <Icon as={Star} size={12} />
                <Text>Popular</Text>
              </Badge>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="font-medium">Enterprise Plan</Text>
              <Badge variant="secondary">
                <Text>Advanced</Text>
              </Badge>
            </View>
          </View>
        </View>
      </View>

      {/* Custom Styled Badges */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Badges</Text>
        <View className="gap-4">
          <View className="flex-row flex-wrap gap-2">
            <Badge className="bg-green-500 hover:bg-green-600">
              <Icon as={CheckCircle} size={12} />
              <Text>Success</Text>
            </Badge>
            <Badge className="bg-blue-500 hover:bg-blue-600">
              <Icon as={Clock} size={12} />
              <Text>Processing</Text>
            </Badge>
            <Badge className="bg-orange-500 hover:bg-orange-600">
              <Text>New</Text>
            </Badge>
            <Badge className="bg-purple-500 hover:bg-purple-600">
              <Text>Featured</Text>
            </Badge>
          </View>
        </View>
      </View>
    </View>
  );
}
