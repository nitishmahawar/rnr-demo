import { Button } from '@/components/ui/button';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import {
  Copy,
  Scissors,
  FileText,
  Folder,
  Trash4,
  Download,
  Share,
  Edit,
  Eye,
  EyeOff,
  Star,
  StarOff,
  Archive,
  Settings,
  User,
  Mail,
  Phone,
} from 'lucide-react-native';

export function ContextMenuExamples() {
  const [isStarred, setIsStarred] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const [fileType, setFileType] = React.useState('document');

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Context Menu Examples
      </Text>

      {/* Basic Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Basic Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <Button variant="outline">
                <Text>Right-click me</Text>
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuItem>
                <Icon as={Copy} size={16} />
                <Text>Copy</Text>
                <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Scissors} size={16} />
                <Text>Cut</Text>
                <ContextMenuShortcut>⌘X</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={Edit} size={16} />
                <Text>Edit</Text>
                <ContextMenuShortcut>⌘E</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Trash4} size={16} />
                <Text>Delete</Text>
                <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* File Context Menu */}
      <View className="gap-4">
        <Text variant="h4">File Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <View className="w-64 flex-row items-center gap-3 rounded-lg border border-border p-4">
                <Icon as={FileText} size={24} className="text-blue-600" />
                <View className="flex-1">
                  <Text className="font-medium">document.pdf</Text>
                  <Text className="text-sm text-muted-foreground">2.4 MB • Modified yesterday</Text>
                </View>
              </View>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuItem>
                <Icon as={Eye} size={16} />
                <Text>Open</Text>
                <ContextMenuShortcut>↵</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Download} size={16} />
                <Text>Download</Text>
                <ContextMenuShortcut>⌘D</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Share} size={16} />
                <Text>Share</Text>
                <ContextMenuShortcut>⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={Star} size={16} />
                <Text>Add to Favorites</Text>
                <ContextMenuShortcut>⌘F</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Archive} size={16} />
                <Text>Archive</Text>
                <ContextMenuShortcut>⌘A</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem className="text-red-600">
                <Icon as={Trash4} size={16} />
                <Text>Delete</Text>
                <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* Folder Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Folder Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <View className="w-64 flex-row items-center gap-3 rounded-lg border border-border p-4">
                <Icon as={Folder} size={24} className="text-yellow-600" />
                <View className="flex-1">
                  <Text className="font-medium">Projects</Text>
                  <Text className="text-sm text-muted-foreground">
                    12 items • Modified 2 days ago
                  </Text>
                </View>
              </View>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuItem>
                <Icon as={Eye} size={16} />
                <Text>Open</Text>
                <ContextMenuShortcut>↵</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Edit} size={16} />
                <Text>Rename</Text>
                <ContextMenuShortcut>F2</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <Icon as={Share} size={16} />
                  <Text>Share</Text>
                </ContextMenuSubTrigger>
                <ContextMenuSubContent className="w-48">
                  <ContextMenuItem>
                    <Icon as={User} size={16} />
                    <Text>Share with People</Text>
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <Icon as={Mail} size={16} />
                    <Text>Share via Email</Text>
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <Icon as={Settings} size={16} />
                    <Text>Share Settings</Text>
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuItem>
                <Icon as={Download} size={16} />
                <Text>Download</Text>
                <ContextMenuShortcut>⌘D</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem className="text-red-600">
                <Icon as={Trash4} size={16} />
                <Text>Delete</Text>
                <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* Checkbox Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Checkbox Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <Button variant="outline">
                <Text>Task Options</Text>
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuLabel>Task Status</ContextMenuLabel>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem checked onCheckedChange={() => {}}>
                <Text>Mark as Complete</Text>
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked={false} onCheckedChange={() => {}}>
                <Text>High Priority</Text>
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked={false} onCheckedChange={() => {}}>
                <Text>Due Today</Text>
              </ContextMenuCheckboxItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={Edit} size={16} />
                <Text>Edit Task</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={User} size={16} />
                <Text>Assign To</Text>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* Radio Group Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Radio Group Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <Button variant="outline">
                <Text>Sort Options</Text>
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuLabel>Sort By</ContextMenuLabel>
              <ContextMenuSeparator />
              <ContextMenuRadioGroup value={fileType} onValueChange={setFileType}>
                <ContextMenuRadioItem value="name">
                  <Text>Name</Text>
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="date">
                  <Text>Date Modified</Text>
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="size">
                  <Text>Size</Text>
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="type">
                  <Text>Type</Text>
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Text>Ascending</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Text>Descending</Text>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* User Profile Context Menu */}
      <View className="gap-4">
        <Text variant="h4">User Profile Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <View className="w-80 flex-row items-center gap-3 rounded-lg border border-border p-4">
                <View className="h-12 w-12 rounded-full bg-primary" />
                <View className="flex-1">
                  <Text className="font-medium">John Doe</Text>
                  <Text className="text-sm text-muted-foreground">john.doe@example.com</Text>
                </View>
              </View>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuLabel>Profile Actions</ContextMenuLabel>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={User} size={16} />
                <Text>View Profile</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Mail} size={16} />
                <Text>Send Message</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Phone} size={16} />
                <Text>Call</Text>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={Star} size={16} />
                <Text>Add to Favorites</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Settings} size={16} />
                <Text>Settings</Text>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* Image Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Image Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <View className="h-32 w-64 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-purple-500">
                <Text className="font-medium text-white">Sample Image</Text>
              </View>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuItem>
                <Icon as={Eye} size={16} />
                <Text>View Full Size</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Download} size={16} />
                <Text>Download Image</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Copy} size={16} />
                <Text>Copy Image</Text>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <Icon as={Share} size={16} />
                <Text>Share Image</Text>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon as={Edit} size={16} />
                <Text>Edit Image</Text>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem className="text-red-600">
                <Icon as={Trash4} size={16} />
                <Text>Delete Image</Text>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>

      {/* Complex Context Menu */}
      <View className="gap-4">
        <Text variant="h4">Complex Context Menu</Text>
        <View className="items-center gap-4">
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <Button>
                <Text>Advanced Options</Text>
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-80">
              <ContextMenuLabel>File Operations</ContextMenuLabel>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem>
                  <Icon as={Eye} size={16} />
                  <Text>Open</Text>
                  <ContextMenuShortcut>↵</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon as={EyeOff} size={16} />
                  <Text>Open in New Window</Text>
                  <ContextMenuShortcut>⌘↵</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon as={Edit} size={16} />
                  <Text>Edit</Text>
                  <ContextMenuShortcut>⌘E</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem>
                  <Icon as={Copy} size={16} />
                  <Text>Copy</Text>
                  <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon as={Scissors} size={16} />
                  <Text>Cut</Text>
                  <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon as={Download} size={16} />
                  <Text>Download</Text>
                  <ContextMenuShortcut>⌘D</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                <ContextMenuItem>
                  <Icon as={Star} size={16} />
                  <Text>Add to Favorites</Text>
                  <ContextMenuShortcut>⌘F</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                  <Icon as={Archive} size={16} />
                  <Text>Archive</Text>
                  <ContextMenuShortcut>⌘A</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem className="text-red-600">
                  <Icon as={Trash4} size={16} />
                  <Text>Delete</Text>
                  <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        </View>
      </View>
    </View>
  );
}
