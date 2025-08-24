import { Button } from '@/components/ui/button';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function MenubarExamples() {
  const insets = useSafeAreaInsets();
  const contentInsets = {
    top: insets.top,
    bottom: insets.bottom,
    left: 12,
    right: 12,
  };
  const [value, setValue] = React.useState<string | undefined>();
  const [isSubOpen, setIsSubOpen] = React.useState(false);
  const [isSubOpen2, setIsSubOpen2] = React.useState(false);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isChecked2, setIsChecked2] = React.useState(false);
  const [radio, setRadio] = React.useState('system');

  function closeSubs() {
    setIsSubOpen(false);
    setIsSubOpen2(false);
  }

  function onValueChange(val: string | undefined) {
    if (typeof val === 'string') {
      setValue(val);
      return;
    }
    closeSubs();
    setValue(undefined);
  }

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Menubar Examples
      </Text>

      {/* Basic Menubar */}
      <View className="gap-4">
        <Text variant="h4">Basic Menubar</Text>
        <View className="items-center">
          <Menubar value={value} onValueChange={onValueChange}>
            <MenubarMenu value="file">
              <MenubarTrigger onPress={closeSubs}>
                <Text>File</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>New Tab</Text>
                  <MenubarShortcut>⌘T</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>New Window</Text>
                  <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>
                  <Text>New Incognito Window</Text>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarSub open={isSubOpen} onOpenChange={setIsSubOpen}>
                  <MenubarSubTrigger>
                    <Text>Share</Text>
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <Animated.View entering={FadeIn.duration(200)}>
                      <MenubarItem>
                        <Text>Email link</Text>
                      </MenubarItem>
                      <MenubarItem>
                        <Text>Messages</Text>
                      </MenubarItem>
                      <MenubarItem>
                        <Text>Notes</Text>
                      </MenubarItem>
                    </Animated.View>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Print...</Text>
                  <MenubarShortcut>⌘P</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="edit">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Edit</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets} className="native:w-48">
                <MenubarItem>
                  <Text>Undo</Text>
                  <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Redo</Text>
                  <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarSub open={isSubOpen2} onOpenChange={setIsSubOpen2}>
                  <MenubarSubTrigger>
                    <Text>Find</Text>
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <Animated.View entering={FadeIn.duration(200)}>
                      <MenubarItem>
                        <Text>Search the web</Text>
                      </MenubarItem>
                      <MenubarSeparator />
                      <MenubarItem>
                        <Text>Find...</Text>
                      </MenubarItem>
                      <MenubarItem>
                        <Text>Find Next</Text>
                      </MenubarItem>
                      <MenubarItem>
                        <Text>Find Previous</Text>
                      </MenubarItem>
                    </Animated.View>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Cut</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Copy</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Paste</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="view">
              <MenubarTrigger onPress={closeSubs}>
                <Text>View</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarCheckboxItem
                  checked={isChecked}
                  onCheckedChange={setIsChecked}
                  closeOnPress={false}>
                  <Text>Always Show Bookmarks Bar</Text>
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={isChecked2}
                  onCheckedChange={setIsChecked2}
                  closeOnPress={false}>
                  <Text>Always Show Full URLs</Text>
                </MenubarCheckboxItem>
                <MenubarSeparator />
                <MenubarItem inset>
                  <Text>Reload</Text>
                  <MenubarShortcut>⌘R</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled inset>
                  <Text>Force Reload</Text>
                  <MenubarShortcut>⇧⌘R</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem inset>
                  <Text>Toggle Fullscreen</Text>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem inset>
                  <Text>Hide Sidebar</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="profile">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Profiles</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarRadioGroup value={radio} onValueChange={setRadio}>
                  <MenubarRadioItem closeOnPress={false} value="andy">
                    <Text>Andy</Text>
                  </MenubarRadioItem>
                  <MenubarRadioItem closeOnPress={false} value="michael">
                    <Text>Michael</Text>
                  </MenubarRadioItem>
                  <MenubarRadioItem closeOnPress={false} value="creed">
                    <Text>Creed</Text>
                  </MenubarRadioItem>
                </MenubarRadioGroup>
                <MenubarSeparator />
                <MenubarItem inset>
                  <Text>Edit...</Text>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem inset>
                  <Text>Add Profile...</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </View>
      </View>

      {/* App Menubar */}
      <View className="gap-4">
        <Text variant="h4">App Menubar</Text>
        <View className="items-center">
          <Menubar value={value} onValueChange={onValueChange}>
            <MenubarMenu value="home">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Home</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>Dashboard</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Recent</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Favorites</Text>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Go to Workspace</Text>
                  <MenubarShortcut>⌘K</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="projects">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Projects</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>New Project</Text>
                  <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Open Project</Text>
                  <MenubarShortcut>⌘O</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarSub>
                  <MenubarSubTrigger>
                    <Text>Recent Projects</Text>
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>
                      <Text>Project Alpha</Text>
                    </MenubarItem>
                    <MenubarItem>
                      <Text>Project Beta</Text>
                    </MenubarItem>
                    <MenubarItem>
                      <Text>Project Gamma</Text>
                    </MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Share Project</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="tools">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Tools</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>Search</Text>
                  <MenubarShortcut>⌘F</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Themes</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Preferences</Text>
                  <MenubarShortcut>⌘,</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Import</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>Export</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="help">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Help</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>Documentation</Text>
                  <MenubarShortcut>F1</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Keyboard Shortcuts</Text>
                  <MenubarShortcut>⇧⌘?</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Check for Updates</Text>
                </MenubarItem>
                <MenubarItem>
                  <Text>About</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </View>
      </View>

      {/* Editor Menubar */}
      <View className="gap-4">
        <Text variant="h4">Editor Menubar</Text>
        <View className="items-center">
          <Menubar value={value} onValueChange={onValueChange}>
            <MenubarMenu value="file">
              <MenubarTrigger onPress={closeSubs}>
                <Text>File</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>New File</Text>
                  <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>New Folder</Text>
                  <MenubarShortcut>⇧⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Save</Text>
                  <MenubarShortcut>⌘S</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Save All</Text>
                  <MenubarShortcut>⌘K S</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Auto Save</Text>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="edit">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Edit</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>Undo</Text>
                  <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Redo</Text>
                  <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Cut</Text>
                  <MenubarShortcut>⌘X</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Copy</Text>
                  <MenubarShortcut>⌘C</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Paste</Text>
                  <MenubarShortcut>⌘V</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Find</Text>
                  <MenubarShortcut>⌘F</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Replace</Text>
                  <MenubarShortcut>⌘H</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="selection">
              <MenubarTrigger onPress={closeSubs}>
                <Text>Selection</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarItem>
                  <Text>Select All</Text>
                  <MenubarShortcut>⌘A</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Expand Selection</Text>
                  <MenubarShortcut>⇧⌘→</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Shrink Selection</Text>
                  <MenubarShortcut>⇧⌘←</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Copy Line Up</Text>
                  <MenubarShortcut>⇧⌘↑</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Copy Line Down</Text>
                  <MenubarShortcut>⇧⌘↓</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Move Line Up</Text>
                  <MenubarShortcut>⌘↑</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <Text>Move Line Down</Text>
                  <MenubarShortcut>⌘↓</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu value="view">
              <MenubarTrigger onPress={closeSubs}>
                <Text>View</Text>
              </MenubarTrigger>
              <MenubarContent insets={contentInsets}>
                <MenubarCheckboxItem
                  checked={isChecked}
                  onCheckedChange={setIsChecked}
                  closeOnPress={false}>
                  <Text>Show Sidebar</Text>
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={isChecked2}
                  onCheckedChange={setIsChecked2}
                  closeOnPress={false}>
                  <Text>Show Toolbar</Text>
                </MenubarCheckboxItem>
                <MenubarSeparator />
                <MenubarSub>
                  <MenubarSubTrigger>
                    <Text>Editor Layout</Text>
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>
                      <Text>Split Editor</Text>
                    </MenubarItem>
                    <MenubarItem>
                      <Text>Zen Mode</Text>
                    </MenubarItem>
                    <MenubarItem>
                      <Text>Full Screen</Text>
                      <MenubarShortcut>F11</MenubarShortcut>
                    </MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem>
                  <Text>Command Palette</Text>
                  <MenubarShortcut>⌘K ⌘P</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </View>
      </View>
    </View>
  );
}
