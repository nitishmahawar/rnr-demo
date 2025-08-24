import { Button } from '@/components/ui/button';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import {
  User,
  Star,
  MapPin,
  Calendar,
  Clock,
  Mail,
  Phone,
  Github,
  Twitter,
  Linkedin,
  Globe,
  Award,
  Briefcase,
  GraduationCap,
  Heart,
  MessageCircle,
  Share,
  CheckCircle,
} from 'lucide-react-native';

export function HoverCardExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Hover Card Examples
      </Text>

      {/* Basic User Profile */}
      <View className="gap-4">
        <Text variant="h4">Basic User Profile</Text>
        <View className="items-center">
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="outline">
                <Text>@johndoe</Text>
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="h-12 w-12 rounded-full bg-primary" />
                  <View className="flex-1 gap-1">
                    <Text className="font-semibold">John Doe</Text>
                    <Text className="text-sm text-muted-foreground">@johndoe</Text>
                    <Text className="text-sm text-muted-foreground">Software Engineer</Text>
                  </View>
                </View>
                <Text className="text-sm text-muted-foreground">
                  Passionate software engineer with 5+ years of experience in React Native and
                  mobile app development. Love creating beautiful and functional user interfaces.
                </Text>
                <View className="flex-row gap-4">
                  <View className="flex-row items-center gap-1">
                    <Icon as={MapPin} size={14} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">San Francisco, CA</Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Icon as={Calendar} size={14} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">Joined Dec 2020</Text>
                  </View>
                </View>
                <View className="flex-row gap-4">
                  <View className="flex-row items-center gap-1">
                    <Text className="text-sm font-medium">1,234</Text>
                    <Text className="text-sm text-muted-foreground">Following</Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Text className="text-sm font-medium">5,678</Text>
                    <Text className="text-sm text-muted-foreground">Followers</Text>
                  </View>
                </View>
              </View>
            </HoverCardContent>
          </HoverCard>
        </View>
      </View>

      {/* Product Information */}
      <View className="gap-4">
        <Text variant="h4">Product Information</Text>
        <View className="items-center">
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="outline">
                <Text>Premium Plan</Text>
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <View className="gap-4">
                <View className="gap-2">
                  <Text className="font-semibold">Premium Plan</Text>
                  <Text className="text-sm text-muted-foreground">
                    Perfect for growing teams and businesses
                  </Text>
                </View>
                <View className="gap-2">
                  <Text className="text-2xl font-bold text-primary">$29/month</Text>
                  <Text className="text-sm text-muted-foreground">
                    Billed annually, or $39/month
                  </Text>
                </View>
                <View className="gap-2">
                  <Text className="text-sm font-medium">What's included:</Text>
                  <View className="gap-1">
                    <View className="flex-row items-center gap-2">
                      <Icon as={CheckCircle} size={14} className="text-green-600" />
                      <Text className="text-sm">Unlimited projects</Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                      <Icon as={CheckCircle} size={14} className="text-green-600" />
                      <Text className="text-sm">Advanced analytics</Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                      <Icon as={CheckCircle} size={14} className="text-green-600" />
                      <Text className="text-sm">Priority support</Text>
                    </View>
                    <View className="flex-row items-center gap-2">
                      <Icon as={CheckCircle} size={14} className="text-green-600" />
                      <Text className="text-sm">Custom integrations</Text>
                    </View>
                  </View>
                </View>
                <Button size="sm">
                  <Text>Start Free Trial</Text>
                </Button>
              </View>
            </HoverCardContent>
          </HoverCard>
        </View>
      </View>

      {/* Repository Information */}
      <View className="gap-4">
        <Text variant="h4">Repository Information</Text>
        <View className="items-center">
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="outline">
                <Icon as={Github} size={16} />
                <Text>react-native-reusables</Text>
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <View className="gap-4">
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Icon as={Github} size={20} />
                    <Text className="font-semibold">react-native-reusables</Text>
                  </View>
                  <Text className="text-sm text-muted-foreground">
                    A collection of reusable components built with React Native, designed to help
                    developers create beautiful and consistent mobile applications quickly.
                  </Text>
                </View>
                <View className="flex-row gap-4">
                  <View className="flex-row items-center gap-1">
                    <Icon as={Star} size={14} className="text-yellow-500" />
                    <Text className="text-sm font-medium">2.5k</Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Icon as={Github} size={14} className="text-muted-foreground" />
                    <Text className="text-sm">Forked</Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Icon as={Clock} size={14} className="text-muted-foreground" />
                    <Text className="text-sm">Updated 2 days ago</Text>
                  </View>
                </View>
                <View className="flex-row gap-2">
                  <View className="rounded-full bg-blue-100 px-2 py-1">
                    <Text className="text-xs text-blue-700">react-native</Text>
                  </View>
                  <View className="rounded-full bg-green-100 px-2 py-1">
                    <Text className="text-xs text-green-700">typescript</Text>
                  </View>
                  <View className="rounded-full bg-purple-100 px-2 py-1">
                    <Text className="text-xs text-purple-700">ui-components</Text>
                  </View>
                </View>
                <View className="flex-row gap-2">
                  <Button size="sm" variant="outline">
                    <Icon as={Star} size={14} />
                    <Text>Star</Text>
                  </Button>
                  <Button size="sm" variant="outline">
                    <Icon as={Share} size={14} />
                    <Text>Fork</Text>
                  </Button>
                </View>
              </View>
            </HoverCardContent>
          </HoverCard>
        </View>
      </View>

      {/* Contact Information */}
      <View className="gap-4">
        <Text variant="h4">Contact Information</Text>
        <View className="items-center">
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="outline" size="icon">
                <Icon as={User} size={20} />
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <View className="gap-4">
                <View className="flex-row gap-3">
                  <View className="h-12 w-12 rounded-full bg-primary" />
                  <View className="flex-1 gap-1">
                    <Text className="font-semibold">Sarah Johnson</Text>
                    <Text className="text-sm text-muted-foreground">Product Manager</Text>
                    <Text className="text-sm text-muted-foreground">Acme Corporation</Text>
                  </View>
                </View>
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Icon as={Mail} size={14} className="text-muted-foreground" />
                    <Text className="text-sm">sarah.johnson@acme.com</Text>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Icon as={Phone} size={14} className="text-muted-foreground" />
                    <Text className="text-sm">+1 (555) 123-4567</Text>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Icon as={MapPin} size={14} className="text-muted-foreground" />
                    <Text className="text-sm">New York, NY</Text>
                  </View>
                </View>
                <View className="flex-row gap-2">
                  <Button size="sm" variant="outline">
                    <Icon as={Mail} size={14} />
                    <Text>Email</Text>
                  </Button>
                  <Button size="sm" variant="outline">
                    <Icon as={MessageCircle} size={14} />
                    <Text>Chat</Text>
                  </Button>
                  <Button size="sm" variant="outline">
                    <Icon as={Phone} size={14} />
                    <Text>Call</Text>
                  </Button>
                </View>
              </View>
            </HoverCardContent>
          </HoverCard>
        </View>
      </View>

      {/* Skill Badge */}
      <View className="gap-4">
        <Text variant="h4">Skill Badge</Text>
        <View className="items-center">
          <HoverCard>
            <HoverCardTrigger asChild>
              <View className="rounded-full bg-blue-100 px-3 py-1">
                <Text className="text-sm text-blue-700">React Native</Text>
              </View>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <View className="gap-4">
                <View className="gap-2">
                  <Text className="font-semibold">React Native</Text>
                  <Text className="text-sm text-muted-foreground">
                    Advanced proficiency in React Native development with 5+ years of experience
                  </Text>
                </View>
                <View className="gap-2">
                  <Text className="text-sm font-medium">Skills:</Text>
                  <View className="flex-row flex-wrap gap-1">
                    <View className="rounded bg-green-100 px-2 py-1">
                      <Text className="text-xs text-green-700">JavaScript</Text>
                    </View>
                    <View className="rounded bg-blue-100 px-2 py-1">
                      <Text className="text-xs text-blue-700">TypeScript</Text>
                    </View>
                    <View className="rounded bg-purple-100 px-2 py-1">
                      <Text className="text-xs text-purple-700">React</Text>
                    </View>
                    <View className="rounded bg-orange-100 px-2 py-1">
                      <Text className="text-xs text-orange-700">Mobile Development</Text>
                    </View>
                  </View>
                </View>
                <View className="gap-2">
                  <Text className="text-sm font-medium">Experience:</Text>
                  <View className="flex-row items-center gap-2">
                    <Icon as={Briefcase} size={14} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">
                      Senior Developer at Tech Corp
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Icon as={GraduationCap} size={14} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">CS Degree, MIT</Text>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Icon as={Award} size={14} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">5+ years experience</Text>
                  </View>
                </View>
              </View>
            </HoverCardContent>
          </HoverCard>
        </View>
      </View>

      {/* Social Links */}
      <View className="gap-4">
        <Text variant="h4">Social Links</Text>
        <View className="items-center">
          <View className="flex-row gap-2">
            <HoverCard>
              <HoverCardTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Github} size={20} />
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="w-64">
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Icon as={Github} size={20} />
                    <Text className="font-semibold">GitHub Profile</Text>
                  </View>
                  <Text className="text-sm text-muted-foreground">
                    Check out my latest projects and contributions on GitHub
                  </Text>
                  <Text className="text-sm font-medium">50+ repositories • 200+ followers</Text>
                </View>
              </HoverCardContent>
            </HoverCard>

            <HoverCard>
              <HoverCardTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Twitter} size={20} />
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="w-64">
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Icon as={Twitter} size={20} />
                    <Text className="font-semibold">Twitter</Text>
                  </View>
                  <Text className="text-sm text-muted-foreground">
                    Follow me for tech insights and updates
                  </Text>
                  <Text className="text-sm font-medium">1,200+ tweets • 5,000+ followers</Text>
                </View>
              </HoverCardContent>
            </HoverCard>

            <HoverCard>
              <HoverCardTrigger asChild>
                <Button size="icon" variant="outline">
                  <Icon as={Linkedin} size={20} />
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="w-64">
                <View className="gap-2">
                  <View className="flex-row items-center gap-2">
                    <Icon as={Linkedin} size={20} />
                    <Text className="font-semibold">LinkedIn</Text>
                  </View>
                  <Text className="text-sm text-muted-foreground">
                    Connect with me professionally
                  </Text>
                  <Text className="text-sm font-medium">500+ connections • Senior Developer</Text>
                </View>
              </HoverCardContent>
            </HoverCard>
          </View>
        </View>
      </View>

      {/* Status Indicator */}
      <View className="gap-4">
        <Text variant="h4">Status Indicator</Text>
        <View className="items-center">
          <View className="relative">
            <HoverCard>
              <HoverCardTrigger asChild>
                <View className="relative">
                  <View className="h-12 w-12 rounded-full bg-green-500" />
                  <View className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-green-500" />
                </View>
              </HoverCardTrigger>
              <HoverCardContent className="w-64">
                <View className="gap-3">
                  <View className="flex-row items-center gap-3">
                    <View className="h-12 w-12 rounded-full bg-green-500" />
                    <View className="gap-1">
                      <Text className="font-semibold">John Doe</Text>
                      <View className="flex-row items-center gap-2">
                        <View className="h-2 w-2 rounded-full bg-green-500" />
                        <Text className="text-sm text-green-600">Online</Text>
                      </View>
                    </View>
                  </View>
                  <View className="gap-2">
                    <Text className="text-sm text-muted-foreground">
                      Available for collaboration and discussions
                    </Text>
                    <Text className="text-sm text-muted-foreground">
                      Last active: 2 minutes ago
                    </Text>
                  </View>
                  <View className="flex-row gap-2">
                    <Button size="sm" variant="outline">
                      <Icon as={MessageCircle} size={14} />
                      <Text>Message</Text>
                    </Button>
                    <Button size="sm">
                      <Icon as={User} size={14} />
                      <Text>View Profile</Text>
                    </Button>
                  </View>
                </View>
              </HoverCardContent>
            </HoverCard>
          </View>
        </View>
      </View>
    </View>
  );
}
