import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import {
  CheckCircle,
  Download,
  Heart,
  Loader,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  Share,
  ShoppingCart,
  Star,
  Trash,
  User,
} from 'lucide-react-native';

export function ButtonExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Button Examples
      </Text>

      {/* Basic Button Variants */}
      <View className="gap-4">
        <Text variant="h4">Basic Variants</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button variant="default">
            <Text>Default</Text>
          </Button>
          <Button variant="destructive">
            <Text>Destructive</Text>
          </Button>
          <Button variant="outline">
            <Text>Outline</Text>
          </Button>
          <Button variant="secondary">
            <Text>Secondary</Text>
          </Button>
          <Button variant="ghost">
            <Text>Ghost</Text>
          </Button>
          <Button variant="link">
            <Text>Link</Text>
          </Button>
        </View>
      </View>

      {/* Button Sizes */}
      <View className="gap-4">
        <Text variant="h4">Button Sizes</Text>
        <View className="flex-row flex-wrap items-center gap-4">
          <Button size="default">
            <Text>Default</Text>
          </Button>
          <Button size="sm">
            <Text>Small</Text>
          </Button>
          <Button size="lg">
            <Text>Large</Text>
          </Button>
          <Button size="icon">
            <Icon as={Settings} size={16} className="text-primary-foreground" />
          </Button>
        </View>
      </View>

      {/* Buttons with Icons */}
      <View className="gap-4">
        <Text variant="h4">Buttons with Icons</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button>
            <Icon as={Search} size={16} />
            <Text>Search</Text>
          </Button>
          <Button variant="outline">
            <Icon as={Download} size={16} />
            <Text>Download</Text>
          </Button>
          <Button variant="secondary">
            <Icon as={Plus} size={16} />
            <Text>Add New</Text>
          </Button>
          <Button variant="destructive">
            <Icon as={Trash} size={16} />
            <Text>Delete</Text>
          </Button>
        </View>
      </View>

      {/* Icon Only Buttons */}
      <View className="gap-4">
        <Text variant="h4">Icon Only Buttons</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button size="icon" variant="outline">
            <Icon as={Heart} size={16} />
          </Button>
          <Button size="icon" variant="outline">
            <Icon as={Star} size={16} />
          </Button>
          <Button size="icon" variant="outline">
            <Icon as={Share} size={16} />
          </Button>
          <Button size="icon" variant="outline">
            <Icon as={ShoppingCart} size={16} />
          </Button>
          <Button size="icon" variant="destructive">
            <Icon as={LogOut} size={16} />
          </Button>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="gap-4">
        <Text variant="h4">Action Buttons</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button variant="default">
            <Icon as={User} size={16} />
            <Text>Sign In</Text>
          </Button>
          <Button variant="secondary">
            <Icon as={Mail} size={16} />
            <Text>Contact Us</Text>
          </Button>
          <Button variant="outline">
            <Icon as={Settings} size={16} />
            <Text>Settings</Text>
          </Button>
          <Button variant="destructive">
            <Icon as={LogOut} size={16} />
            <Text>Sign Out</Text>
          </Button>
        </View>
      </View>

      {/* Loading States */}
      <View className="gap-4">
        <Text variant="h4">Loading States</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button disabled>
            <View className="animate-spin">
              <Icon as={Loader} size={16} className="text-primary-foreground" />
            </View>
            <Text>Loading...</Text>
          </Button>
          <Button variant="outline" disabled>
            <View className="animate-spin">
              <Icon as={Loader} size={16} />
            </View>
            <Text>Processing</Text>
          </Button>
          <Button size="icon" disabled>
            <View className="animate-spin">
              <Icon as={Loader} size={16} className="text-primary-foreground" />
            </View>
          </Button>
        </View>
      </View>

      {/* Disabled States */}
      <View className="gap-4">
        <Text variant="h4">Disabled States</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button disabled>
            <Text>Disabled Button</Text>
          </Button>
          <Button variant="outline" disabled>
            <Text>Disabled Outline</Text>
          </Button>
          <Button variant="secondary" disabled>
            <Text>Disabled Secondary</Text>
          </Button>
          <Button size="icon" disabled>
            <Icon as={Heart} size={16} className="text-primary-foreground" />
          </Button>
        </View>
      </View>

      {/* Custom Styled Buttons */}
      <View className="gap-4">
        <Text variant="h4">Custom Styled Buttons</Text>
        <View className="flex-row flex-wrap gap-4">
          <Button className="bg-green-500 hover:bg-green-600">
            <Icon as={CheckCircle} size={16} />
            <Text className="text-white">Success</Text>
          </Button>
          <Button className="border-2 border-blue-500 bg-transparent">
            <Text className="text-blue-500">Custom Outline</Text>
          </Button>
        </View>
      </View>
    </View>
  );
}
