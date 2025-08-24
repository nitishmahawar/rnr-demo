import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';
import * as React from 'react';

export function DialogExamples() {
  const [open, setOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Dialog Examples
      </Text>

      {/* Basic Dialog */}
      <View className="gap-4">
        <Text variant="h4">Basic Dialog</Text>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Text>Open Basic Dialog</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="gap-2">
                <Text variant="small" className="text-muted-foreground">
                  Name
                </Text>
                <Text variant="small">John Doe</Text>
              </View>
              <View className="gap-2">
                <Text variant="small" className="text-muted-foreground">
                  Email
                </Text>
                <Text variant="small">john.doe@example.com</Text>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>
                  <Text>Save Changes</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Confirmation Dialog */}
      <View className="gap-4">
        <Text variant="h4">Confirmation Dialog</Text>
        <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Text>Delete Item</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete the selected item.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">
                  <Text>Delete</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Complex Dialog */}
      <View className="gap-4">
        <Text variant="h4">Complex Dialog</Text>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Text>Create New Project</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
              <DialogDescription>
                Fill in the details below to create your new project.
              </DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Project Name
                </Text>
                <Text variant="small" className="text-muted-foreground">
                  A descriptive name for your project
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">My Awesome Project</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Description
                </Text>
                <Text variant="small" className="text-muted-foreground">
                  Brief description of what this project is about
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">This project aims to...</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Project Type
                </Text>
                <View className="flex-row gap-2">
                  <View className="rounded-md border border-primary bg-primary/10 px-3 py-1">
                    <Text variant="small" className="text-primary">
                      Web App
                    </Text>
                  </View>
                  <View className="rounded-md border border-input px-3 py-1">
                    <Text variant="small">Mobile App</Text>
                  </View>
                  <View className="rounded-md border border-input px-3 py-1">
                    <Text variant="small">Desktop App</Text>
                  </View>
                </View>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>
                  <Text>Create Project</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Newsletter Signup */}
      <View className="gap-4">
        <Text variant="h4">Newsletter Signup</Text>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Text>Subscribe to Newsletter</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Stay Updated</DialogTitle>
              <DialogDescription>
                Subscribe to our newsletter to receive the latest updates and news.
              </DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Email Address
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">your.email@example.com</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Interests
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  <View className="rounded-md border border-primary bg-primary/10 px-2 py-1">
                    <Text variant="small" className="text-primary">
                      Product Updates
                    </Text>
                  </View>
                  <View className="rounded-md border border-input px-2 py-1">
                    <Text variant="small">Tips & Tricks</Text>
                  </View>
                  <View className="rounded-md border border-input px-2 py-1">
                    <Text variant="small">Industry News</Text>
                  </View>
                </View>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>
                  <Text>Subscribe</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Contact Form */}
      <View className="gap-4">
        <Text variant="h4">Contact Form</Text>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Text>Contact Us</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Get in Touch</DialogTitle>
              <DialogDescription>
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Your Name
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">John Doe</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Email Address
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">john.doe@example.com</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Subject
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small">General Inquiry</Text>
                </View>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Message
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-4">
                  <Text variant="small">I'd like to...</Text>
                </View>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>
                  <Text>Send Message</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Delete Confirmation */}
      <View className="gap-4">
        <Text variant="h4">Delete Confirmation</Text>
        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogTrigger asChild>
            <Button variant="destructive">
              <Text>Delete Account</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Delete Account</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete your account and remove
                your data from our servers.
              </DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="rounded-lg bg-destructive/10 p-4">
                <Text variant="small" className="text-destructive">
                  ⚠️ This action is irreversible. All your data will be permanently lost.
                </Text>
              </View>
              <View className="gap-2">
                <Text variant="small" className="font-medium">
                  Type "DELETE" to confirm
                </Text>
                <View className="rounded-md border border-input bg-background px-3 py-2">
                  <Text variant="small" className="text-muted-foreground">
                    Type here...
                  </Text>
                </View>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive" disabled>
                  <Text>Delete Account</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>

      {/* Settings Dialog */}
      <View className="gap-4">
        <Text variant="h4">Settings Dialog</Text>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Text>Account Settings</Text>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>Account Settings</DialogTitle>
              <DialogDescription>Manage your account settings and preferences.</DialogDescription>
            </DialogHeader>
            <View className="gap-4 py-4">
              <View className="gap-4">
                <Text variant="small" className="font-medium">
                  Profile Information
                </Text>
                <View className="gap-4 pl-4">
                  <View className="gap-2">
                    <Text variant="small" className="text-muted-foreground">
                      Full Name
                    </Text>
                    <View className="rounded-md border border-input bg-background px-3 py-2">
                      <Text variant="small">John Doe</Text>
                    </View>
                  </View>
                  <View className="gap-2">
                    <Text variant="small" className="text-muted-foreground">
                      Email
                    </Text>
                    <View className="rounded-md border border-input bg-background px-3 py-2">
                      <Text variant="small">john.doe@example.com</Text>
                    </View>
                  </View>
                </View>
              </View>

              <View className="gap-4">
                <Text variant="small" className="font-medium">
                  Preferences
                </Text>
                <View className="gap-4 pl-4">
                  <View className="flex-row items-center justify-between">
                    <View className="gap-1">
                      <Text variant="small">Email Notifications</Text>
                      <Text variant="small" className="text-muted-foreground">
                        Receive notifications via email
                      </Text>
                    </View>
                    <View className="h-6 w-6 rounded-full bg-primary" />
                  </View>
                  <View className="flex-row items-center justify-between">
                    <View className="gap-1">
                      <Text variant="small">Push Notifications</Text>
                      <Text variant="small" className="text-muted-foreground">
                        Receive push notifications
                      </Text>
                    </View>
                    <View className="h-6 w-6 rounded-full bg-input" />
                  </View>
                </View>
              </View>
            </View>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">
                  <Text>Cancel</Text>
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>
                  <Text>Save Changes</Text>
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </View>
    </View>
  );
}
