import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import { Calendar, Clock, MapPin, Star, Users } from 'lucide-react-native';

export function CardExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Card Examples
      </Text>

      {/* Basic Card */}
      <View className="gap-4">
        <Text variant="h4">Basic Card</Text>
        <Card>
          <CardHeader>
            <CardTitle>Welcome to React Native Reusables</CardTitle>
            <CardDescription>
              A collection of beautifully designed, accessible, and customizable components for
              React Native applications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Text>
              Get started with our comprehensive component library that includes buttons, cards,
              alerts, and many more UI elements designed specifically for mobile applications.
            </Text>
          </CardContent>
          <CardFooter>
            <Button>
              <Text>Get Started</Text>
            </Button>
          </CardFooter>
        </Card>
      </View>

      {/* Event Card */}
      <View className="gap-4">
        <Text variant="h4">Event Card</Text>
        <Card>
          <CardHeader>
            <View className="flex-row items-center gap-2">
              <Icon as={Calendar} size={20} className="text-blue-600" />
              <CardTitle>Tech Conference 2024</CardTitle>
            </View>
            <CardDescription>
              Annual technology conference featuring the latest in mobile development
            </CardDescription>
          </CardHeader>
          <CardContent className="gap-4">
            <View className="flex-row items-center gap-2">
              <Icon as={Clock} size={16} className="text-muted-foreground" />
              <Text className="text-muted-foreground">March 15-17, 2024</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Icon as={MapPin} size={16} className="text-muted-foreground" />
              <Text className="text-muted-foreground">San Francisco, CA</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Icon as={Users} size={16} className="text-muted-foreground" />
              <Text className="text-muted-foreground">500+ attendees expected</Text>
            </View>
          </CardContent>
          <CardFooter>
            <View className="flex-row gap-2">
              <Button variant="outline" className="flex-1">
                <Text>Learn More</Text>
              </Button>
              <Button className="flex-1">
                <Text>Register</Text>
              </Button>
            </View>
          </CardFooter>
        </Card>
      </View>

      {/* Product Card */}
      <View className="gap-4">
        <Text variant="h4">Product Card</Text>
        <Card>
          <CardHeader>
            <View className="flex-row items-center justify-between">
              <CardTitle>Premium Plan</CardTitle>
              <View className="flex-row items-center gap-1">
                <Icon as={Star} size={16} className="text-yellow-500" />
                <Text className="text-sm text-muted-foreground">4.8 (120 reviews)</Text>
              </View>
            </View>
            <CardDescription>Perfect for growing teams and businesses</CardDescription>
          </CardHeader>
          <CardContent className="gap-3">
            <View className="gap-2">
              <Text className="text-2xl font-bold text-primary">$29/month</Text>
              <Text className="text-muted-foreground">Billed annually, or $39/month</Text>
            </View>
            <View className="gap-2">
              <Text className="font-medium">What's included:</Text>
              <View className="gap-1">
                <Text className="text-sm">• Unlimited projects</Text>
                <Text className="text-sm">• Advanced analytics</Text>
                <Text className="text-sm">• Priority support</Text>
                <Text className="text-sm">• Custom integrations</Text>
              </View>
            </View>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <Text>Start Free Trial</Text>
            </Button>
          </CardFooter>
        </Card>
      </View>

      {/* Statistics Cards */}
      <View className="gap-4">
        <Text variant="h4">Statistics Cards</Text>
        <View className="gap-4">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <Icon as={Star} size={16} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Text className="text-2xl font-bold">$45,231.89</Text>
              <Text className="text-xs text-muted-foreground">+20.1% from last month</Text>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Icon as={Users} size={16} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Text className="text-2xl font-bold">+2,350</Text>
              <Text className="text-xs text-muted-foreground">+180.1% from last month</Text>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sales</CardTitle>
              <Icon as={Calendar} size={16} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Text className="text-2xl font-bold">+12,234</Text>
              <Text className="text-xs text-muted-foreground">+19% from last month</Text>
            </CardContent>
          </Card>
        </View>
      </View>

      {/* Profile Card */}
      <View className="gap-4">
        <Text variant="h4">Profile Card</Text>
        <Card>
          <CardHeader className="">
            <View className="mx-auto size-20 items-center justify-center rounded-full bg-primary/10">
              <Text className="text-2xl font-bold text-primary">JD</Text>
            </View>
            <CardTitle className="">John Doe</CardTitle>
            <CardDescription className="">Senior Software Engineer</CardDescription>
          </CardHeader>
          <CardContent className="gap-4">
            <View className="gap-2">
              <Text className="font-medium">Contact Information</Text>
              <View className="gap-1">
                <Text className="text-sm text-muted-foreground">john.doe@example.com</Text>
                <Text className="text-sm text-muted-foreground">+1 (555) 123-4567</Text>
              </View>
            </View>
            <View className="gap-2">
              <Text className="font-medium">Bio</Text>
              <Text className="text-sm text-muted-foreground">
                Passionate software engineer with 5+ years of experience in React Native and mobile
                app development. Love creating beautiful and functional user interfaces.
              </Text>
            </View>
          </CardContent>
          <CardFooter>
            <View className="w-full flex-row gap-2">
              <Button variant="outline" className="flex-1">
                <Text>Message</Text>
              </Button>
              <Button className="flex-1">
                <Text>Follow</Text>
              </Button>
            </View>
          </CardFooter>
        </Card>
      </View>
    </View>
  );
}
