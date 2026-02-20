'use client';
import { Box, Button, Heading, Input } from '@chakra-ui/react';
import { FC, useState } from 'react';
import styles from './styles';

interface Props {
  handelSubmit: () => void;
}

export const AddTodo: FC<Props> = ({ handelSubmit }) => {
  const [text, setText] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleEnter = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handelSubmit();
    }
  };
  const onSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    handelSubmit();
  };

  return (
    <form onSubmit={onSubmit}>
      <Box style={styles.wrapperBox}>
        <Box
          display={'flex'}
          justifyContent={'center'}
        >
          <Heading>Taping Text</Heading>
        </Box>
        <Input
          value={text}
          onChange={handleChange}
          onKeyDown={handleEnter}
        />
        <Button
          colorPalette="blue"
          type="submit"
        >
          Send
        </Button>
      </Box>
    </form>
  );
};
