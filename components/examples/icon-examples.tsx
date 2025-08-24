import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Download,
  Eye,
  EyeOff,
  Heart,
  Home,
  Mail,
  MessageCircle,
  Moon,
  Play,
  Plus,
  Search,
  Settings,
  Share,
  Star,
  Sun,
  Trash2,
  User,
  Volume2,
  X,
} from 'lucide-react-native';

export function IconExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Icon Examples
      </Text>

      {/* Basic Icons */}
      <View className="gap-4">
        <Text variant="h4">Basic Icons</Text>
        <View className="flex-row flex-wrap gap-4">
          <View className="items-center gap-2">
            <Icon as={Home} size={24} className="text-primary" />
            <Text variant="small">Home</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={User} size={24} className="text-primary" />
            <Text variant="small">User</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Settings} size={24} className="text-primary" />
            <Text variant="small">Settings</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Mail} size={24} className="text-primary" />
            <Text variant="small">Mail</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Search} size={24} className="text-primary" />
            <Text variant="small">Search</Text>
          </View>
        </View>
      </View>

      {/* Icon Sizes */}
      <View className="gap-4">
        <Text variant="h4">Icon Sizes</Text>
        <View className="flex-row items-center gap-4">
          <View className="items-center gap-2">
            <Icon as={Star} size={16} className="text-yellow-500" />
            <Text variant="small">16px</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Star} size={20} className="text-yellow-500" />
            <Text variant="small">20px</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Star} size={24} className="text-yellow-500" />
            <Text variant="small">24px</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Star} size={32} className="text-yellow-500" />
            <Text variant="small">32px</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Star} size={40} className="text-yellow-500" />
            <Text variant="small">40px</Text>
          </View>
        </View>
      </View>

      {/* Icon Colors */}
      <View className="gap-4">
        <Text variant="h4">Icon Colors</Text>
        <View className="flex-row flex-wrap gap-4">
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-red-500" />
            <Text variant="small">Red</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-blue-500" />
            <Text variant="small">Blue</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-green-500" />
            <Text variant="small">Green</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-yellow-500" />
            <Text variant="small">Yellow</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-purple-500" />
            <Text variant="small">Purple</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-gray-500" />
            <Text variant="small">Gray</Text>
          </View>
        </View>
      </View>

      {/* Navigation Icons */}
      <View className="gap-4">
        <Text variant="h4">Navigation Icons</Text>
        <View className="gap-4">
          <View className="flex-row justify-between">
            <Icon as={ChevronLeft} size={24} className="text-muted-foreground" />
            <Text variant="small">Previous</Text>
          </View>
          <View className="flex-row justify-between">
            <Text variant="small">Next</Text>
            <Icon as={ChevronRight} size={24} className="text-muted-foreground" />
          </View>
          <View className="flex-row justify-between">
            <Icon as={ArrowRight} size={24} className="text-primary" />
            <Text variant="small">Continue</Text>
          </View>
        </View>
      </View>

      {/* Status Icons */}
      <View className="gap-4">
        <Text variant="h4">Status Icons</Text>
        <View className="gap-4 rounded-lg border border-border p-4">
          <View className="flex-row items-center gap-3">
            <Icon as={Check} size={20} className="text-green-500" />
            <Text className="font-medium">Success</Text>
            <Text className="text-sm text-muted-foreground">Operation completed successfully</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Icon as={AlertCircle} size={20} className="text-yellow-500" />
            <Text className="font-medium">Warning</Text>
            <Text className="text-sm text-muted-foreground">Please review this item</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Icon as={X} size={20} className="text-red-500" />
            <Text className="font-medium">Error</Text>
            <Text className="text-sm text-muted-foreground">Something went wrong</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Icon as={Clock} size={20} className="text-blue-500" />
            <Text className="font-medium">Pending</Text>
            <Text className="text-sm text-muted-foreground">Processing your request</Text>
          </View>
        </View>
      </View>

      {/* Action Icons */}
      <View className="gap-4">
        <Text variant="h4">Action Icons</Text>
        <View className="flex-row flex-wrap gap-4">
          <View className="items-center gap-2">
            <Icon as={Plus} size={24} className="text-green-500" />
            <Text variant="small">Add</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Trash2} size={24} className="text-red-500" />
            <Text variant="small">Delete</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Download} size={24} className="text-blue-500" />
            <Text variant="small">Download</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Share} size={24} className="text-purple-500" />
            <Text variant="small">Share</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Play} size={24} className="text-primary" />
            <Text variant="small">Play</Text>
          </View>
        </View>
      </View>

      {/* Communication Icons */}
      <View className="gap-4">
        <Text variant="h4">Communication Icons</Text>
        <View className="flex-row flex-wrap gap-4">
          <View className="items-center gap-2">
            <Icon as={Mail} size={24} className="text-blue-500" />
            <Text variant="small">Email</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={MessageCircle} size={24} className="text-green-500" />
            <Text variant="small">Chat</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Volume2} size={24} className="text-purple-500" />
            <Text variant="small">Audio</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Eye} size={24} className="text-indigo-500" />
            <Text variant="small">View</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={EyeOff} size={24} className="text-gray-500" />
            <Text variant="small">Hide</Text>
          </View>
        </View>
      </View>

      {/* Theme Icons */}
      <View className="gap-4">
        <Text variant="h4">Theme Icons</Text>
        <View className="flex-row gap-4">
          <View className="items-center gap-2">
            <Icon as={Sun} size={24} className="text-yellow-500" />
            <Text variant="small">Light</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Moon} size={24} className="text-indigo-500" />
            <Text variant="small">Dark</Text>
          </View>
        </View>
      </View>

      {/* Icon in Context */}
      <View className="gap-4">
        <Text variant="h4">Icons in Context</Text>
        <View className="gap-4">
          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Icon as={User} size={20} className="text-primary" />
            <View className="flex-1">
              <Text className="font-medium">John Doe</Text>
              <Text className="text-sm text-muted-foreground">john.doe@example.com</Text>
            </View>
            <Icon as={ChevronRight} size={16} className="text-muted-foreground" />
          </View>

          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Icon as={Star} size={20} className="text-yellow-500" />
            <View className="flex-1">
              <Text className="font-medium">Premium Plan</Text>
              <Text className="text-sm text-muted-foreground">Most popular choice</Text>
            </View>
            <Text className="font-bold text-primary">$9.99</Text>
          </View>

          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Icon as={Clock} size={20} className="text-blue-500" />
            <View className="flex-1">
              <Text className="font-medium">Processing</Text>
              <Text className="text-sm text-muted-foreground">Your request is being processed</Text>
            </View>
            <Icon as={ChevronDown} size={16} className="text-muted-foreground" />
          </View>

          <View className="flex-row items-center gap-3 rounded-lg border border-border p-3">
            <Icon as={Heart} size={20} className="text-red-500" />
            <View className="flex-1">
              <Text className="font-medium">Favorites</Text>
              <Text className="text-sm text-muted-foreground">12 items</Text>
            </View>
            <Icon as={ChevronUp} size={16} className="text-muted-foreground" />
          </View>
        </View>
      </View>

      {/* Icon Grid */}
      <View className="gap-4">
        <Text variant="h4">Icon Grid</Text>
        <View className="grid grid-cols-6 gap-4">
          <View className="items-center gap-2">
            <Icon as={Home} size={24} className="text-primary" />
            <Text variant="small">Home</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Search} size={24} className="text-primary" />
            <Text variant="small">Search</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Heart} size={24} className="text-red-500" />
            <Text variant="small">Heart</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={User} size={24} className="text-primary" />
            <Text variant="small">User</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Settings} size={24} className="text-primary" />
            <Text variant="small">Settings</Text>
          </View>
          <View className="items-center gap-2">
            <Icon as={Mail} size={24} className="text-primary" />
            <Text variant="small">Mail</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
