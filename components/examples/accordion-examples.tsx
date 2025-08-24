import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function AccordionExamples() {
  return (
    <View className="gap-8 p-6">
      <Text variant="h3" className="">
        Accordion Examples
      </Text>

      {/* Basic Accordion */}
      <View className="gap-4">
        <Text variant="h4">Basic Accordion</Text>
        <Accordion type="single">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <Text>What is React Native Reusables?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                React Native Reusables is a collection of reusable components built with React
                Native, designed to help developers create beautiful and consistent mobile
                applications quickly.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              <Text>How do I get started?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                Simply install the package using your preferred package manager and start using the
                components in your React Native project. All components are fully typed and come
                with comprehensive documentation.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              <Text>Is it customizable?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                Yes! All components are built with customization in mind. You can easily modify
                styles, themes, and behavior to match your app's design requirements.
              </Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </View>

      {/* Single Item Accordion */}
      <View className="gap-4">
        <Text variant="h4">Single Item (Accordion Mode)</Text>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <Text>Click to expand/collapse</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                This accordion allows only one item to be open at a time. When you open one item,
                any previously open item will automatically close.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              <Text>Another expandable item</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                This is another item that can be expanded. Notice how the previous item closes
                automatically when this one opens.
              </Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </View>

      {/* Multiple Items Accordion */}
      <View className="gap-4">
        <Text variant="h4">Multiple Items (Independent)</Text>
        <Accordion type="multiple">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <Text>Item 1 - Independent</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                This accordion allows multiple items to be open simultaneously. Each item operates
                independently of the others.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              <Text>Item 2 - Independent</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                You can open or close any item without affecting the others. This is useful for FAQ
                sections or settings pages.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              <Text>Item 3 - Independent</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                All items can be open at the same time, giving users the flexibility to view
                multiple sections without having to close others.
              </Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </View>

      {/* FAQ Style Accordion */}
      <View className="gap-4">
        <Text variant="h4">FAQ Style</Text>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="faq-1">
            <AccordionTrigger>
              <Text>How do I install React Native Reusables?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                You can install React Native Reusables using npm, yarn, or pnpm:
                {'\n\n'}• npm install @react-native-reusables/components
                {'\n'}• yarn add @react-native-reusables/components
                {'\n'}• pnpm add @react-native-reusables/components
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-2">
            <AccordionTrigger>
              <Text>What platforms are supported?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                React Native Reusables supports both iOS and Android platforms, as well as web
                through React Native Web. All components are designed to work seamlessly across all
                supported platforms.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-3">
            <AccordionTrigger>
              <Text>Do you provide TypeScript support?</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>
                Yes! All components come with full TypeScript definitions out of the box. This
                provides better development experience with autocomplete, type checking, and inline
                documentation.
              </Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </View>
    </View>
  );
}
