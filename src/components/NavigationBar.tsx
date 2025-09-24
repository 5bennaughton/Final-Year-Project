import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HStack } from '@/components/ui/hstack';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function NavigationBar() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView
      className="absolute bottom-0 left-0 right-0 w-full"
      edges={['bottom']}
    >
      <Box className="bg-zinc-900 w-full">
        <HStack space="xs" className="justify-center items-center px-4 py-3">
          <Button
            variant="solid"
            size="md"
            action="primary"
            onPress={() => navigation.navigate('Home')}
          >
            <ButtonText>Home</ButtonText>
          </Button>
          <Button
            variant="solid"
            size="md"
            action="primary"
            onPress={() => navigation.navigate('Session')}
          >
            <ButtonText>Session</ButtonText>
          </Button>
          <Button
            variant="solid"
            size="md"
            action="primary"
            onPress={() => navigation.navigate('Leaderboard')}
          >
            <ButtonText>Leaderboard</ButtonText>
          </Button>
          <Button
            variant="solid"
            size="md"
            action="primary"
            onPress={() => navigation.navigate('Profile')}
          >
            <ButtonText>Profile</ButtonText>
          </Button>
        </HStack>
      </Box>
    </SafeAreaView>
  );
}
