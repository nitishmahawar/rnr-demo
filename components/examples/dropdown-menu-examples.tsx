import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import {
  ChevronDown,
  User,
  Settings,
  LogOut,
  Mail,
  Bell,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Copy,
  Share,
  Trash4,
  Download,
  Upload,
  Star,
  Archive,
  Tag,
  Calendar,
  Clock,
  Palette,
  Volume2,
  VolumeX,
  Volume1,
  Sun,
  Moon,
  Monitor,
  Eye,
  MessageCircle,
} from 'lucide-react-native';

export function DropdownMenuExamples() {
  const [theme, setTheme] = React.useState('system');
  const [sortBy, setSortBy] = React.useState('name');
  const [showNotifications, setShowNotifications] = React.useState(true);
  const [showEmail, setShowEmail] = React.useState(true);
  const [volume, setVolume] = React.useState('medium');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Dropdown Menu Examples
      </Text>

      {/* Basic Dropdown Menu */}
      <View className="gap-4">
        <Text variant="h4">Basic Dropdown Menu</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Text>Open Menu</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={User} size={16} />
                  <Text>Profile</Text>
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Settings} size={16} />
                  <Text>Settings</Text>
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Mail} size={16} />
                  <Text>Inbox</Text>
                  <DropdownMenuShortcut>⌘I</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Icon as={LogOut} size={16} />
                <Text>Log out</Text>
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* User Menu */}
      <View className="gap-4">
        <Text variant="h4">User Menu</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Icon as={MoreVertical} size={20} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>John Doe</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={User} size={16} />
                  <Text>View Profile</Text>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Edit} size={16} />
                  <Text>Edit Profile</Text>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Settings} size={16} />
                  <Text>Account Settings</Text>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={Star} size={16} />
                  <Text>Favorites</Text>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Download} size={16} />
                  <Text>Downloads</Text>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Archive} size={16} />
                  <Text>Archive</Text>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <Icon as={LogOut} size={16} />
                <Text>Sign Out</Text>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Theme Selector */}
      <View className="gap-4">
        <Text variant="h4">Theme Selector</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Icon as={Palette} size={16} />
                <Text>Theme</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Choose Theme</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                <DropdownMenuRadioItem value="light">
                  <Icon as={Sun} size={16} />
                  <Text>Light</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark">
                  <Icon as={Moon} size={16} />
                  <Text>Dark</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system">
                  <Icon as={Monitor} size={16} />
                  <Text>System</Text>
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Sort Menu */}
      <View className="gap-4">
        <Text variant="h4">Sort Menu</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Icon as={Filter} size={16} />
                <Text>Sort by</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                <DropdownMenuRadioItem value="name">
                  <Text>Name</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="date">
                  <Text>Date Modified</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="size">
                  <Text>File Size</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="type">
                  <Text>File Type</Text>
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* File Actions */}
      <View className="gap-4">
        <Text variant="h4">File Actions</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Icon as={MoreVertical} size={20} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>File Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={Eye} size={16} />
                  <Text>Open</Text>
                  <DropdownMenuShortcut>↵</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Download} size={16} />
                  <Text>Download</Text>
                  <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Share} size={16} />
                  <Text>Share</Text>
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={Copy} size={16} />
                  <Text>Copy</Text>
                  <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Edit} size={16} />
                  <Text>Rename</Text>
                  <DropdownMenuShortcut>F2</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Icon as={Star} size={16} />
                <Text>Add to Favorites</Text>
                <DropdownMenuShortcut>⌘F</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon as={Tag} size={16} />
                <Text>Add Tags</Text>
                <DropdownMenuShortcut>⌘T</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <Icon as={Trash4} size={16} />
                <Text>Delete</Text>
                <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Notification Settings */}
      <View className="gap-4">
        <Text variant="h4">Notification Settings</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Icon as={Bell} size={16} />
                <Text>Notifications</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64">
              <DropdownMenuLabel>Notification Preferences</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={showNotifications}
                onCheckedChange={setShowNotifications}>
                <Text>Push Notifications</Text>
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showEmail} onCheckedChange={setShowEmail}>
                <Text>Email Notifications</Text>
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Icon as={Clock} size={16} />
                  <Text>Schedule</Text>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Icon as={Volume2} size={16} />
                  <Text>Sound</Text>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Nested Menu */}
      <View className="gap-4">
        <Text variant="h4">Nested Menu</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Text>More Options</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuItem>
                <Icon as={User} size={16} />
                <Text>Profile</Text>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Icon as={Settings} size={16} />
                <Text>Settings</Text>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Icon as={Share} size={16} />
                  <Text>Share</Text>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <Icon as={Mail} size={16} />
                    <Text>Email</Text>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon as={MessageCircle} size={16} />
                    <Text>Message</Text>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon as={Copy} size={16} />
                    <Text>Copy Link</Text>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Icon as={Download} size={16} />
                  <Text>Export</Text>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <Text>PDF</Text>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Text>CSV</Text>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Text>JSON</Text>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <Icon as={LogOut} size={16} />
                <Text>Log out</Text>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Volume Control */}
      <View className="gap-4">
        <Text variant="h4">Volume Control</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Icon as={Volume2} size={20} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Volume</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={volume} onValueChange={setVolume}>
                <DropdownMenuRadioItem value="mute">
                  <Icon as={VolumeX} size={16} />
                  <Text>Mute</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="low">
                  <Icon as={Volume1} size={16} />
                  <Text>Low</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="medium">
                  <Icon as={Volume2} size={16} />
                  <Text>Medium</Text>
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="high">
                  <Text>🔊 High</Text>
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>

      {/* Date Picker */}
      <View className="gap-4">
        <Text variant="h4">Date Picker</Text>
        <View className="items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Icon as={Calendar} size={16} />
                <Text>Pick Date</Text>
                <Icon as={ChevronDown} size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72">
              <DropdownMenuLabel>Select Date</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <View className="gap-2 p-2">
                <Text className="text-sm font-medium">Today</Text>
                <Text className="text-sm font-medium">Tomorrow</Text>
                <Text className="text-sm font-medium">Next Week</Text>
                <DropdownMenuSeparator />
                <Text className="text-sm font-medium">Custom Date</Text>
                <Text className="text-sm font-medium">No Date</Text>
              </View>
            </DropdownMenuContent>
          </DropdownMenu>
        </View>
      </View>
    </View>
  );
}
