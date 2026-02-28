import { About } from '@/components/About/About';
import { Container } from '@chakra-ui/react';
import { FC, Suspense } from 'react';

const Page: FC = async () => {
  return (
    <Container w={'50%'}>
      <Suspense fallback={'...Loding with suspense'}>
        <About />
      </Suspense>
    </Container>
  );
};

export default Page;
